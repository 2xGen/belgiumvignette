import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { getLatestArticles } from "@/lib/content/articles";
import { getLocalizedPath } from "@/lib/routes";
import { ArticleListingItem } from "@/components/ui/ArticleListingItem";

export default function LatestNews({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const latest = getLatestArticles(3);
  if (!latest.length) return null;

  return (
    <section className="py-10 sm:py-12">
      <h2 className="section-heading">{dict.news.latestArticles}</h2>
      <ul className="mt-5 grid gap-4">
        {latest.map((article) => (
          <li
            key={article.id}
            className="rounded-[14px] border border-border-light bg-bg-surface p-5 sm:p-6"
          >
            <ArticleListingItem article={article} locale={locale} dict={dict} />
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm">
        <Link
          href={getLocalizedPath(locale, "news")}
          className="font-bold text-ink no-underline hover:text-accent-deep hover:underline"
        >
          {dict.nav.news} →
        </Link>
      </p>
    </section>
  );
}
