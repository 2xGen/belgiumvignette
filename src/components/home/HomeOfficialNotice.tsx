import type { Dictionary } from "@/lib/i18n/types";

export default function HomeOfficialNotice({ dict }: { dict: Dictionary }) {
  const sourceUrl = dict.common.officialNotice.sourceUrl;

  return (
    <aside
      className="mb-8 rounded-[14px] border border-border-light bg-bg-surface px-5 py-4 shadow-[var(--shadow-soft)] [border-left:4px_solid_var(--accent)]"
      aria-labelledby="home-official-notice-title"
    >
      <p
        id="home-official-notice-title"
        className="font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-ink"
      >
        Planned introduction in 2027
      </p>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-text-muted">
        The Belgian road vignette has not yet been introduced. Currently
        published plans, including those of the Flemish government, remain
        subject to final parliamentary approval and are not yet confirmed
        nationwide legislation.
      </p>
      <p className="mt-3">
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-bold text-ink no-underline hover:text-accent-deep hover:underline"
        >
          Official government information →
        </a>
      </p>
    </aside>
  );
}
