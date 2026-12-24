import type { Locale } from "@/lib/i18n/config";
import type { RateMatrix } from "@/lib/i18n/types";
import { formatRateAmount } from "@/lib/i18n/rate-matrix";

export function RateMatrixTable({
  matrix,
  caption,
  locale,
}: {
  matrix: RateMatrix;
  caption?: string;
  locale?: Locale;
}) {
  const format = (value: string) =>
    locale ? formatRateAmount(value, locale) : value;

  return (
    <div className="table-wrap rate-matrix-wrap">
      <table className="content-table rate-matrix-table min-w-[40rem]">
        {(caption || matrix.title) && (
          <caption className="sr-only">{caption ?? matrix.title}</caption>
        )}
        <thead>
          <tr>
            <th scope="col" className="!whitespace-normal">
              {matrix.vehicleHeader}
            </th>
            <th scope="col">{matrix.dayHeader}</th>
            <th scope="col">{matrix.tenDaysHeader}</th>
            <th scope="col">{matrix.monthHeader}</th>
            <th scope="col">{matrix.twoMonthsHeader}</th>
            <th scope="col">{matrix.yearHeader}</th>
          </tr>
        </thead>
        <tbody>
          {matrix.rows.map((row) => (
            <tr key={row.label}>
              <th scope="row" className="!whitespace-normal">
                {row.label}
              </th>
              <td>{format(row.day)}</td>
              <td>{format(row.tenDays)}</td>
              <td>{format(row.month)}</td>
              <td>{format(row.twoMonths)}</td>
              <td>{format(row.year)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
