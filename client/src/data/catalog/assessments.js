// Assessment types (آنالیز و معاینات) shown on /assessments and offered on the booking page.
// Plain data (the server reads it to validate bookings). price = thousands of tomans.
export const assessments = [
  {
    id: 'body-composition',
    image: {
      src: '/images/assessment-body-composition.webp',
      alt: 'دستگاه آنالیز ترکیب بدن (بادی‌آنالیز)',
    },
    title: 'آنالیز ترکیب بدن',
    icon: 'scale',
    durationMin: 30,
    price: 350,
    summary: 'درصد چربی، توده عضلانی، آب بدن و متابولیسم پایه با دستگاه بادی‌آنالیز.',
    includes: [
      'درصد چربی و عضله',
      'چربی احشایی',
      'متابولیسم پایه (BMR)',
      'گزارش مکتوب و مقایسه دوره‌ای',
    ],
  },
  {
    id: 'posture',
    image: {
      src: '/images/assessment-posture.webp',
      alt: 'ارزیابی پاسچر از نیم‌رخ جلوی صفحه شطرنجی',
    },
    title: 'ارزیابی پاسچر',
    icon: 'eye',
    durationMin: 45,
    price: 450,
    summary: 'بررسی وضعیت ستون فقرات، شانه‌ها، لگن و زانوها از روبه‌رو و نیم‌رخ.',
    includes: [
      'عکس‌برداری پاسچر',
      'تشخیص قوز، گودی کمر و گردن به جلو',
      'تمرین‌های اصلاحی پیشنهادی',
    ],
  },
  {
    id: 'movement-screen',
    image: {
      src: '/images/assessment-movement-screen.webp',
      alt: 'غربالگری حرکتی با اسکات بالای سر و چوب',
    },
    title: 'غربالگری حرکتی',
    icon: 'bolt',
    durationMin: 45,
    price: 500,
    summary: 'هفت تست حرکتی استاندارد برای پیدا کردن محدودیت‌ها و عدم تقارن‌ها پیش از شروع تمرین.',
    includes: ['اسکات، لانج و تست شانه', 'امتیاز هر الگوی حرکتی', 'ریسک آسیب و اولویت‌های تمرین'],
  },
  {
    id: 'fitness-test',
    image: {
      src: '/images/assessment-fitness-test.webp',
      alt: 'تست آمادگی جسمانی با حرکت پلانک و کرنومتر',
    },
    title: 'تست آمادگی جسمانی',
    icon: 'chart',
    durationMin: 60,
    price: 550,
    summary: 'استقامت قلبی، قدرت، انعطاف و تعادل؛ نقطه شروع دقیق برای برنامه تمرینی.',
    includes: ['تست پله و ضربان', 'قدرت بالا و پایین‌تنه', 'انعطاف‌پذیری و تعادل'],
  },
  {
    id: 'nutrition-assessment',
    image: {
      src: '/images/assessment-nutrition.webp',
      alt: 'ارزیابی تغذیه‌ای با متر، دفترچه غذایی و میوه',
    },
    title: 'ارزیابی تغذیه‌ای',
    icon: 'clip',
    durationMin: 40,
    price: 400,
    summary: 'بررسی عادت‌های غذایی، سبک زندگی و آزمایش‌ها برای نوشتن برنامه غذایی دقیق.',
    includes: ['یادآمد غذایی ۳ روزه', 'نیاز کالری و پروتئین', 'نکات آزمایش خون (در صورت وجود)'],
  },
];
