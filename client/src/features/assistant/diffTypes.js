// Labels and colors of the coach-vs-assistant difference types and importance levels
// (result view + PDF). Types must match DIFF_TYPES in server/src/services/ai/compare.js.
export const DIFF_TYPES = {
  replaced: { label: 'جایگزین', chip: 'bg-warn/15 text-warn', pdf: 'warn' },
  removed: { label: 'حذف', chip: 'bg-danger/15 text-danger', pdf: 'danger' },
  added: { label: 'اضافه', chip: 'bg-sage/15 text-sage', pdf: 'ok' },
  'sets-reps': { label: 'ست/تکرار', chip: 'bg-sky-400/15 text-sky-300', pdf: 'info' },
  order: { label: 'ترتیب', chip: 'bg-violet-400/15 text-violet-300', pdf: 'info' },
  'rest-tempo': { label: 'استراحت/تمپو', chip: 'bg-sky-400/15 text-sky-300', pdf: 'info' },
  'new-section': { label: 'بخش جدید', chip: 'bg-emerald/25 text-sage-soft', pdf: 'ok' },
};
export const diffType = (type) => DIFF_TYPES[type] ?? DIFF_TYPES.replaced;

export const IMPORTANCE = {
  high: { label: 'مهم', tone: 'danger' },
  medium: { label: 'متوسط', tone: 'warn' },
  low: { label: 'جزئی', tone: 'mute' },
};

// Row status in the side-by-side view (from the server's name matching).
export const ROW_STYLES = {
  same: { coach: '', assistant: '' },
  'sets-reps': { coach: 'text-sky-300', assistant: 'text-sky-300' },
  replaced: {
    coach: 'text-danger line-through decoration-danger/60',
    assistant: 'text-warn font-bold',
  },
  removed: { coach: 'text-danger line-through decoration-danger/60', assistant: '' },
  added: { coach: '', assistant: 'text-sage font-bold' },
};

export const PRIORITY_TONES = { بالا: 'danger', متوسط: 'warn', پایین: 'mute' };
export const GENERAL_DAY = 'کل برنامه';

export const SOURCE_LABELS = {
  ai: 'مقایسه هوش مصنوعی',
  demo: 'مقایسه نمایشی',
  fallback: 'مقایسه خودکار (بر اساس نام حرکات)',
};
