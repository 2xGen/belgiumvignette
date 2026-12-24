import { getCountryName, type CountryCode } from "@/lib/i18n/business";
import type { BusinessLeadInput } from "@/lib/business-leads";

const CONTACT_EMAIL = "info@tolls.be";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function sendEmail(payload: {
  to: string;
  subject: string;
  text: string;
  html: string;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    console.info("Business email skipped: RESEND_API_KEY or RESEND_FROM_EMAIL not configured");
    return;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [payload.to],
      subject: payload.subject,
      text: payload.text,
      html: payload.html,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Resend error ${response.status}: ${detail}`);
  }
}

export async function sendBusinessLeadEmails(lead: BusinessLeadInput): Promise<void> {
  const country = getCountryName(lead.companyCountry as CountryCode, "en");
  const registrationCountries = lead.vehicleRegistrationCountries
    .map((code) => getCountryName(code, "en"))
    .join(", ");

  const details = [
    `Company: ${lead.companyName}`,
    `Contact: ${lead.contactName}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone ?? "—"}`,
    `Company country: ${country}`,
    `Business type: ${lead.businessType}`,
    `Estimated vehicles: ${lead.estimatedVehicleCount}`,
    `Vehicle registration countries: ${registrationCountries || "—"}`,
    `Preferred vignette types: ${lead.preferredVignetteTypes.join(", ") || "—"}`,
    `Interested features: ${lead.interestedFeatures.join(", ") || "—"}`,
    `Additional requirements: ${lead.additionalRequirements ?? "—"}`,
    `Language: ${lead.locale}`,
    `Source page: ${lead.sourcePage}`,
  ].join("\n");

  await sendEmail({
    to: CONTACT_EMAIL,
    subject: `New BelgiumVignette Business Lead — ${lead.companyName} — ${lead.estimatedVehicleCount} Vehicles`,
    text: `A new business interest registration was submitted.\n\n${details}`,
    html: `<p>A new business interest registration was submitted.</p><pre>${escapeHtml(details)}</pre>`,
  });

  const confirmationText = [
    `Hello ${lead.contactName},`,
    "",
    "Thank you for registering your business interest in BelgiumVignette Business.",
    "",
    `We have received your company's estimated requirements for ${lead.estimatedVehicleCount} vehicles.`,
    "",
    "We are currently developing a dedicated solution for bulk Belgian vignette orders and centralised fleet management.",
    "",
    "We will contact you when more information about the proposed service becomes available.",
    "",
    "Your registration is free and does not constitute an order, reservation or purchase commitment.",
    "",
    "Kind regards,",
    "",
    "BelgiumVignette Business",
    CONTACT_EMAIL,
    "",
    "BelgiumVignette.be is an independent information website and is not affiliated with the Belgian authorities.",
  ].join("\n");

  await sendEmail({
    to: lead.email,
    subject: "Your BelgiumVignette Business Registration",
    text: confirmationText,
    html: `<p>Hello ${escapeHtml(lead.contactName)},</p>
<p>Thank you for registering your business interest in BelgiumVignette Business.</p>
<p>We have received your company's estimated requirements for ${lead.estimatedVehicleCount} vehicles.</p>
<p>We are currently developing a dedicated solution for bulk Belgian vignette orders and centralised fleet management.</p>
<p>We will contact you when more information about the proposed service becomes available.</p>
<p>Your registration is free and does not constitute an order, reservation or purchase commitment.</p>
<p>Kind regards,<br>BelgiumVignette Business<br>${CONTACT_EMAIL}</p>
<p>BelgiumVignette.be is an independent information website and is not affiliated with the Belgian authorities.</p>`,
  });
}
