// Converts Persian/Arabic digits to English so "۰۹۱۲..." and "0912..." are treated the same.
const PERSIAN = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC = '٠١٢٣٤٥٦٧٨٩';

export function toEnglishDigits(value) {
  return String(value ?? '')
    .replace(/[۰-۹]/g, (d) => String(PERSIAN.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(ARABIC.indexOf(d)));
}

export function normalizePhone(value) {
  return toEnglishDigits(value).replace(/\D/g, '');
}

export const isIranMobile = (phone) => /^09\d{9}$/.test(phone);
