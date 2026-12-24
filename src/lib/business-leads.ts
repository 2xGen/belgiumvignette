import {
  BUSINESS_CONSENT_VERSION,
  businessTypes,
  countryCodes,
  interestedFeatureOptions,
  vignetteValidityOptions,
  type BusinessType,
  type CountryCode,
  type InterestedFeatureOption,
  type VignetteValidityOption,
} from "@/lib/i18n/business";
import { isValidLocale, type Locale } from "@/lib/i18n/config";

export interface BusinessLeadInput {
  companyName: string;
  contactName: string;
  email: string;
  phone: string | null;
  companyCountry: CountryCode;
  businessType: BusinessType;
  estimatedVehicleCount: number;
  vehicleRegistrationCountries: CountryCode[];
  preferredVignetteTypes: VignetteValidityOption[];
  interestedFeatures: InterestedFeatureOption[];
  additionalRequirements: string | null;
  locale: Locale;
  sourcePage: string;
  consentVersion: string;
}

function asTrimmedString(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > max) return null;
  return trimmed;
}

function isCountryCode(value: unknown): value is CountryCode {
  return typeof value === "string" && (countryCodes as readonly string[]).includes(value);
}

function uniqueAllowed<T extends string>(
  value: unknown,
  allowed: readonly T[],
): T[] | null {
  if (value == null) return [];
  if (!Array.isArray(value)) return null;
  const unique = [...new Set(value)];
  if (unique.some((item) => typeof item !== "string" || !allowed.includes(item as T))) {
    return null;
  }
  return unique as T[];
}

export function parseBusinessLead(
  body: unknown,
): { ok: true; data: BusinessLeadInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid payload" };
  }

  const input = body as Record<string, unknown>;

  if (typeof input.website === "string" && input.website.trim()) {
    return { ok: false, error: "spam" };
  }

  if (input.consent !== true) {
    return { ok: false, error: "Consent required" };
  }

  const companyName = asTrimmedString(input.companyName, 160);
  const contactName = asTrimmedString(input.contactName, 120);
  const emailRaw = asTrimmedString(input.email, 254);
  if (!companyName || !contactName || !emailRaw) {
    return { ok: false, error: "Missing required fields" };
  }

  const email = emailRaw.toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Invalid email" };
  }

  let phone: string | null = null;
  if (typeof input.phone === "string" && input.phone.trim()) {
    phone = input.phone.trim();
    if (phone.length > 40 || !/^[+0-9().\-\s]{6,40}$/.test(phone)) {
      return { ok: false, error: "Invalid phone" };
    }
  }

  if (!isCountryCode(input.companyCountry)) {
    return { ok: false, error: "Invalid company country" };
  }

  if (
    typeof input.businessType !== "string" ||
    !(businessTypes as readonly string[]).includes(input.businessType)
  ) {
    return { ok: false, error: "Invalid business type" };
  }

  const count = Number(input.estimatedVehicleCount);
  if (!Number.isInteger(count) || count < 1 || count > 1_000_000) {
    return { ok: false, error: "Invalid vehicle count" };
  }

  const vehicleRegistrationCountries = uniqueAllowed(
    input.vehicleRegistrationCountries,
    countryCodes,
  );
  const preferredVignetteTypes = uniqueAllowed(
    input.preferredVignetteTypes,
    vignetteValidityOptions,
  );
  const interestedFeatures = uniqueAllowed(
    input.interestedFeatures,
    interestedFeatureOptions,
  );

  if (
    !vehicleRegistrationCountries ||
    !preferredVignetteTypes ||
    !interestedFeatures
  ) {
    return { ok: false, error: "Invalid selections" };
  }

  let additionalRequirements: string | null = null;
  if (typeof input.additionalRequirements === "string" && input.additionalRequirements.trim()) {
    additionalRequirements = input.additionalRequirements.trim();
    if (additionalRequirements.length > 2000) {
      return { ok: false, error: "Additional requirements too long" };
    }
  }

  const locale =
    typeof input.locale === "string" && isValidLocale(input.locale)
      ? input.locale
      : "en";

  const sourcePage =
    typeof input.sourcePage === "string" &&
    /^\/[a-z]{2}\/[a-z0-9-]{1,64}$/.test(input.sourcePage)
      ? input.sourcePage
      : `/${locale}/business`;

  return {
    ok: true,
    data: {
      companyName,
      contactName,
      email,
      phone,
      companyCountry: input.companyCountry,
      businessType: input.businessType as BusinessType,
      estimatedVehicleCount: count,
      vehicleRegistrationCountries,
      preferredVignetteTypes,
      interestedFeatures,
      additionalRequirements,
      locale,
      sourcePage,
      consentVersion: BUSINESS_CONSENT_VERSION,
    },
  };
}
