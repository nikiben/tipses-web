/**
 * Presentation formatting for structured content (dates, places, money, numbers).
 * Content stays raw (ISO dates, numeric amounts) so a CMS can own the data while
 * the site owns how it reads. Dates are parsed and formatted in UTC so server
 * and client render identically.
 */
import type { Fee, SessionLocation, WorkshopSession } from "@/content/types";

const LOCALE = "en-CA";

function parseDate(iso: string): Date {
  return new Date(`${iso}T00:00:00Z`);
}

const fmt = (opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(LOCALE, { timeZone: "UTC", ...opts });
const dayFmt = fmt({ day: "numeric" });
const monthYearFmt = fmt({ month: "short", year: "numeric" });
const fullFmt = fmt({ day: "numeric", month: "short", year: "numeric" });

/** Long form, e.g. "Mar 8–12, 2027", "Mar 28 – Apr 2, 2027", "Mar 8, 2027". */
export function formatSessionDates(session: WorkshopSession | null): string | null {
  if (!session?.startDate) return null;
  const start = parseDate(session.startDate);
  const end = session.endDate ? parseDate(session.endDate) : null;
  return end && end.getTime() !== start.getTime()
    ? fullFmt.formatRange(start, end)
    : fullFmt.format(start);
}

/** Date tile parts, e.g. { label: "Mar 2027", value: "8–12" }; null when TBA. */
export function formatSessionTile(
  session: WorkshopSession | null,
): { label: string; value: string } | null {
  if (!session?.startDate) return null;
  const start = parseDate(session.startDate);
  const end = session.endDate ? parseDate(session.endDate) : null;
  const sameMonth =
    end &&
    start.getUTCFullYear() === end.getUTCFullYear() &&
    start.getUTCMonth() === end.getUTCMonth();
  const value =
    end && sameMonth && end.getTime() !== start.getTime()
      ? `${dayFmt.format(start)}–${dayFmt.format(end)}`
      : dayFmt.format(start);
  return { label: monthYearFmt.format(start).replace(".", ""), value };
}

/** "Lagos, Nigeria" (venue omitted from short form). */
export function formatLocation(location: SessionLocation | null): string | null {
  return location ? `${location.city}, ${location.country}` : null;
}

/** "USD 1,500 per participant" — currency code avoids ambiguous "$". */
export function formatFee(fee: Fee | null): string | null {
  if (!fee) return null;
  const amount = new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency: fee.currency,
    currencyDisplay: "code",
    maximumFractionDigits: fee.amount % 1 === 0 ? 0 : 2,
  }).format(fee.amount);
  return fee.unit ? `${amount} ${fee.unit}` : amount;
}

/** "2,000". */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat(LOCALE).format(value);
}

/** "Toronto, Ontario, Canada". */
export function formatAddress(a: { locality: string; region: string; country: string }): string {
  return [a.locality, a.region, a.country].filter(Boolean).join(", ");
}
