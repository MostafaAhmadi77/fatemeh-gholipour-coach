// Jalali (Persian calendar) date helpers built on the browser's Intl API — no extra library.
import { toPersianDigits } from './digits';

export const WEEK_DAYS = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];

const jalali = (options) => new Intl.DateTimeFormat('fa-IR-u-ca-persian', options);

/** Persian week-day name of a date (Saturday-first week). */
export function weekDayName(date = new Date()) {
  return WEEK_DAYS[(new Date(date).getDay() + 1) % 7];
}

/** "۲۵ آذر" */
export const shortDate = (date) => jalali({ day: 'numeric', month: 'long' }).format(new Date(date));

/** "۲۵ آذر ۱۴۰۵" */
export const longDate = (date = new Date()) =>
  jalali({ day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(date));

/** "چهارشنبه ۲۵ آذر ۱۴۰۵" */
export const fullDate = (date = new Date()) => `${weekDayName(date)} ${longDate(date)}`;

/** "۱۴۰۵/۰۹/۲۵" */
export const numericDate = (date) =>
  jalali({ year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(date));

/** "۱۴:۳۰" */
export const clockTime = (date) =>
  new Date(date).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });

/** "۵ دقیقه پیش", "۲ روز پیش", ... */
export function timeAgo(date, now = Date.now()) {
  const minutes = Math.round((now - new Date(date).getTime()) / 60_000);
  if (minutes < 1) return 'همین الان';
  if (minutes < 60) return `${toPersianDigits(minutes)} دقیقه پیش`;
  if (minutes < 1440) return `${toPersianDigits(Math.round(minutes / 60))} ساعت پیش`;
  if (minutes < 10080) return `${toPersianDigits(Math.round(minutes / 1440))} روز پیش`;
  return shortDate(date);
}

/** Greeting by hour: صبح بخیر / روز بخیر / عصر بخیر */
export function greeting(hour = new Date().getHours()) {
  if (hour < 12) return 'صبح بخیر';
  if (hour < 17) return 'روز بخیر';
  return 'عصر بخیر';
}
