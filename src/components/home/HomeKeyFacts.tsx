import type { Locale } from "@/lib/i18n/config";
import { formatRateAmount, RATE_VALUES } from "@/lib/i18n/rate-matrix";

const facts = [
  { label: "Planned introduction", value: "1 May 2027" },
  { label: "Planned sales start", value: "2 April 2027" },
  { label: "Daily vignette", valueKey: "daily" as const },
  { label: "Annual vignette", valueKey: "annual" as const },
];

export default function HomeKeyFacts({ locale }: { locale: Locale }) {
  return (
    <div className="mt-8">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/60">
        Planned dates and rates
      </p>
      <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {facts.map((fact) => {
          const value =
            fact.value ??
            (fact.valueKey === "daily"
              ? `from ${formatRateAmount(RATE_VALUES.zeroEmission.day, locale)}`
              : `from ${formatRateAmount(RATE_VALUES.zeroEmission.year, locale)}`);

          return (
            <div
              key={fact.label}
              className="rounded-xl border border-white/15 bg-white/[0.08] px-3 py-3"
            >
              <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/60">
                {fact.label}
              </dt>
              <dd className="mt-1 text-sm font-bold text-white">{value}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
