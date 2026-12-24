import type { Locale } from "@/lib/i18n/config";
import type { FaqItem } from "@/lib/i18n/types";
import { isPageAvailable } from "@/lib/routes";
import { businessContentByLocale } from "@/lib/i18n/business-pages";

export const BUSINESS_CONSENT_VERSION = "2026-12-24";

export const businessTypes = [
  "car_rental",
  "leasing",
  "corporate_fleet",
  "dealership_garage",
  "logistics_delivery",
  "fleet_management",
  "other",
] as const;

export type BusinessType = (typeof businessTypes)[number];

export const vignetteValidityOptions = [
  "1_day",
  "10_days",
  "1_month",
  "2_months",
  "annual",
  "undecided",
] as const;

export type VignetteValidityOption = (typeof vignetteValidityOptions)[number];

export const interestedFeatureOptions = [
  "bulk_purchasing",
  "vehicle_import",
  "consolidated_invoicing",
  "fleet_dashboard",
  "purchase_confirmations",
  "renewal_reminders",
  "other",
] as const;

export type InterestedFeatureOption = (typeof interestedFeatureOptions)[number];

export const countryCodes = [
  "AT",
  "BE",
  "BG",
  "CH",
  "CY",
  "CZ",
  "DE",
  "DK",
  "EE",
  "ES",
  "FI",
  "FR",
  "GB",
  "GR",
  "HR",
  "HU",
  "IE",
  "IT",
  "LT",
  "LU",
  "LV",
  "MT",
  "NL",
  "NO",
  "PL",
  "PT",
  "RO",
  "SE",
  "SI",
  "SK",
  "US",
  "OTHER",
] as const;

export type CountryCode = (typeof countryCodes)[number];

const otherCountryLabel: Record<Locale, string> = {
  nl: "Overig",
  fr: "Autre",
  en: "Other",
  de: "Sonstiges",
  es: "Otro",
  pl: "Inny",
  cs: "Jiné",
  it: "Altro",
  sv: "Annat",
  da: "Andet",
  ro: "Altele",
};

export function getCountryName(code: CountryCode, locale: Locale): string {
  if (code === "OTHER") return otherCountryLabel[locale];
  try {
    return new Intl.DisplayNames([locale], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}

export interface BusinessPageContent {
  metaTitle: string;
  metaDescription: string;
  navLabel: string;
  hero: {
    eyebrow: string;
    title: string;
    supporting: string;
    description: string;
    audience: string;
    benefits: string[];
    primaryCta: string;
    secondaryCta: string;
    reassurance: string;
    availability: string;
  };
  official: {
    title: string;
    body: string;
    linkLabel: string;
  };
  benefits: {
    title: string;
    supporting: string;
    description: string;
    plannedNote: string;
    items: { id: string; title: string; description: string }[];
  };
  dashboard: {
    previewLabel: string;
    overviewLabel: string;
    title: string;
    cards: { label: string; value: string }[];
    vehiclesLabel: string;
    rows: { flag: string; registration: string; status: string }[];
    importLabel: string;
    importFormats: string;
    remindersLabel: string;
    remindersValue: string;
  };
  audiences: {
    title: string;
    description: string;
    supporting: string;
    cta: string;
    items: { title: string; description: string }[];
  };
  process: {
    title: string;
    description: string;
    steps: { title: string; description: string }[];
    note: string;
  };
  pricing: {
    title: string;
    description: string;
    note: string;
    linkLabel: string;
  };
  form: {
    title: string;
    description: string;
    companyName: string;
    companyNamePlaceholder: string;
    contactName: string;
    contactNamePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    companyCountry: string;
    companyCountryPlaceholder: string;
    businessType: string;
    businessTypePlaceholder: string;
    businessTypeOptions: Record<BusinessType, string>;
    vehicleCount: string;
    vehicleCountPlaceholder: string;
    vehicleCountHint: string;
    additional: string;
    additionalPlaceholder: string;
    consent: string;
    privacyLink: string;
    submit: string;
    submitting: string;
    footerNote: string;
    successTitle: string;
    successBody: string[];
    error: string;
    duplicate: string;
  };
  faqTitle: string;
  faqs: FaqItem[];
  finalCta: {
    title: string;
    description: string;
    supporting: string;
    cta: string;
    contactPrompt: string;
    contactLabel: string;
  };
  notice: string;
  home: {
    eyebrow: string;
    title: string;
    description: string;
    features: string[];
    cta: string;
    supporting: string;
  };
  callout: {
    text: string;
    linkLabel: string;
  };
}

export function getBusinessContent(locale: Locale): BusinessPageContent | null {
  if (!isPageAvailable(locale, "business")) return null;
  return businessContentByLocale[locale] ?? null;
}
