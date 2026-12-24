// Before/after cards on the results page. `goal` must match one of resultFilters.
export const resultFilters = [
  { id: 'all', label: 'همه' },
  { id: 'کاهش وزن', label: 'کاهش وزن' },
  { id: 'فرم‌دهی', label: 'فرم‌دهی' },
  { id: 'قدرت', label: 'قدرت' },
];

export const results = [
  {
    name: 'مریم',
    goal: 'کاهش وزن',
    headline: '−۳٫۶ کیلو',
    sub: 'در ۱۲ هفته',
    before: '۶۶ کیلو',
    after: '۶۲٫۴ کیلو',
    quote: 'برنامه قابل اجرا بود؛ برای اولین بار وزنم پایین آمد و ماند.',
  },
  {
    name: 'نگار',
    goal: 'فرم‌دهی',
    headline: '−۶ سانت',
    sub: 'دور کمر',
    before: 'دور کمر',
    after: '−۶ سانت',
    quote: 'لباس‌هایم گشاد شدند، بی‌آنکه رژیم سختی بگیرم.',
  },
  {
    name: 'الهام',
    goal: 'قدرت',
    headline: '+۳۵ کیلو',
    sub: 'ددلیفت',
    before: '۴۰ کیلو',
    after: '۷۵ کیلو',
    quote: 'فکرش را هم نمی‌کردم روزی ۷۵ کیلو بلند کنم.',
  },
  {
    name: 'زهرا',
    goal: 'کاهش وزن',
    headline: '−۸ کیلو',
    sub: 'وزن بدن',
    before: '۸۲ کیلو',
    after: '۷۴ کیلو',
    quote: 'پیگیری هفتگی مربی نگذاشت وسط راه ول کنم.',
  },
  {
    name: 'فاطمه',
    goal: 'فرم‌دهی',
    headline: '۱۰ هفته',
    sub: 'تمرین مقاومتی و تغذیه',
    before: 'شروع',
    after: 'هفته ۱۰',
    quote: 'بدنم سفت‌تر شد و اعتمادبه‌نفسم برگشت.',
  },
  {
    name: 'نیلوفر',
    goal: 'قدرت',
    headline: '+۳۰ کیلو',
    sub: 'اسکات',
    before: '۳۰ کیلو',
    after: '۶۰ کیلو',
    quote: 'وزنه‌ام دو برابر شد و فرم حرکتم درست‌تر از همیشه است.',
  },
];

export const resultsPage = {
  hero: {
    kicker: 'نتایج شاگردان',
    title: 'نتیجه‌ها',
    accent: 'حرف می‌زنند',
    text: 'تغییرهای واقعی با برنامه تمرین و تغذیه اختصاصی و پیگیری مستقیم مربی. (نمونه)',
  },
  cta: {
    title: 'نفر بعدی تو باش',
    text: 'پلنی که با هدفت جور است را انتخاب کن و از همین هفته شروع کن.',
    to: '/plans',
    label: 'دیدن تعرفه‌ها',
  },
};
