// Structured athlete info fields of the request form (saved on the athlete, sent to the AI).
// main = always visible, more = inside «اطلاعات بیشتر». Keys must match server/src/services/ai/athleteProfile.js.
export const LEVELS = ['مبتدی', 'متوسط', 'پیشرفته'];
export const PLACES = ['باشگاه', 'خانه', 'باشگاه و خانه'];

export const MAIN_FIELDS = [
  { key: 'age', label: 'سن', numeric: true, placeholder: '۳۲' },
  { key: 'level', label: 'سطح', options: LEVELS },
  { key: 'daysPerWeek', label: 'روز تمرین در هفته', numeric: true, placeholder: '۳' },
  { key: 'sessionMinutes', label: 'مدت جلسه (دقیقه)', numeric: true, placeholder: '۶۰' },
  { key: 'place', label: 'محل تمرین', options: ['', ...PLACES] },
  { key: 'goal', label: 'هدف شاگرد', placeholder: 'مثلاً کاهش ۵ کیلو و رفع درد کمر', wide: true },
  {
    key: 'injuries',
    label: 'آسیب‌ها و دردها',
    placeholder: 'مثلاً زانو درد خفیف هنگام پله',
    wide: true,
  },
  {
    key: 'posture',
    label: 'مشکلات پاسچر',
    placeholder: 'مثلاً شانه‌های گرد، سر به جلو',
    wide: true,
  },
];

export const MORE_FIELDS = [
  { key: 'experience', label: 'سابقه تمرین', placeholder: 'مثلاً ۶ ماه باشگاه، ۲ سال وقفه' },
  { key: 'equipment', label: 'تجهیزات در دسترس', placeholder: 'مثلاً دمبل تا ۱۰ کیلو، کش' },
  { key: 'lifestyle', label: 'شغل و سبک زندگی', placeholder: 'مثلاً کارمند، ۸ ساعت نشسته' },
  { key: 'medical', label: 'بیماری‌ها و داروها', placeholder: 'مثلاً کم‌کاری تیروئید، لووتیروکسین' },
  { key: 'sleep', label: 'خواب', placeholder: 'مثلاً ۶ ساعت، نامنظم' },
  { key: 'stress', label: 'استرس', placeholder: 'مثلاً زیاد (کاری)' },
  {
    key: 'diet',
    label: 'محدودیت/ترجیح غذایی',
    placeholder: 'مثلاً گیاه‌خوار، حساسیت به لاکتوز',
    wide: true,
  },
];

export const ALL_FIELDS = [...MAIN_FIELDS, ...MORE_FIELDS];
export const emptyProfile = () => ({
  ...Object.fromEntries(ALL_FIELDS.map((f) => [f.key, ''])),
  level: LEVELS[0],
});
