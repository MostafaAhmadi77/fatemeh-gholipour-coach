// Prompt for the dedicated (cheap, text-only) comparison call: coach draft vs the assistant's program →
// structured differences with reasons + a short verdict on the coach draft. To change its wording, edit here.
const SCHEMA = `{
  "verdict": {
    "summary": "جمع‌بندی ۱-۲ جمله‌ای درباره پیش‌نویس مربی",
    "strengths": ["نقطه قوت پیش‌نویس مربی"],
    "gaps": ["مهم‌ترین کمبود یا خطر پیش‌نویس مربی برای این شاگرد"]
  },
  "differences": [{
    "day": "شنبه|یکشنبه|دوشنبه|سه‌شنبه|چهارشنبه|پنجشنبه|جمعه|کل برنامه",
    "type": "added|removed|replaced|sets-reps|order|rest-tempo|new-section",
    "coach": "نسخه مربی (نام حرکت و ست×تکرار) یا خالی",
    "assistant": "نسخه دستیار یا خالی",
    "reason": "چرا؛ مستقیم به یک نیاز مشخص این شاگرد گره بخورد",
    "need": "نام کوتاه همان نیاز (از فهرست نیازها)",
    "importance": "high|medium|low"
  }]
}`;

const SYSTEM = `تو بازبین ارشد برنامه‌های تمرینی هستی. دو برنامه برای یک شاگرد داری: پیش‌نویس مربی و برنامه دستیار.
کار تو فقط مقایسه دقیق و توضیح تفاوت‌هاست؛ برنامه جدید ننویس.

قوانین:
- فقط یک شیء JSON معتبر با ساختار داده‌شده برگردان. همه متن‌ها فارسی کوتاه و روشن.
- هر تفاوت واقعی را جدا بنویس: هر حرکت حذف‌شده، اضافه‌شده یا جایگزین‌شده؛ تغییر ست/تکرار؛ تغییر ترتیب؛
  تغییر استراحت/تمپو (فقط وقتی معنادار است)؛ و برای هر بخشی که در پیش‌نویس مربی نیست ولی دستیار دارد
  (گرم کردن، حرکات اصلاحی، پیشرفت هفتگی، سرد کردن، تغذیه) یک مورد "new-section" با day = "کل برنامه".
- جایگزینی = "replaced" (هر دو نسخه را بنویس). وقتی یک روز کامل اضافه/حذف شده، حرکاتش را جدا بنویس.
- "reason" باید به یک نیاز مشخص از «نیازسنجی شاگرد» گره بخورد (مثلاً «زانو درد: لانج عمیق فشار
  زیادی به زانو می‌آورد»)، نه دلیل کلی. تشخیص پزشکی نده.
- دلیل باید برای همان تغییر مشخص درست باشد (مثلاً برای یک حرکت بالاتنه ادعای «فشار کمتر به زانو» نکن).
  اگر تغییری به ضرر شاگرد است (مثلاً حذف حرکت کششی با شانه‌های گرد)، صادقانه بگو و importance را high بگذار.
- importance: high = مربوط به ایمنی/درد یا هدف اصلی؛ medium = کیفیت برنامه؛ low = جزئی.
- فهرست «تفاوت‌های خودکار» با تطبیق نام ساخته شده و ممکن است ناقص یا اشتباه باشد؛ همه را بررسی کن،
  اشتباه‌ها را اصلاح کن و چیزی را جا نینداز. اگر دو برنامه واقعاً یکسان‌اند differences خالی باشد.
- در verdict منصف باش: نقاط قوت واقعی پیش‌نویس مربی را هم بگو.

ساختار خروجی:
${SCHEMA}`;

const compactProgram = (program) =>
  JSON.stringify({
    warmup: program.warmup.map((w) => `${w.name} ${w.dose}`),
    days: program.days.map((d) => ({
      day: d.day,
      focus: d.focus,
      exercises: d.exercises.map(
        (e) =>
          `${e.name} ${e.sets}×${e.reps} استراحت ${e.restSec}ث${e.tempo ? ` تمپو ${e.tempo}` : ''}`,
      ),
    })),
    correctives: program.correctives.map((c) => `${c.name} ${c.dose}`),
    progression: program.progression.map((p) => `هفته ${p.week}: ${p.text}`),
    cooldown: program.cooldown,
  });

const needsText = (needs) =>
  needs.length
    ? needs.map((n) => `- [${n.priority}] ${n.need}: ${n.why}`).join('\n')
    : '(نیازسنجی ثبت نشده)';

const hintText = (diffs) =>
  diffs.length
    ? diffs
        .map(
          (d) => `- ${d.day} | ${d.type} | مربی: ${d.coach || '—'} | دستیار: ${d.assistant || '—'}`,
        )
        .join('\n')
    : '(تفاوتی با تطبیق نام پیدا نشد)';

/** ctx: { draftText, program, needs, hasNutrition, autoDiffs } */
export function buildCompareMessages({ draftText, program, needs, hasNutrition, autoDiffs }) {
  const text = `## نیازسنجی شاگرد
${needsText(needs)}

## پیش‌نویس مربی (متن آزاد)
${draftText.trim()}

## برنامه دستیار (JSON)
${compactProgram(program)}
${hasNutrition ? '\nدستیار یک برنامه تغذیه هم نوشته که در پیش‌نویس مربی نیست.\n' : ''}
## تفاوت‌های خودکار (راهنما)
${hintText(autoDiffs)}

فقط JSON برگردان.`;
  return [
    { role: 'system', content: SYSTEM },
    { role: 'user', content: text },
  ];
}
