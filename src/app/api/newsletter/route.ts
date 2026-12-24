import { NextResponse } from "next/server";
import { isValidLocale } from "@/lib/i18n/config";
import { CONSENT_POLICY_VERSION } from "@/lib/consent/config";
import { getSupabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, locale, consent, intent } = body as {
      email?: string;
      locale?: string;
      consent?: boolean;
      intent?: string;
    };

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    if (!consent) {
      return NextResponse.json({ error: "Consent required" }, { status: 400 });
    }

    const validLocale = locale && isValidLocale(locale) ? locale : "nl";
    const normalizedEmail = email.toLowerCase().trim();
    const now = new Date().toISOString();
    const sourceIntent =
      typeof intent === "string" && /^[a-z0-9_-]{1,32}$/i.test(intent)
        ? intent
        : "default";

    const supabase = getSupabase();

    const { error } = await supabase.from("belgium_vignette_subscribers").upsert(
      {
        email: normalizedEmail,
        locale: validLocale,
        source: `belgiumvignette.be/${sourceIntent}`,
        consent_given_at: now,
        consent_version: CONSENT_POLICY_VERSION,
        unsubscribed_at: null,
      },
      { onConflict: "email" },
    );

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Newsletter error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
