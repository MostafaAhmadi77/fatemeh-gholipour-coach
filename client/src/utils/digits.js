// Persian <-> English digit helpers. The UI shows Persian digits; the API stores English ones.
const PERSIAN = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC = '٠١٢٣٤٥٦٧٨٩';

/** 12.5 -> "۱۲٫۵" */
export function toPersianDigits(value) {
  return String(value)
    .replace(/\d/g, (d) => PERSIAN[Number(d)])
    .replace(/([۰-۹])\.(?=[۰-۹])/g, '$1٫');
}

/** "۱۲٫۵" -> "12.5" */
export function toEnglishDigits(value) {
  return String(value ?? '')
    .replace(/[۰-۹]/g, (d) => String(PERSIAN.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(ARABIC.indexOf(d)))
    .replace(/[٫,]/g, '.');
}

/** Parses a number typed with any digits. Returns NaN when invalid. */
export function parseNumber(value) {
  const number = parseFloat(toEnglishDigits(value));
  return Number.isFinite(number) ? number : NaN;
}

/** Keeps only digits (English). */
export const onlyDigits = (value) => toEnglishDigits(value).replace(/\D/g, '');

/** Iranian mobile: 09xxxxxxxxx */
export const isValidMobile = (value) => /^09\d{9}$/.test(onlyDigits(value));
