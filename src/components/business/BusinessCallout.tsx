import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { getBusinessContent } from "@/lib/i18n/business";
import { getLocalizedPath, isPageAvailable } from "@/lib/routes";

export default function BusinessCallout({ locale }: { locale: Locale }) {
  if (!isPageAvailable(locale, "business")) return null;
  const content = getBusinessContent(locale);
  if (!content) return null;

  return (
    <p className="mt-8 text-sm leading-relaxed text-text">
      {content.callout.text}{" "}
      <Link href={getLocalizedPath(locale, "business")} className="text-link">
        {content.callout.linkLabel}
      </Link>
    </p>
  );
}
