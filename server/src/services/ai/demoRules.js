// DEMO MODE (no AI key) "thinking": keyword rules over the athlete info (injuries, posture, lifestyle…)
// that build a needs assessment, swap risky exercises, add correctives and explain every change.
// To change what demo mode does for e.g. knee pain, edit RULES here.
import { profileText } from './athleteProfile.js';

const fa = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);

// swap: [pattern on the exercise name, replacement fields, reason]
const RULES = [
  {
    test: /زانو/,
    need: {
      area: 'آسیب و درد',
      need: 'محافظت از زانو',
      why: 'زانو درد ذکر شده؛ خم شدن عمیق زانو زیر بار و حرکات ضربه‌ای درد را بیشتر می‌کند.',
      priority: 'بالا',
      action: 'لانج و دویدن جایگزین شد، عمق اسکات محدود شد و سرینی میانی تقویت می‌شود.',
    },
    swaps: [
      [
        /لانج/,
        { name: 'استپ‌آپ روی سکوی کوتاه', reps: '10 هر پا' },
        'لانج عمیق فشار زیادی به مفصل کشکک–ران می‌آورد؛ استپ‌آپ کوتاه در دامنه بدون درد امن‌تر است.',
      ],
      [
        /دویدن|طناب|پرش/,
        { name: 'دوچرخه ثابت با شدت متوسط', sets: 1, reps: '20 دقیقه' },
        'ضربه دویدن/پرش برای زانوی دردناک مناسب نیست؛ دوچرخه همان کاردیو را بدون ضربه می‌دهد.',
      ],
      [
        /^اسکات$/,
        { name: 'باکس اسکات تا حد بدون درد', reps: '10' },
        'نشستن روی باکس عمق اسکات را به دامنه بدون درد زانو محدود می‌کند.',
      ],
      [
        /^ددلیفت$/,
        { name: 'ددلیفت رومانیایی با دمبل', reps: '10' },
        'نسخه رومانیایی با خم کمتر زانو، فشار را از زانو به زنجیره پشتی منتقل می‌کند.',
      ],
    ],
    correctives: [
      {
        name: 'کلم‌شل با مینی‌باند',
        dose: '۲×۱۵ هر طرف',
        note: 'تقویت سرینی میانی برای کنترل زانو',
      },
    ],
  },
  {
    test: /کمر/,
    need: {
      area: 'آسیب و درد',
      need: 'محافظت از کمر',
      why: 'کمر درد ذکر شده؛ خم شدن تکراری و بار سنگین روی ستون فقرات خطرناک است.',
      priority: 'بالا',
      action: 'ددلیفت سنگین و کرانچ با حرکات ثبات میان‌تنه جایگزین شد.',
    },
    swaps: [
      [
        /ددلیفت/,
        { name: 'هیپ هینج سبک با دمبل', reps: '10' },
        'با کمر درد، ددلیفت سنگین ریسک دارد؛ الگوی لولا با وزنه سبک و کنترل کامل.',
      ],
      [
        /کرانچ|دراز ?و ?نشست/,
        { name: 'برد داگ', reps: '10 هر طرف' },
        'کرانچ تکراری خم شدن ستون فقرات را زیاد می‌کند؛ برد داگ ثبات کمر را بالا می‌برد.',
      ],
    ],
    correctives: [{ name: 'دد باگ', dose: '۲×۸ هر طرف', note: 'ثبات میان‌تنه برای کمر' }],
  },
  {
    test: /شانه.{0,8}گرد|گردی شانه|قوز|کایفوز/,
    need: {
      area: 'پاسچر',
      need: 'اصلاح شانه‌های گرد',
      why: 'شانه‌های گرد یعنی سینه کوتاه و پشت شانه ضعیف؛ پرس زیاد بدون کشش این الگو را تشدید می‌کند.',
      priority: 'بالا',
      action: 'نسبت کشش به فشار بیشتر شد، فیس پول و وال انجل اضافه شد و پرس بالای سر ملایم‌تر شد.',
    },
    swaps: [
      [
        /پرس سرشانه/,
        { name: 'لندماین پرس نیم‌زانو', reps: '10' },
        'با شانه‌های گرد، پرس بالای سر کامل فشار جلوی شانه را زیاد می‌کند؛ لندماین زاویه امن‌تری دارد.',
      ],
    ],
    add: {
      after: /پرس سینه|پرس سرشانه/,
      exercise: { name: 'فیس پول با کش', sets: 3, reps: '15' },
      reason: 'تقویت پشت شانه برای تعادل با پرس‌ها و اصلاح شانه‌های گرد.',
    },
    correctives: [
      { name: 'وال انجل', dose: '۲×۱۰', note: 'برای شانه‌های گرد' },
      { name: 'کشش سینه در چارچوب در', dose: '۲×۳۰ ثانیه', note: 'باز کردن سینه' },
    ],
  },
  {
    test: /پشت.?میز|نشستن|کارمند|اداری/,
    need: {
      area: 'سبک زندگی',
      need: 'جبران نشستن طولانی',
      why: 'نشستن طولانی فلکسورهای ران و سینه را کوتاه و سرینی را غیرفعال می‌کند.',
      priority: 'متوسط',
      action: 'کرانچ با حرکت ضد اکستنشن جایگزین شد و کشش فلکسور ران و فعال‌سازی سرینی اضافه شد.',
    },
    swaps: [
      [
        /کرانچ/,
        { name: 'دد باگ', reps: '8 هر طرف' },
        'پشت‌میزنشین خم شدن تنه زیادی دارد؛ دد باگ میان‌تنه را بدون خم کردن ستون فقرات تقویت می‌کند.',
      ],
    ],
    correctives: [
      { name: 'کشش فلکسور ران در حالت زانو', dose: '۲×۳۰ ثانیه هر طرف', note: 'جبران نشستن' },
      { name: 'چین تاک به دیوار', dose: '۲×۱۲', note: 'سر به جلو در کار پشت میز' },
    ],
  },
];

/** Generic needs from goal, BMI, level and age (when the data exists). */
function baseNeeds({ programTypeTitle, body, profile, level }) {
  const needs = [];
  if (programTypeTitle)
    needs.push({
      area: 'هدف',
      need: `هدف «${programTypeTitle}»`,
      why: 'ساختار، حجم و کاردیوی برنامه باید به این هدف برسد.',
      priority: 'متوسط',
      action: 'ترکیب قدرتی چندمفصلی و کاردیوی کم‌ضربه.',
    });
  if (body?.bmi)
    needs.push({
      area: 'سن و BMI',
      need: `BMI ${fa(body.bmi.value)} (${body.bmi.label})`,
      why: 'BMI حجم کاردیو و کالری روزانه را تعیین می‌کند.',
      priority: 'پایین',
      action: 'کالری و کاردیو متناسب تنظیم شد.',
    });
  const lvl = profile.level || level;
  if (lvl)
    needs.push({
      area: 'سطح و سابقه',
      need: `سطح ${lvl}`,
      why: 'حجم و پیچیدگی حرکات باید با سطح جور باشد تا فرم درست بماند.',
      priority: lvl === 'مبتدی' ? 'بالا' : 'پایین',
      action:
        lvl === 'مبتدی' ? 'حداکثر ۳ ست در هر حرکت و تکرار متوسط.' : 'اضافه‌بار تدریجی ۴ هفته‌ای.',
    });
  if (profile.age >= 40)
    needs.push({
      area: 'سن و BMI',
      need: `سن ${fa(profile.age)} سال`,
      why: 'ریکاوری کندتر و اهمیت حفظ تراکم استخوان و عضله.',
      priority: 'متوسط',
      action: 'گرم کردن طولانی‌تر و تمرین مقاومتی منظم.',
    });
  return needs;
}

/**
 * Applies the rules to the days. Returns { days, needs, correctives, reasons }.
 * reasons: assistant exercise name → { reason, need, importance } (used to explain the demo comparison).
 */
export function applyDemoRules({ days, input, body, programTypeTitle }) {
  const profile = input.profile ?? {};
  const text = profileText(profile, input.notes);
  const active = RULES.filter((r) => r.test.test(text));
  const reasons = {};
  const beginner = (profile.level || input.level) === 'مبتدی';

  const out = days.map((day) => {
    const exercises = [];
    const extra = []; // added moves go to the end of the day
    for (const ex of day.exercises) {
      let next = { ...ex };
      for (const rule of active) {
        const swap = rule.swaps?.find(([pattern]) => pattern.test(ex.name.trim()));
        if (swap) {
          next = { ...next, moveId: null, ...swap[1] };
          reasons[next.name] = { reason: swap[2], need: rule.need.need, importance: 'high' };
          break;
        }
      }
      if (beginner && next.sets > 3) {
        next.sets = 3;
        reasons[next.name] ??= {
          reason: 'شاگرد مبتدی است؛ ۳ ست برای یادگیری فرم و ریکاوری کافی است.',
          need: 'سطح مبتدی',
          importance: 'medium',
        };
      }
      exercises.push(next);
      const add = active.find((r) => r.add?.after.test(ex.name));
      if (add && !extra.some((e) => e.name === add.add.exercise.name)) {
        extra.push({ ...add.add.exercise });
        reasons[add.add.exercise.name] = {
          reason: add.add.reason,
          need: add.need.need,
          importance: 'high',
        };
      }
    }
    return { ...day, exercises: [...exercises, ...extra] };
  });

  return {
    days: out,
    needs: [
      ...active.map((r) => r.need),
      ...baseNeeds({ programTypeTitle, body, profile, level: input.level }),
    ],
    correctives: active.flatMap((r) => r.correctives ?? []),
    reasons,
  };
}

const SECTION_REASONS = {
  'گرم کردن': ['آماده‌سازی مفاصل و کاهش خطر آسیب', 'medium'],
  'حرکات اصلاحی': ['مشکلات پاسچر/درد فقط با حرکات اختصاصی اصلاح می‌شوند', 'high'],
  'برنامه پیشرفت هفتگی': ['بدون اضافه‌بار تدریجی پیشرفت متوقف می‌شود', 'medium'],
  'سرد کردن و کشش': ['بازگشت به حالت عادی و حفظ دامنه حرکتی', 'low'],
};

/** Demo comparison input for buildComparison(): the name-based diffs, explained with the rule reasons. */
export function demoComparisonAi(diffs, reasons, needs) {
  const firstNeed = needs[0]?.need ?? '';
  return {
    differences: diffs.map((d) => {
      const name = Object.keys(reasons).find((n) => d.assistant.startsWith(n));
      if (name) return { ...d, ...reasons[name] };
      if (d.type === 'new-section') {
        const [reason, importance] = SECTION_REASONS[d.assistant.split(':')[0]] ?? [
          'تکمیل ساختار برنامه',
          'medium',
        ];
        return { ...d, reason, importance, need: firstNeed };
      }
      return { ...d, reason: 'تنظیم حجم و ترتیب بر پایه نیازسنجی', importance: 'low' };
    }),
    verdict: {
      summary: 'حالت نمایشی: پیش‌نویس ساختار روزانه خوبی دارد ولی همه ابعاد شاگرد را پوشش نمی‌دهد.',
      strengths: ['تقسیم منظم روزها و حرکات چندمفصلی پایه', 'ترکیب قدرتی و کاردیو'],
      gaps: needs
        .filter((n) => n.priority === 'بالا')
        .map((n) => `${n.need}: ${n.action}`)
        .slice(0, 3),
    },
  };
}
