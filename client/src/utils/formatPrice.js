// Plan prices are stored in thousands of tomans: 990 -> "۹۹۰ هزار", 1900 -> "۱٫۹ میلیون"
import { toPersianDigits } from './digits';

export function formatPrice(thousands) {
  if (thousands >= 1000) return `${toPersianDigits(String(+(thousands / 1000).toFixed(1)))} میلیون`;
  return `${toPersianDigits(thousands)} هزار`;
}
