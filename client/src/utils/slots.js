// Helpers for booking slots. A slot's date/time are Tehran wall-clock strings
// ("2026-12-28", "17:30"), so they are formatted as UTC to avoid any timezone shift.
import { toPersianDigits } from './digits';

const jalaliUtc = (options) =>
  new Intl.DateTimeFormat('fa-IR-u-ca-persian', { timeZone: 'UTC', ...options });

const asDate = (isoDate) => new Date(`${isoDate}T12:00:00Z`);

/** { weekday: "شنبه", day: "۶", month: "دی" } */
export function slotDayParts(isoDate) {
  const date = asDate(isoDate);
  return {
    weekday: jalaliUtc({ weekday: 'long' }).format(date),
    day: jalaliUtc({ day: 'numeric' }).format(date),
    month: jalaliUtc({ month: 'long' }).format(date),
  };
}

/** "شنبه ۶ دی ۱۴۰۵" */
export const slotDayLabel = (isoDate) =>
  jalaliUtc({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(
    asDate(isoDate),
  );

/** "۱۷:۳۰" */
export const slotTimeLabel = (time) => toPersianDigits(time);

/** [{ date, slots: [...] }] in date order. */
export function groupSlotsByDay(slots) {
  const days = new Map();
  for (const slot of slots) {
    if (!days.has(slot.date)) days.set(slot.date, []);
    days.get(slot.date).push(slot);
  }
  return [...days.entries()].map(([date, daySlots]) => ({ date, slots: daySlots }));
}

/** "YYYY-MM-DD" of today in Tehran. */
export const tehranToday = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tehran' }).format(new Date());

/** Booking status labels + colors (badge tone). */
export const BOOKING_STATUS = {
  pending: { label: 'در انتظار تأیید', tone: 'warn' },
  confirmed: { label: 'تأیید شده', tone: 'gold' },
  done: { label: 'انجام شد', tone: 'mute' },
  cancelled: { label: 'لغو شده', tone: 'danger' },
};
