// Content of the client satisfaction page (/testimonials) and the home teaser.
export const satisfactionSummary = {
  rating: '۴٫۹',
  reviews: '۳۸۰',
  stats: [
    { value: '۹۴٪', label: 'برنامه را تا آخر ادامه دادند' },
    { value: '۶٫۸ کیلو', label: 'میانگین کاهش چربی در ۱۲ هفته' },
    { value: '۸۷٪', label: 'دوباره تمدید کردند' },
  ],
};

export const testimonialCategories = [
  { id: 'weight-loss', label: 'کاهش وزن' },
  { id: 'muscle-gain', label: 'عضله‌سازی' },
  { id: 'postpartum', label: 'پس از زایمان' },
  { id: 'posture', label: 'اصلاحی' },
];

export const testimonials = [
  {
    name: 'مریم ر.',
    category: 'weight-loss',
    program: 'کاهش وزن · ۴ ماه',
    rating: 5,
    text: 'اولین بار بود که رژیم رو ول نکردم! برنامه غذایی با غذای خونه جور بود و هر هفته فاطمه جون پیگیر بود.',
    result: '−۹ کیلو',
  },
  {
    name: 'الهام م.',
    category: 'muscle-gain',
    program: 'عضله‌سازی · ۶ ماه',
    rating: 5,
    text: 'ددلیفتم از ۲۰ کیلو رسید به ۶۵. نمایش سه‌بعدی حرکات و بررسی فرم با دوربین واقعاً فرق ایجاد کرد.',
    result: '+۴ کیلو عضله',
  },
  {
    name: 'سمیرا ک.',
    category: 'postpartum',
    program: 'پس از زایمان · ۳ ماه',
    rating: 5,
    text: 'بعد از زایمان می‌ترسیدم ورزش کنم. همه‌چیز آرام و امن پیش رفت و درد کمرم کاملاً رفت.',
    result: 'بدون کمردرد',
  },
  {
    name: 'نگار ص.',
    category: 'weight-loss',
    program: 'تمرین در خانه · ۳ ماه',
    rating: 4,
    text: 'با دو تا دمبل توی خونه تمرین کردم. برنامه کوتاه بود ولی نتیجه‌ش عالی.',
    result: '−۶ سانت دور کمر',
  },
  {
    name: 'شیوا ک.',
    category: 'posture',
    program: 'ریست پاسچر · ۶ هفته',
    rating: 5,
    text: 'ارزیابی پاسچر نشون داد گردنم جلوئه. با تمرین‌های روزانه ۱۰ دقیقه‌ای دردم خیلی کم شد.',
    result: 'گردن صاف‌تر',
  },
  {
    name: 'زهرا ا.',
    category: 'muscle-gain',
    program: 'گلوت لب · ۸ هفته',
    rating: 5,
    text: 'بهترین دوره‌ای که شرکت کردم؛ دقیق، مرتب و پر از جزئیات. هیپ‌تراستم دو برابر شد.',
    result: '+۱۰۰٪ قدرت',
  },
];

// Before/after cards. `before` / `after` are the short labels; `photos.before` / `photos.after`
// are DEMO images (AI-generated sample people, not real clients). Before going live, replace
// them with real photos the client has consented to publish — same shape, just new src/alt —
// or remove `photos` to fall back to the plain gradient cards.
const t = (file, alt) => ({ src: `/images/${file}.webp`, alt });
export const transformations = [
  {
    name: 'مریم',
    weeks: 16,
    before: '۷۱ کیلو',
    after: '۶۲ کیلو',
    note: 'کاهش وزن',
    photos: {
      before: t('transform-maryam-before', 'مریم قبل از برنامه کاهش وزن'),
      after: t('transform-maryam-after', 'مریم بعد از ۱۶ هفته برنامه کاهش وزن'),
    },
  },
  {
    name: 'الهام',
    weeks: 24,
    before: '۲۲٪ چربی',
    after: '۱۸٪ چربی',
    note: 'عضله‌سازی',
    photos: {
      before: t('transform-elham-before', 'الهام قبل از برنامه عضله‌سازی'),
      after: t('transform-elham-after', 'الهام بعد از ۲۴ هفته تمرین قدرتی'),
    },
  },
  {
    name: 'سمیرا',
    weeks: 12,
    before: 'کمردرد',
    after: 'بدون درد',
    note: 'پس از زایمان',
    photos: {
      before: t('transform-samira-before', 'سمیرا چند ماه بعد از زایمان، قبل از برنامه'),
      after: t('transform-samira-after', 'سمیرا بعد از ۱۲ هفته برنامه پس از زایمان'),
    },
  },
];
