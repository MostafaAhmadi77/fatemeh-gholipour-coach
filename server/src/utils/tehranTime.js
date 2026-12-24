// Booking slots are stored as local Tehran wall-clock strings ("2026-12-28" + "17:30").
// These helpers give "now" in the same format so past slots can be filtered out.
const formatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Tehran',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

/** "2026-12-24 20:36" in Tehran time. */
export function tehranNow(date = new Date()) {
  const parts = Object.fromEntries(formatter.formatToParts(date).map((p) => [p.type, p.value]));
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}`;
}

/** "YYYY-MM-DD" that is `days` after the given "YYYY-MM-DD". */
export function addDays(isoDate, days) {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/** true when the slot's date+time is already past in Tehran. */
export const isPast = (slot, now = tehranNow()) => `${slot.date} ${slot.time}` <= now;

/** 0 = Sunday … 5 = Friday, 6 = Saturday */
export const weekDay = (isoDate) => new Date(`${isoDate}T00:00:00Z`).getUTCDay();
