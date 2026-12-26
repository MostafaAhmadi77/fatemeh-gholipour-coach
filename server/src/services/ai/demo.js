// DEMO MODE (no AI_API_KEY): a realistic, deterministic Persian analysis + program built from the
// coach draft and the athlete goal. Nothing is sent anywhere. To change the canned output, edit here
// (keyword rules for injuries/posture/lifestyle: demoRules.js).
import { demoHealth, demoNutrition } from './demoNutrition.js';
import { applyDemoRules } from './demoRules.js';
import { parseDraftText } from './programText.js';

// Default training days per goal when the coach draft has nothing parseable.
const GOAL_TEMPLATES = {
  'weight-loss': [
    {
      day: 'شنبه',
      focus: 'کل بدن · قدرتی',
      exercises: [
        ['squat', 'اسکات', 3, '12'],
        ['shoulder-press', 'پرس سرشانه', 3, '12'],
        ['plank', 'پلانک', 3, '30 ثانیه'],
      ],
    },
    {
      day: 'دوشنبه',
      focus: 'پایین‌تنه + کاردیو',
      exercises: [
        ['lunge', 'لانج', 3, '10'],
        ['glute-bridge', 'پل باسن', 3, '15'],
        [null, 'پیاده‌روی تند روی تردمیل', 1, '20 دقیقه'],
      ],
    },
    {
      day: 'چهارشنبه',
      focus: 'کل بدن · مداری',
      exercises: [
        ['deadlift', 'ددلیفت رومانیایی', 3, '10'],
        ['bicep-curl', 'جلو بازو', 3, '12'],
        ['hip-thrust', 'هیپ تراست', 3, '12'],
      ],
    },
  ],
  'muscle-gain': [
    {
      day: 'شنبه',
      focus: 'پایین‌تنه · قدرت',
      exercises: [
        ['squat', 'اسکات', 4, '8'],
        ['deadlift', 'ددلیفت رومانیایی', 4, '8'],
        ['hip-thrust', 'هیپ تراست', 3, '10'],
      ],
    },
    {
      day: 'دوشنبه',
      focus: 'بالاتنه',
      exercises: [
        ['shoulder-press', 'پرس سرشانه', 4, '8-10'],
        [null, 'زیربغل سیم‌کش', 4, '10'],
        ['bicep-curl', 'جلو بازو', 3, '12'],
      ],
    },
    {
      day: 'چهارشنبه',
      focus: 'پایین‌تنه · حجم',
      exercises: [
        ['lunge', 'لانج', 3, '10'],
        ['glute-bridge', 'پل باسن', 3, '15'],
        ['plank', 'پلانک', 3, '40 ثانیه'],
      ],
    },
  ],
  postpartum: [
    {
      day: 'شنبه',
      focus: 'کف لگن و تنفس',
      exercises: [
        [null, 'تنفس دیافراگمی با فعال‌سازی کف لگن', 3, '8'],
        ['glute-bridge', 'پل باسن', 3, '12'],
        [null, 'دد باگ', 2, '8'],
      ],
    },
    {
      day: 'سه‌شنبه',
      focus: 'قدرت سبک',
      exercises: [
        ['squat', 'اسکات با وزن بدن', 3, '10'],
        [null, 'روئینگ با کش', 3, '12'],
        [null, 'پلانک کناری روی زانو', 2, '20 ثانیه'],
      ],
    },
  ],
};
GOAL_TEMPLATES['home-workout'] = GOAL_TEMPLATES['weight-loss'];
GOAL_TEMPLATES.toning = GOAL_TEMPLATES['muscle-gain'];

const POSTURE_POOL = [
  {
    issue: 'سر به جلو (Forward Head)',
    severity: 'خفیف',
    evidence: 'در نمای پهلو، لاله گوش کمی جلوتر از خط شانه است.',
    fix: { name: 'چین تاک (Chin Tuck) به دیوار', dose: '۲×۱۲', note: 'برای سر به جلو' },
  },
  {
    issue: 'شانه‌های گرد (Rounded Shoulders)',
    severity: 'متوسط',
    evidence: 'در نمای پهلو و جلو، شانه‌ها به سمت داخل و جلو چرخیده‌اند.',
    fix: { name: 'فیس پول با کش', dose: '۳×۱۵', note: 'برای شانه‌های گرد؛ تقویت پشت شانه' },
  },
  {
    issue: 'تیلت قدامی لگن (Anterior Pelvic Tilt)',
    severity: 'خفیف تا متوسط',
    evidence: 'در نمای پهلو، قوس کمر کمی بیشتر از حد معمول دیده می‌شود.',
    fix: {
      name: 'کشش فلکسور ران در حالت لانج زانو',
      dose: '۲×۳۰ ثانیه هر طرف',
      note: 'برای تیلت قدامی لگن',
    },
  },
  {
    issue: 'زانوی ضربدری (Knee Valgus) در ایستادن',
    severity: 'خفیف',
    evidence: 'در نمای جلو، زانوها کمی به سمت داخل متمایل‌اند.',
    fix: {
      name: 'کلم‌شل با کش مینی‌باند',
      dose: '۲×۱۵ هر طرف',
      note: 'برای کنترل زانو؛ تقویت سرینی میانی',
    },
  },
];

const ASYMMETRY_POOL = [
  'شانه راست کمی پایین‌تر از شانه چپ به نظر می‌رسد.',
  'وزن بدن در ایستادن کمی بیشتر روی پای چپ است.',
];

const fa = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);

/** Small stable hash so the same athlete + photos get the same canned output. */
const seedOf = (text) => [...text].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

function demoAnalysis(athleteId, photos) {
  const seed = seedOf(`${athleteId}:${photos.length}`);
  const posture = [
    POSTURE_POOL[seed % 4],
    POSTURE_POOL[(seed + 1) % 4],
    POSTURE_POOL[(seed + 2) % 4],
  ];
  const angles = photos.map((p) => p.angle);
  return {
    posture,
    analysis: {
      bodyType:
        'ترکیبی مزومورف–اندومورف (برآورد): پایه عضلانی خوب در پایین‌تنه، تمایل به ذخیره چربی در ناحیه شکم و ران.',
      posture: posture.map(({ issue, severity, evidence }) => ({ issue, severity, evidence })),
      asymmetries: photos.length >= 2 ? [ASYMMETRY_POOL[seed % 2]] : [],
      fatDistribution: 'تجمع نسبی چربی در ناحیه شکم و پهلوها؛ بالاتنه نسبتاً کم‌چرب‌تر.',
      muscleDevelopment:
        'ران و سرینی نسبتاً قوی؛ عضلات پشت شانه و میان‌تنه برای حفظ پاسچر به تقویت بیشتری نیاز دارند.',
      photoQuality: photos.length
        ? `${fa(photos.length)} عکس دریافت شد (${angles.map((a) => ({ front: 'جلو', back: 'پشت', left: 'چپ', right: 'راست' })[a] || 'اضافه').join('، ')}). برای دقت بیشتر: نور یکنواخت، فاصله ۲ تا ۳ متر و لباس ورزشی جذب.`
        : 'عکسی ارسال نشد؛ این بخش فقط بر اساس اطلاعات پروفایل است.',
      recommendations: [
        'تقویت عضلات پشت شانه و اکستنسورهای گردن قبل از افزایش حجم پرس‌ها.',
        'تمرین‌های ضد اکستنشن میان‌تنه (پلانک، دد باگ) برای کنترل لگن.',
        'تمرکز روی کنترل زانو در حرکات پایین‌تنه (زانو هم‌راستای انگشت دوم پا).',
      ],
      disclaimer:
        'حالت نمایشی: این تحلیل نمونه است و از روی عکس‌ها ساخته نشده. در حالت واقعی هم تحلیل فقط یک برآورد تصویری است و جایگزین معاینه پزشکی یا فیزیوتراپی نیست.',
    },
  };
}

function adjustForComment(days, comment) {
  const text = String(comment ?? '');
  const lighter = /سبک|کم|کمتر|خسته|سخت/.test(text);
  const heavier = /سنگین|بیشتر|زیاد کن|حجم/.test(text) && !lighter;
  if (!lighter && !heavier) return days;
  return days.map((day) => ({
    ...day,
    exercises: day.exercises.map((ex) => ({
      ...ex,
      sets: Math.max(2, Math.min(6, ex.sets + (lighter ? -1 : 1))),
    })),
  }));
}

/** Same output shape as the real AI (see prompts.js RESULT_SCHEMA). */
export function demoResult({
  athlete,
  programTypeTitle,
  input,
  photos,
  tests = [],
  body,
  revision,
}) {
  const { analysis, posture } = demoAnalysis(athlete.id, photos);
  const drafted = parseDraftText(input.draftText);
  const usedDraft = drafted.length > 0;
  const baseDays = usedDraft
    ? drafted.map((d) => ({ day: d.day, focus: '', exercises: d.exercises }))
    : (GOAL_TEMPLATES[athlete.programTypeId] ?? GOAL_TEMPLATES['weight-loss']).map((d) => ({
        day: d.day,
        focus: d.focus,
        exercises: d.exercises.map(([moveId, name, sets, reps]) => ({ moveId, name, sets, reps })),
      }));

  const ruled = applyDemoRules({ days: baseDays, input, body, programTypeTitle });
  const days = adjustForComment(ruled.days, revision?.comment).map((day, index) => ({
    ...day,
    focus: day.focus || `جلسه ${fa(index + 1)}`,
    exercises: day.exercises.map((ex, i) => ({
      ...ex,
      restSec: i === 0 ? 90 : 60,
      tempo: i === 0 ? '3-1-1-0' : '2-0-1-0',
      note: i === 0 ? 'حرکت اصلی روز؛ دو ست آخر با ۱–۲ تکرار ذخیره (RIR).' : ex.note || '',
    })),
  }));
  // Correctives: from the athlete info (rules) first, photo-based posture fixes only when photos exist.
  const correctives = [...ruled.correctives, ...(photos.length ? posture.map((p) => p.fix) : [])];
  const needs = ruled.needs.length
    ? ruled.needs
    : [
        {
          area: 'هدف',
          need: `هدف «${programTypeTitle}»`,
          why: 'اطلاعات بیشتری از شاگرد ثبت نشده.',
          priority: 'متوسط',
          action: 'برنامه عمومی متناسب با هدف.',
        },
      ];
  if (!usedDraft)
    needs.push({
      area: 'زمان و تجهیزات',
      need: 'پیش‌نویس قابل‌خواندن نبود',
      why: 'برنامه از قالب هدف شاگرد ساخته شد.',
      priority: 'پایین',
      action: '',
    });
  if (revision?.comment)
    needs.unshift({
      area: 'هدف',
      need: `نظر مربی: «${revision.comment}»`,
      why: 'درخواست بازنویسی مربی.',
      priority: 'بالا',
      action: 'در حالت نمایشی فقط تعداد ست‌ها تنظیم می‌شود.',
    });

  return {
    needs,
    analysis,
    program: {
      title: `${programTypeTitle || 'برنامه'} · ${athlete.name} · ۴ هفته`,
      summary: `برنامه ${fa(days.length)} جلسه در هفته با تمرکز بر هدف «${programTypeTitle}»${needs[0]?.priority === 'بالا' ? ` و ${needs[0].need}` : ''}. هر جلسه با گرم کردن شروع و با کشش تمام می‌شود.`,
      weeks: 4,
      split: `${fa(days.length)} جلسه در هفته · ${days.map((d) => d.day).join('، ')}`,
      warmup: [
        { name: 'دوچرخه یا پیاده‌روی سبک', dose: '۵ دقیقه', note: '' },
        { name: 'گربه–شتر و چرخش قفسه سینه', dose: '۱×۱۰', note: '' },
        { name: 'اسکات با وزن بدن + پل باسن', dose: '۱×۱۰', note: 'فعال‌سازی سرینی' },
      ],
      days,
      correctives,
      progression: [
        { week: '۱', text: 'آشنایی با حرکات؛ وزنه‌ای که ۳ تکرار ذخیره داشته باشی.' },
        { week: '۲', text: 'یک ست به حرکت اصلی هر روز اضافه شود.' },
        { week: '۳', text: 'وزنه حرکات اصلی ۲.۵ تا ۵ درصد بیشتر شود.' },
        { week: '۴', text: 'هفته سبک (دی‌لود): حجم ۳۰٪ کمتر، سپس ارزیابی و عکس جدید.' },
      ],
      cooldown: 'کشش همسترینگ، فلکسور ران و سینه؛ هر کدام ۳۰ ثانیه.',
    },
    nutrition: demoNutrition({ body, goalId: athlete.programTypeId }),
    health: demoHealth({ body, tests }),
    demoReasons: ruled.reasons, // explains the demo comparison (see assistant.service.js)
  };
}
