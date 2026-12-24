import type { Locale } from "@/lib/i18n/config";
import type { BusinessPageContent } from "@/lib/i18n/business";
import { cs } from "./cs";
import { da } from "./da";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { nl } from "./nl";
import { pl } from "./pl";
import { ro } from "./ro";
import { sv } from "./sv";

export const businessContentByLocale: Record<Locale, BusinessPageContent> = {
  nl,
  fr,
  en,
  de,
  es,
  pl,
  cs,
  it,
  sv,
  da,
  ro,
};
