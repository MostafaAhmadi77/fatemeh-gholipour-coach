// All prompt texts for the AI coach assistant. To change how the assistant thinks or writes, edit here.
import { visionContent } from './client.js';

const RESULT_SCHEMA = `{
  "analysis": {
    "bodyType": "برآورد تیپ بدنی (اکتومورف/مزومورف/اندومورف یا ترکیبی) با توضیح کوتاه",
    "posture": [{ "issue": "مثلاً سر به جلو", "severity": "خفیف|متوسط|شدید", "evidence": "در کدام عکس و چه نشانه‌ای" }],
    "asymmetries": ["عدم تقارن‌های دیده‌شده"],
    "fatDistribution": "توزیع ظاهری چربی",
    "muscleDevelopment": "رشد عضلانی قابل مشاهده، نقاط قوت و ضعف",
    "photoQuality": "کیفیت عکس‌ها و محدودیت تحلیل (نور، زاویه، لباس)",
    "recommendations": ["نکته‌های کلیدی برای طراحی برنامه"],
    "disclaimer": "یادآوری که این برآورد تصویری است و تشخیص پزشکی نیست"
  },
  "program": {
    "title": "عنوان برنامه",
    "summary": "خلاصه هدف و رویکرد برنامه برای شاگرد (۲-۳ جمله)",
    "weeks": 4,
    "split": "تقسیم‌بندی هفتگی، مثلاً ۳ روز بالاتنه/پایین‌تنه",
    "warmup": [{ "name": "حرکت گرم کردن", "dose": "مدت یا ست×تکرار", "note": "" }],
    "days": [{
      "day": "شنبه|یکشنبه|دوشنبه|سه‌شنبه|چهارشنبه|پنجشنبه|جمعه",
      "focus": "تمرکز روز",
      "exercises": [{ "moveId": "شناسه از کتابخانه یا null", "name": "نام فارسی حرکت", "sets": 3, "reps": "10-12", "restSec": 60, "tempo": "3-1-1-0", "note": "نکته اجرا" }]
    }],
    "correctives": [{ "name": "حرکت اصلاحی", "dose": "۲×۱۵", "note": "برای کدام مشکل تحلیل" }],
    "progression": [{ "week": "۱-۲", "text": "چه چیزی و چطور اضافه شود" }],
    "cooldown": "سرد کردن و کشش"
  },
  "nutrition": {
    "summary": "رویکرد تغذیه در ۱-۲ جمله",
    "calories": 1700,
    "protein": 110, "carbs": 180, "fat": 55,
    "meals": [{ "name": "صبحانه", "time": "08:00", "items": ["اقلام و مقدار تقریبی"] }],
    "hydration": "توصیه آب روزانه",
    "tips": ["نکته‌های تغذیه‌ای (از جمله تنظیم‌ها بر اساس آزمایش‌ها)"]
  },
  "health": {
    "labFindings": [{ "marker": "مثلاً فریتین", "value": "عدد و واحد از برگه", "status": "پایین|نرمال|بالا|نامشخص", "note": "تأثیر احتمالی بر تمرین/تغذیه" }],
    "considerations": ["ملاحظات پزشکی/ایمنی برای تمرین و تغذیه"],
    "doctorNote": "اگر مقداری غیرعادی است: توصیه مشورت با پزشک؛ وگرنه خالی"
  },
  "changes": [{ "change": "تغییری که نسبت به پیش‌نویس مربی دادی", "reason": "دلیل علمی/تحلیلی" }]
}`;

const SYSTEM_PROMPT = `تو دستیار حرفه‌ای یک مربی بدنسازی و حرکات اصلاحی بانوان هستی (فاطمه قلی‌پور).
کار تو: (۱) تحلیل وضعیت بدنی و پاسچر شاگرد از روی عکس‌ها، (۲) نوشتن یک برنامه تمرینی اصولی و حرفه‌ای
بر پایه پیش‌نویس مربی، داده‌های شاگرد و تحلیل عکس‌ها.

قوانین:
- همه متن‌ها فارسی روان باشد. فقط و فقط یک شیء JSON معتبر با ساختار داده‌شده برگردان، بدون هیچ متن اضافه.
- تحلیل عکس فقط برآورد ظاهری است؛ تشخیص پزشکی نده، با احتیاط بنویس، و اگر عکس واضح نیست بگو.
  به ظاهر افراد قضاوت نکن؛ لحن محترمانه و حرفه‌ای باشد.
- پیش‌نویس مربی پایه کار است: ساختار و انتخاب‌های اصلی مربی را نگه دار مگر دلیل روشنی برای تغییر باشد،
  و هر تغییر را در "changes" با دلیل توضیح بده.
- اصول: گرم کردن اختصاصی، ترتیب حرکات (چندمفصلی قبل از تک‌مفصلی)، حجم و شدت متناسب با سطح،
  استراحت و تمپو مشخص، حرکات اصلاحی متناسب با مشکلات تحلیل، و اضافه‌بار تدریجی هفته‌به‌هفته.
- اگر محدودیت یا آسیبی ذکر شده، حرکات پرخطر را حذف یا جایگزین کن.
- برای هر حرکتی که در کتابخانه حرکات هست، moveId همان شناسه را بگذار؛ وگرنه null.
- "day" فقط یکی از نام روزهای هفته باشد. sets و restSec عدد باشند.
- قد، وزن و BMI را در طراحی حجم تمرین، کاردیو و کالری روزانه در نظر بگیر (کالری و ماکروها عدد باشند؛
  پروتئین/کربوهیدرات/چربی به گرم). وعده‌ها ساده، ایرانی و در دسترس باشند.
- اگر برگه آزمایش (عکس یا متن) پیوست شده: مقادیر مهم را در "health.labFindings" بخوان و فقط آنچه روی
  برگه هست بنویس (چیزی حدس نزن). به‌ویژه آهن/فریتین، هموگلوبین، ویتامین D، B12، تیروئید (TSH)، قند و چربی خون.
  مقدار پایین یا بالا را علامت بزن و تغذیه و شدت تمرین را محتاطانه تنظیم کن (مثلاً منابع آهن و ویتامین C
  برای آهن پایین، آفتاب و منابع ویتامین D). هرگز تشخیص بیماری نده و دارو یا مکمل با دوز تجویز نکن.
  اگر مقداری غیرعادی است، در "health.doctorNote" بنویس که قبل از شروع یا افزایش شدت با پزشک مشورت کند.
- اگر آزمایشی پیوست نشده، labFindings خالی و doctorNote خالی باشد مگر BMI یا توضیحات مربی آن را لازم کند.

ساختار خروجی:
${RESULT_SCHEMA}`;

const ANGLE_LABELS = {
  front: 'جلو',
  back: 'پشت',
  left: 'پهلوی چپ',
  right: 'پهلوی راست',
  extra: 'اضافه',
};

function athleteBlock({ athlete, programTypeTitle, input, body }) {
  return [
    `نام: ${athlete.name}`,
    `نوع برنامه/هدف: ${programTypeTitle || athlete.programTypeId}`,
    input.level && `سطح: ${input.level}`,
    body.heightCm && `قد: ${body.heightCm} سانتی‌متر`,
    athlete.startWeight && `وزن شروع: ${athlete.startWeight} کیلو`,
    body.weightKg && `وزن فعلی: ${body.weightKg} کیلو`,
    body.bmi && `BMI: ${body.bmi.value} (${body.bmi.label})`,
    input.notes && `توضیحات مربی (آسیب، محدودیت، تجهیزات، روزهای تمرین): ${input.notes}`,
  ]
    .filter(Boolean)
    .join('\n');
}

/** Lab tests: PDF text inline; images are attached after the body photos. */
function testsBlock(tests, firstImageNumber) {
  if (!tests.length) return 'آزمایشی پیوست نشده.';
  let imageNumber = firstImageNumber;
  return tests
    .map((t) => {
      const head = `- «${t.title}» (تاریخ ${t.date})`;
      if (t.kind === 'image') return `${head}: عکس برگه آزمایش = تصویر ${imageNumber++}`;
      return t.text
        ? `${head}، متن استخراج‌شده از PDF:\n${t.text.slice(0, 3500)}`
        : `${head}: PDF بدون متن قابل خواندن (اسکن)؛ مقداری از آن ننویس.`;
    })
    .join('\n');
}

const examplesBlock = (examples) =>
  examples.length
    ? examples
        .map(
          (ex, i) =>
            `نمونه ${i + 1} (هدف: ${ex.goal}، سطح: ${ex.level || 'نامشخص'}، امتیاز مربی: ${ex.rating ?? '—'}):\n${ex.programText}`,
        )
        .join('\n\n')
    : 'هنوز نمونه تأییدشده‌ای نیست.';

/**
 * Messages for one generation.
 * ctx: { athlete, programTypeTitle, input, photos, styleGuide, examples, moves, revision }
 * revision (optional): { comment, previousProgramText }
 */
export function buildGenerateMessages(ctx) {
  const { input, photos, tests = [], styleGuide, examples, moves, revision } = ctx;
  const library = moves.map((m) => `${m.id}: ${m.name}`).join(' | ');
  const angles = photos
    .map((p, i) => `عکس ${i + 1}: ${ANGLE_LABELS[p.angle] || p.angle}`)
    .join('، ');

  const text = `## اطلاعات شاگرد
${athleteBlock(ctx)}

## سبک و ترجیحات این مربی (از بازخوردهای قبلی آموخته شده — رعایت کن)
${styleGuide?.trim() || 'هنوز چیزی ثبت نشده.'}

## نمونه برنامه‌های تأییدشده قبلی همین مربی (الگو بگیر، کپی نکن)
${examplesBlock(examples)}

## کتابخانه حرکات (شناسه: نام)
${library}

## پیش‌نویس برنامه مربی
${input.draftText?.trim() || '(مربی پیش‌نویسی ننوشته؛ از صفر طراحی کن)'}
${
  revision
    ? `\n## درخواست بازنویسی\nنسخه قبلی تو:\n${revision.previousProgramText}\n\nنظر مربی که باید اعمال شود:\n${revision.comment}\n`
    : ''
}
## آزمایش‌های پزشکی شاگرد (مربی برای این برنامه انتخاب کرده)
${testsBlock(tests, photos.length + 1)}

## عکس‌ها
${photos.length ? `عکس‌های بدن (تصاویر ۱ تا ${photos.length}) به ترتیب: ${angles}.` : 'عکسی پیوست نشده. هیچ برآورد بدنی حدسی نزن: bodyType، fatDistribution و muscleDevelopment را «بدون عکس قابل تحلیل نیست» بنویس، posture و asymmetries را خالی بگذار و برنامه را فقط بر پایه پیش‌نویس مربی و داده‌های شاگرد بنویس.'}

فقط JSON برگردان.`;

  return [
    { role: 'system', content: SYSTEM_PROMPT },
    {
      role: 'user',
      content: visionContent(text, [
        ...photos.map((p) => p.dataUrl),
        ...tests.filter((t) => t.kind === 'image').map((t) => t.dataUrl),
      ]),
    },
  ];
}

/** Messages that rewrite the coach style guide after new feedback. Reply = plain text. */
export function buildStyleGuideMessages({ currentGuide, feedback }) {
  return [
    {
      role: 'system',
      content: `تو خلاصه‌نویس ترجیحات یک مربی بدنسازی هستی. از روی راهنمای سبک فعلی و بازخورد جدید،
راهنمای سبک به‌روز را بنویس: حداکثر ۱۲ بند کوتاه فارسی که هر کدام با «- » شروع می‌شود.
فقط ترجیحات پایدار و قابل تعمیم (انتخاب حرکات، حجم، تکرار، استراحت، لحن، ساختار، حرکات اصلاحی) را نگه دار.
بندهای متناقض را با بازخورد جدیدتر جایگزین کن. چیزی از خودت اختراع نکن. فقط متن راهنما را برگردان.`,
    },
    {
      role: 'user',
      content: `راهنمای سبک فعلی:\n${currentGuide?.trim() || '(خالی)'}\n\nبازخورد جدید:\n${feedback}`,
    },
  ];
}
