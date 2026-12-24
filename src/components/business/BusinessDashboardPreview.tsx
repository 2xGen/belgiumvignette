import type { BusinessPageContent } from "@/lib/i18n/business";

export default function BusinessDashboardPreview({
  content,
}: {
  content: BusinessPageContent["dashboard"];
}) {
  return (
    <aside
      className="overflow-hidden rounded-[18px] border border-white/15 bg-bg-surface text-ink shadow-[var(--shadow-lift)]"
      aria-label={content.previewLabel}
    >
      <div className="border-b border-border-light bg-navy px-4 py-3 text-white sm:px-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          {content.previewLabel}
        </p>
        <p className="mt-1 font-[family-name:var(--font-display)] text-base font-bold text-white">
          {content.title}
        </p>
        <p className="mt-1 text-xs text-white/65">{content.overviewLabel}</p>
      </div>

      <div className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-4 sm:p-5">
        {content.cards.map((card) => (
          <div
            key={card.label}
            className="rounded-[12px] border border-border-light bg-bg-muted/70 px-3 py-3"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
              {card.label}
            </p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-xl font-extrabold text-ink">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="px-4 pb-4 sm:px-5">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-text-muted">
          {content.vehiclesLabel}
        </p>
        <ul className="mt-2 divide-y divide-border-light rounded-[12px] border border-border-light">
          {content.rows.map((row) => (
            <li
              key={row.registration}
              className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm"
            >
              <span className="font-semibold text-ink">
                <span className="mr-2" aria-hidden>
                  {row.flag}
                </span>
                {row.registration}
              </span>
              <span className="text-xs font-semibold text-text-muted">{row.status}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-2 border-t border-border-light p-4 sm:grid-cols-2 sm:p-5">
        <div className="rounded-[12px] border border-border-light bg-bg-muted/50 px-3 py-3">
          <p className="text-sm font-semibold text-ink">{content.importLabel}</p>
          <p className="mt-1 text-xs text-text-muted">{content.importFormats}</p>
        </div>
        <div className="rounded-[12px] border border-border-light bg-bg-muted/50 px-3 py-3">
          <p className="text-sm font-semibold text-ink">{content.remindersLabel}</p>
          <p className="mt-1 text-xs text-text-muted">{content.remindersValue}</p>
        </div>
      </div>
    </aside>
  );
}
