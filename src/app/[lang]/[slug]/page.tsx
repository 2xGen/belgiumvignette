import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locales, type Locale, isValidLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  routes,
  getPageKeyFromSlug,
  getLocalizedPath,
  isPageAvailable,
  type PageKey,
} from "@/lib/routes";
import { getBusinessContent } from "@/lib/i18n/business";
import BusinessLanding from "@/components/business/BusinessLanding";
import { buildPageMetadata, buildCanonical, getSiteUrl, hreflangCodes } from "@/lib/seo";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildWebPageJsonLd,
} from "@/lib/json-ld";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import {
  PageHero,
  renderSubpageContent,
  getSubpageContent,
} from "@/components/pages/SubpageContent";
import { getAllArticles } from "@/lib/content/articles";

const subpageKeys = Object.keys(routes) as Exclude<PageKey, "home">[];

export async function generateStaticParams() {
  const params: { lang: Locale; slug: string }[] = [];
  for (const lang of locales) {
    for (const key of subpageKeys) {
      if (!isPageAvailable(lang, key)) continue;
      params.push({ lang, slug: routes[key][lang] });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) return {};

  const pageKey = getPageKeyFromSlug(lang, slug);
  if (!pageKey || !isPageAvailable(lang, pageKey)) return {};

  const dict = await getDictionary(lang);
  const meta = dict.meta[pageKey];
  const path = getLocalizedPath(lang, pageKey);

  return buildPageMetadata({
    locale: lang,
    pageKey,
    title: meta.title,
    description: meta.description,
    path,
  });
}

function getFaqsForPage(dict: Awaited<ReturnType<typeof getDictionary>>, pageKey: PageKey) {
  switch (pageKey) {
    case "prices":
      return dict.prices.faqs;
    case "foreign":
      return dict.foreign.faqs;
    case "exemptions":
      return dict.exemptions.faqs;
    case "fines":
      return dict.fines.faqs;
    case "buy":
      return dict.buy.faqs;
    case "business":
      return getBusinessContent(dict.locale)?.faqs ?? [];
    case "tolls":
      return dict.tolls.faqs;
    case "dailyVignette":
      return dict.dailyVignette.faqs;
    case "monthlyVignette":
      return dict.monthlyVignette.faqs;
    case "annualVignette":
      return dict.annualVignette.faqs;
    case "electricVignette":
      return dict.electricVignette.faqs;
    default:
      return [];
  }
}

export default async function Subpage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) notFound();

  const pageKey = getPageKeyFromSlug(lang, slug);
  if (!pageKey || !isPageAvailable(lang, pageKey)) notFound();

  const dict = await getDictionary(lang);

  if (pageKey === "business") {
    const business = getBusinessContent(lang);
    if (!business) notFound();

    const path = getLocalizedPath(lang, pageKey);
    const homePath = getLocalizedPath(lang, "home");
    const siteUrl = getSiteUrl();
    const canonical = buildCanonical(path);
    const jsonLd = [
      buildWebPageJsonLd({
        name: dict.meta.business.title,
        description: dict.meta.business.description,
        url: canonical,
        dateModified: dict.common.lastUpdatedIso,
        inLanguage: hreflangCodes[lang],
        siteUrl,
      }),
      buildBreadcrumbJsonLd([
        { name: dict.nav.home, url: buildCanonical(homePath) },
        { name: business.hero.title, url: canonical },
      ]),
      buildFaqJsonLd(business.faqs),
    ];

    return (
      <>
        <JsonLd data={jsonLd} />
        <BusinessLanding locale={lang} dict={dict} content={business} />
      </>
    );
  }

  const content = getSubpageContent(pageKey, dict);
  if (!content) notFound();

  const path = getLocalizedPath(lang, pageKey);
  const homePath = getLocalizedPath(lang, "home");
  const faqs = getFaqsForPage(dict, pageKey);
  const siteUrl = getSiteUrl();
  const canonical = buildCanonical(path);

  const breadcrumbItems = [
    { name: dict.nav.home, url: buildCanonical(homePath) },
    { name: content.title, url: canonical },
  ];

  const jsonLd = [
    buildWebPageJsonLd({
      name: dict.meta[pageKey].title,
      description: dict.meta[pageKey].description,
      url: canonical,
      dateModified: dict.common.lastUpdatedIso,
      inLanguage: hreflangCodes[lang],
      siteUrl,
    }),
    buildBreadcrumbJsonLd(breadcrumbItems),
    ...(faqs.length ? [buildFaqJsonLd(faqs)] : []),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="page-wrap py-8 sm:py-10">
        <Breadcrumbs
          items={[
            { label: dict.nav.home, href: homePath },
            { label: content.title },
          ]}
        />
        <PageHero
          title={content.title}
          intro={content.intro}
          badge={content.badge}
          dict={dict}
          showSiteNotice={
            pageKey !== "news" &&
            pageKey !== "acquisition" &&
            pageKey !== "routeChecker"
          }
          wide={pageKey === "tolls" || pageKey === "routeChecker"}
        />
        {renderSubpageContent(pageKey, dict, {
          articles: pageKey === "news" ? getAllArticles() : undefined,
          locale: lang,
        })}
      </div>
    </>
  );
}
