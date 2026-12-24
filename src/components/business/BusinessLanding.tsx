import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import type { BusinessPageContent } from "@/lib/i18n/business";
import { getLocalizedPath } from "@/lib/routes";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import FAQ from "@/components/sections/FAQ";
import { RateMatrixTable } from "@/components/ui/RateMatrixTable";
import BusinessDashboardPreview from "@/components/business/BusinessDashboardPreview";
import BusinessLeadForm from "@/components/business/BusinessLeadForm";
import BusinessCtaLink from "@/components/business/BusinessCtaLink";
import BusinessPageView from "@/components/business/BusinessAnalytics";

const benefitIcons: Record<string, string> = {
  bulk: "▣",
  import: "▤",
  fleet: "▦",
  invoicing: "▥",
  confirmations: "▢",
  reminders: "◷",
};

export default function BusinessLanding({
  locale,
  dict,
  content,
}: {
  locale: Locale;
  dict: Dictionary;
  content: BusinessPageContent;
}) {
  const homePath = getLocalizedPath(locale, "home");
  const pricesPath = getLocalizedPath(locale, "prices");
  const sourcePage = getLocalizedPath(locale, "business");
  const sourceUrl = dict.common.officialNotice.sourceUrl;

  return (
    <>
      <BusinessPageView />
      <section className="hero-band">
        <div className="page-wrap py-12 sm:py-16">
          <Breadcrumbs
            items={[
              { label: dict.nav.home, href: homePath },
              { label: content.navLabel },
            ]}
          />
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div className="min-w-0">
              <p className="eyebrow text-accent">
                <span className="eyebrow-dot" aria-hidden />
                {content.hero.eyebrow}
              </p>
              <h1
                className="mt-5 max-w-xl font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.55rem] lg:leading-[1.15]"
                style={{ color: "#ffffff" }}
              >
                {content.hero.title}
              </h1>
              <p className="mt-4 max-w-xl text-lg font-semibold text-white">
                {content.hero.supporting}
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80">
                {content.hero.description}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">
                {content.hero.audience}
              </p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {content.hero.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2 text-sm text-white/90">
                    <span className="mt-0.5 font-bold text-accent" aria-hidden>
                      ✓
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <BusinessCtaLink href="#register" className="btn-primary" cta="hero_register">
                  {content.hero.primaryCta}
                </BusinessCtaLink>
                <BusinessCtaLink
                  href="#planned-features"
                  className="btn-on-dark"
                  cta="hero_features"
                >
                  {content.hero.secondaryCta}
                </BusinessCtaLink>
              </div>
              <p className="mt-4 text-sm text-white/70">{content.hero.reassurance}</p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65">
                {content.hero.availability}
              </p>
            </div>
            <BusinessDashboardPreview content={content.dashboard} />
          </div>
        </div>
      </section>

      <div className="page-wrap py-10 sm:py-14">
        <aside
          className="mb-10 rounded-[14px] border border-border-light bg-bg-surface px-5 py-4 shadow-[var(--shadow-soft)] [border-left:4px_solid_var(--accent)]"
          aria-labelledby="business-official-notice-title"
        >
          <p
            id="business-official-notice-title"
            className="font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-ink"
          >
            {content.official.title}
          </p>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-text-muted">
            {content.official.body}
          </p>
          <p className="mt-3">
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-ink no-underline hover:text-accent-deep hover:underline"
            >
              {content.official.linkLabel}
            </a>
          </p>
        </aside>

        <section id="planned-features" className="scroll-mt-28 py-4">
          <h2 className="section-heading">{content.benefits.title}</h2>
          <p className="max-w-3xl text-base font-semibold text-ink">
            {content.benefits.supporting}
          </p>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-text-muted">
            {content.benefits.description}
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {content.benefits.items.map((item) => (
              <article
                key={item.id}
                className="rounded-[14px] border border-border-light bg-bg-surface p-5"
              >
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-bg-muted text-lg text-ink"
                  aria-hidden
                >
                  {benefitIcons[item.id] ?? "•"}
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm text-text-muted">{content.benefits.plannedNote}</p>
        </section>

        <section className="py-12">
          <h2 className="section-heading">{content.audiences.title}</h2>
          <p className="max-w-3xl text-base leading-relaxed text-text-muted">
            {content.audiences.description}
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {content.audiences.items.map((item) => (
              <article
                key={item.title}
                className="rounded-[14px] border border-border-light bg-bg-surface p-5"
              >
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-text">
            {content.audiences.supporting}
          </p>
          <p className="mt-4">
            <BusinessCtaLink
              href="#register"
              className="text-sm font-bold text-ink no-underline hover:text-accent-deep hover:underline"
              cta="audiences_register"
            >
              {content.audiences.cta}
            </BusinessCtaLink>
          </p>
        </section>

        <section className="py-12">
          <h2 className="section-heading">{content.process.title}</h2>
          <p className="max-w-3xl text-base leading-relaxed text-text-muted">
            {content.process.description}
          </p>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {content.process.steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-[14px] border border-border-light bg-bg-surface p-5"
              >
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-accent-deep">
                  {String(index + 1).padStart(2, "0")} — {step.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl text-sm text-text-muted">{content.process.note}</p>
        </section>

        <section className="py-12">
          <h2 className="section-heading">{content.pricing.title}</h2>
          <p className="max-w-3xl text-base leading-relaxed text-text-muted">
            {content.pricing.description}
          </p>
          <div className="mt-6 rounded-[14px] border border-border-light bg-bg-surface p-4 sm:p-6">
            <RateMatrixTable
              matrix={dict.home.rateMatrix}
              caption={content.pricing.title}
              locale={locale}
            />
            <p className="mt-4 text-sm text-text-muted">{content.pricing.note}</p>
            <p className="mt-4">
              <Link href={pricesPath} className="text-sm font-bold text-ink no-underline hover:text-accent-deep hover:underline">
                {content.pricing.linkLabel}
              </Link>
            </p>
          </div>
        </section>

        <section
          id="register"
          className="scroll-mt-28 rounded-[18px] border border-border-light bg-bg-surface p-6 shadow-[var(--shadow-soft)] sm:p-8"
        >
          <h2 className="section-heading">{content.form.title}</h2>
          <p className="max-w-3xl text-base leading-relaxed text-text-muted">
            {content.form.description}
          </p>
          <div className="mt-6">
            <BusinessLeadForm
              locale={locale}
              content={content.form}
              sourcePage={sourcePage}
            />
          </div>
          <p className="notice-box mt-6 text-sm">{content.notice}</p>
        </section>

        <FAQ title={content.faqTitle} items={content.faqs} />

        <section className="rounded-[18px] bg-navy px-6 py-10 text-white sm:px-8">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white">
            {content.finalCta.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            {content.finalCta.description}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            {content.finalCta.supporting}
          </p>
          <div className="mt-6">
            <BusinessCtaLink href="#register" className="btn-primary" cta="final_register">
              {content.finalCta.cta}
            </BusinessCtaLink>
          </div>
          <p className="mt-5 text-sm text-white/75">{content.finalCta.contactPrompt}</p>
          <p className="mt-1 text-sm text-white/75">
            {content.finalCta.contactLabel}{" "}
            <a href={`mailto:${dict.site.contactEmail}`} className="font-semibold text-accent no-underline hover:underline">
              {dict.site.contactEmail}
            </a>.
          </p>
        </section>
      </div>
    </>
  );
}
