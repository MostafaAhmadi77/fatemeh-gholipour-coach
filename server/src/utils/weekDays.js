// Persian week days (Saturday first) and a helper to get today's name.
export const WEEK_DAYS = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];

// JS getDay(): 0 = Sunday ... 6 = Saturday  ->  Persian index: Saturday = 0
export function persianDayName(date = new Date()) {
  return WEEK_DAYS[(date.getDay() + 1) % 7];
}
