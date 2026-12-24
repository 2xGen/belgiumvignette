import type { TimelineItem } from "@/lib/i18n/types";

export default function Timeline({
  title,
  items,
}: {
  title: string;
  items: TimelineItem[];
}) {
  return (
    <section className="py-10 sm:py-12">
      <h2 className="section-heading">{title}</h2>
      <ol className="relative mt-6 grid list-none gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => (
          <li
            key={item.date}
            className="rounded-[14px] border border-border-light bg-bg-surface px-4 py-4"
          >
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-accent-deep">
              <time dateTime={item.date}>{item.date}</time>
            </p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-base font-bold text-ink">
              {item.title}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-text-muted">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
