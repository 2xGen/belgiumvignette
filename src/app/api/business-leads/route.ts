import { NextResponse } from "next/server";
import { parseBusinessLead } from "@/lib/business-leads";
import { sendBusinessLeadEmails } from "@/lib/business-email";
import { isRateLimited } from "@/lib/rate-limit";
import { getSupabase } from "@/lib/supabase";

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  return `business-lead:${ip}`;
}

export async function POST(request: Request) {
  try {
    if (isRateLimited(clientKey(request))) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const body = await request.json();
    const parsed = parseBusinessLead(body);

    if (!parsed.ok) {
      if (parsed.error === "spam") {
        return NextResponse.json({ success: true });
      }
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    const lead = parsed.data;
    const supabase = getSupabase();
    const now = new Date().toISOString();

    const { data: existing, error: lookupError } = await supabase
      .from("business_leads")
      .select("id, lead_status")
      .eq("email", lead.email)
      .maybeSingle();

    if (lookupError) {
      console.error("Business lead lookup error:", lookupError);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    if (existing && existing.lead_status !== "withdrawn") {
      return NextResponse.json({ error: "duplicate" }, { status: 409 });
    }

    const row = {
      company_name: lead.companyName,
      contact_name: lead.contactName,
      email: lead.email,
      phone: lead.phone,
      company_country: lead.companyCountry,
      business_type: lead.businessType,
      estimated_vehicle_count: lead.estimatedVehicleCount,
      vehicle_registration_countries: lead.vehicleRegistrationCountries,
      preferred_vignette_types: lead.preferredVignetteTypes,
      interested_features: lead.interestedFeatures,
      additional_requirements: lead.additionalRequirements,
      consent_given: true,
      consent_timestamp: now,
      consent_version: lead.consentVersion,
      language: lead.locale,
      source_page: lead.sourcePage,
      lead_status: "new",
      updated_at: now,
    };

    const { error } = existing
      ? await supabase.from("business_leads").update(row).eq("id", existing.id)
      : await supabase.from("business_leads").insert(row);

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json({ error: "duplicate" }, { status: 409 });
      }
      console.error("Business lead save error:", error);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    try {
      await sendBusinessLeadEmails(lead);
    } catch (emailError) {
      console.error("Business lead email error:", emailError);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Business lead error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ error: "Not found" }, { status: 404 });
}
