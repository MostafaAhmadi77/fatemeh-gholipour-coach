// Default courses (دوره‌ها) + their categories. Plain data, no imports: the server seeds its
// database from this file too, and the coach can edit courses later from her dashboard.
// price = thousands of tomans (1900 -> ۱٫۹ میلیون).
export const courseCategories = [
  { id: 'fitness', label: 'تناسب اندام' },
  { id: 'nutrition', label: 'تغذیه' },
  { id: 'corrective', label: 'اصلاحی و تحرک‌پذیری' },
  { id: 'pro', label: 'ویژه مربی‌ها' },
];

export const courses = [
  {
    id: 'glute-lab',
    image: {
      src: '/images/course-glute-lab.webp',
      alt: 'بانوی ورزشکار در حال انجام هیپ‌تراست با هالتر در باشگاه',
    },
    category: 'fitness',
    title: 'گلوت لب',
    subtitle: 'فرم‌دهی اصولی باسن و پایین‌تنه در ۸ هفته',
    level: 'متوسط',
    format: 'آنلاین',
    durationWeeks: 8,
    lessons: 24,
    price: 1900,
    featured: true,
    description:
      'دوره‌ای کامل برای ساختن پایین‌تنه‌ای قوی و خوش‌فرم؛ با تکنیک درست، پیشرفت تدریجی وزنه و ویدیوی سه‌بعدی هر حرکت.',
    outcomes: [
      'اجرای بی‌نقص هیپ‌تراست، ددلیفت رومانیایی و اسکات',
      'برنامه پیشرفت ۸ هفته‌ای با جزئیات ست و تکرار',
      'شناخت عضلات درگیر و جلوگیری از آسیب زانو و کمر',
    ],
    syllabus: [
      {
        title: 'هفته ۱ تا ۲ · پایه و تکنیک',
        items: ['فعال‌سازی گلوت', 'الگوی لولای لگن', 'اسکات با وزن بدن'],
      },
      {
        title: 'هفته ۳ تا ۵ · حجم و قدرت',
        items: ['هیپ‌تراست با هالتر', 'لانج معکوس', 'تمپو و مکث'],
      },
      { title: 'هفته ۶ تا ۸ · فرم نهایی', items: ['سوپرست‌ها', 'تست قدرت', 'برنامه نگهداری'] },
    ],
  },
  {
    id: 'fat-loss-30',
    image: {
      src: '/images/course-fat-loss-30.webp',
      alt: 'تمرین اینتروال پرانرژی با طناب نبرد برای چربی‌سوزی',
    },
    category: 'fitness',
    title: 'چالش ۳۰ روزه چربی‌سوزی',
    subtitle: 'تمرین‌های کوتاه و پرانرژی برای روزهای شلوغ',
    level: 'مبتدی',
    format: 'آنلاین',
    durationWeeks: 4,
    lessons: 30,
    price: 690,
    featured: true,
    description:
      'هر روز یک جلسه ۲۵ دقیقه‌ای، بدون نیاز به باشگاه. همراه با چک‌لیست تغذیه و گروه پشتیبانی.',
    outcomes: [
      'عادت تمرین روزانه',
      'کاهش دور کمر و افزایش انرژی',
      'آشنایی با اصول کالری و پروتئین',
    ],
    syllabus: [
      { title: 'هفته اول', items: ['آشنایی با بدن', 'تمرین‌های پایه'] },
      { title: 'هفته دوم و سوم', items: ['اینتروال', 'سیرکویت کل بدن'] },
      { title: 'هفته چهارم', items: ['چالش نهایی', 'برنامه ادامه مسیر'] },
    ],
  },
  {
    id: 'smart-nutrition',
    image: {
      src: '/images/course-smart-nutrition.webp',
      alt: 'بشقاب سالم ایرانی با جوجه‌کباب، سبزی‌پلو و سالاد شیرازی',
    },
    category: 'nutrition',
    title: 'تغذیه هوشمند بانوان',
    subtitle: 'غذا خوردن بدون رژیم سخت؛ با غذاهای ایرانی',
    level: 'همه سطوح',
    format: 'آنلاین',
    durationWeeks: 6,
    lessons: 18,
    price: 1200,
    featured: false,
    description:
      'یاد می‌گیری بشقابت را خودت بچینی؛ درشت‌مغذی‌ها، هورمون‌ها و چرخه قاعدگی، و برنامه‌ریزی غذای هفته.',
    outcomes: [
      'محاسبه کالری و پروتئین روزانه',
      'بشقاب متعادل با غذاهای ایرانی',
      'مدیریت ولع شیرینی',
    ],
    syllabus: [
      { title: 'اصول', items: ['انرژی و متابولیسم', 'پروتئین، کربوهیدرات، چربی'] },
      { title: 'زندگی واقعی', items: ['مهمانی و رستوران', 'غذای آماده هفته'] },
    ],
  },
  {
    id: 'posture-reset',
    image: {
      src: '/images/course-posture-reset.webp',
      alt: 'تمرین اصلاحی پاسچر کنار دیوار برای باز کردن قفسه سینه',
    },
    category: 'corrective',
    title: 'ریست پاسچر',
    subtitle: 'اصلاح قوز، گردن به جلو و درد کمر پشت‌میزنشینی',
    level: 'مبتدی',
    format: 'حضوری و آنلاین',
    durationWeeks: 6,
    lessons: 12,
    price: 1500,
    featured: true,
    description:
      'با ارزیابی پاسچر شروع می‌کنیم و برنامه اصلاحی شخصی می‌گیری؛ کششی، تقویتی و عادت‌های روزمره.',
    outcomes: ['کاهش درد گردن و کمر', 'بهبود ایستادن و نشستن', 'حرکات اصلاحی ۱۰ دقیقه‌ای روزانه'],
    syllabus: [
      { title: 'ارزیابی', items: ['عکس پاسچر', 'تست‌های تحرک‌پذیری'] },
      { title: 'اصلاح', items: ['باز کردن قفسه سینه', 'تقویت کمربند شانه', 'ثبات مرکزی'] },
    ],
  },
  {
    id: 'mobility-flow',
    image: {
      src: '/images/course-mobility-flow.webp',
      alt: 'حرکت کششی لانج و چرخش تنه روی مت برای تحرک‌پذیری',
    },
    category: 'corrective',
    title: 'موبیلیتی فلو',
    subtitle: 'انعطاف و تحرک‌پذیری مفاصل برای تمرین بهتر',
    level: 'همه سطوح',
    format: 'آنلاین',
    durationWeeks: 4,
    lessons: 16,
    price: 590,
    featured: false,
    description: 'جلسه‌های ۱۵ دقیقه‌ای برای لگن، ستون فقرات و شانه؛ مناسب قبل یا بعد از تمرین.',
    outcomes: ['دامنه حرکتی بیشتر در اسکات', 'کاهش خشکی صبحگاهی', 'روتین گرم کردن شخصی'],
    syllabus: [{ title: 'چهار هفته', items: ['لگن', 'ستون فقرات', 'شانه', 'جمع‌بندی'] }],
  },
  {
    id: 'women-coach',
    image: {
      src: '/images/course-women-coach.webp',
      alt: 'فاطمه قلی‌پور در حال آموزش مربی‌های بانو در باشگاه',
    },
    category: 'pro',
    title: 'مربیگری بانوان',
    subtitle: 'برای مربی‌هایی که می‌خواهند حرفه‌ای‌تر کار کنند',
    level: 'پیشرفته',
    format: 'حضوری',
    durationWeeks: 10,
    lessons: 20,
    price: 4800,
    featured: false,
    description:
      'از ارزیابی اولیه تا برنامه‌نویسی دوره‌ای و پیگیری آنلاین؛ به‌همراه نکات کار با بانوان در دوران بارداری و پس از زایمان.',
    outcomes: ['برنامه‌نویسی دوره‌ای', 'ارزیابی و غربالگری حرکتی', 'ساخت برند شخصی مربی'],
    syllabus: [
      { title: 'علم تمرین', items: ['اصول اضافه‌بار', 'دوره‌بندی'] },
      { title: 'کار با شاگرد', items: ['ارزیابی', 'ارتباط و پیگیری', 'شرایط خاص'] },
    ],
  },
];
