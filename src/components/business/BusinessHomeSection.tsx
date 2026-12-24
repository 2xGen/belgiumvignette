import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { getBusinessContent } from "@/lib/i18n/business";
import { getLocalizedPath, isPageAvailable } from "@/lib/routes";

export default function BusinessHomeSection({ locale }: { locale: Locale }) {
  if (!isPageAvailable(locale, "business")) return null;
  const content = getBusinessContent(locale);
  if (!content) return null;

  return (
    <section className="mb-10 rounded-[16px] border border-navy/10 bg-navy px-5 py-6 text-white shadow-[var(--shadow-soft)] sm:px-7 sm:py-7">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
        {content.home.eyebrow}
      </p>
      <h2 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white sm:text-2xl">
        {content.home.title}
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/75 sm:text-base">
        {content.home.description}
      </p>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {content.home.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-white/85">
            <span className="mt-0.5 font-bold text-accent" aria-hidden>
              ✓
            </span>
            {feature}
          </li>
        ))}
      </ul>
      <p className="mt-5">
        <Link
          href={getLocalizedPath(locale, "business")}
          className="text-sm font-bold text-accent no-underline hover:underline"
        >
          {content.home.cta}
        </Link>
      </p>
      <p className="mt-3 text-xs leading-relaxed text-white/60">
        {content.home.supporting}
      </p>
    </section>
  );
}
