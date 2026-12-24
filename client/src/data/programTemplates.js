// Ready-made program templates in the coach's program editor ("شروع سریع با قالب آماده").
const exercise = (moveId, sets, reps, restSec) => ({ moveId, sets, reps: String(reps), restSec });

export const programTemplates = [
  {
    id: 't-lose',
    name: 'کاهش وزن مبتدی',
    level: 'مبتدی · ۳ جلسه در هفته',
    program: {
      title: 'کاهش وزن مبتدی · ۴ هفته اول',
      note: 'قبل از هر جلسه ۱۰ دقیقه گرم کردن و بعدش ۲۰ دقیقه پیاده‌روی تند. آب زیاد بخور 💧',
      days: [
        {
          day: 'شنبه',
          exercises: [
            exercise('squat', 3, 15, 45),
            exercise('glute-bridge', 3, 15, 45),
            exercise('plank', 3, '30 ثانیه', 30),
          ],
        },
        {
          day: 'دوشنبه',
          exercises: [
            exercise('lunge', 3, 10, 45),
            exercise('shoulder-press', 3, 12, 45),
            exercise('bicep-curl', 3, 12, 45),
          ],
        },
        {
          day: 'چهارشنبه',
          exercises: [
            exercise('deadlift', 3, 12, 60),
            exercise('hip-thrust', 3, 15, 45),
            exercise('plank', 3, '40 ثانیه', 30),
          ],
        },
      ],
    },
  },
  {
    id: 't-tone',
    name: 'فرم‌دهی',
    level: 'متوسط · ۴ جلسه در هفته',
    program: {
      title: 'فرم‌دهی بدن · پایین‌تنه و بالاتنه',
      note: 'تمپو آرام (۲ ثانیه پایین، ۱ ثانیه بالا). هر هفته اگر راحت بود وزنه را کمی بیشتر کن.',
      days: [
        {
          day: 'شنبه',
          exercises: [
            exercise('hip-thrust', 4, 12, 60),
            exercise('squat', 4, 12, 60),
            exercise('glute-bridge', 3, 20, 45),
          ],
        },
        {
          day: 'یکشنبه',
          exercises: [
            exercise('shoulder-press', 4, 12, 60),
            exercise('bicep-curl', 3, 15, 45),
            exercise('plank', 3, '45 ثانیه', 30),
          ],
        },
        {
          day: 'سه‌شنبه',
          exercises: [
            exercise('lunge', 4, 12, 60),
            exercise('deadlift', 4, 10, 75),
            exercise('glute-bridge', 3, 15, 45),
          ],
        },
        {
          day: 'چهارشنبه',
          exercises: [
            exercise('shoulder-press', 3, 12, 60),
            exercise('bicep-curl', 3, 12, 45),
            exercise('plank', 3, '50 ثانیه', 30),
          ],
        },
      ],
    },
  },
  {
    id: 't-str',
    name: 'قدرت',
    level: 'پیشرفته · ۳ جلسه در هفته',
    program: {
      title: 'برنامه قدرت · ۵×۵',
      note: 'وزنه سنگین با فرم کامل. استراحت کامل بین ست‌ها. اگر همه تکرارها کامل شد، جلسه بعد ۲٫۵ کیلو اضافه کن.',
      days: [
        {
          day: 'شنبه',
          exercises: [
            exercise('squat', 5, 5, 150),
            exercise('shoulder-press', 5, 5, 120),
            exercise('plank', 3, '60 ثانیه', 60),
          ],
        },
        {
          day: 'دوشنبه',
          exercises: [
            exercise('deadlift', 5, 5, 150),
            exercise('lunge', 3, 8, 90),
            exercise('bicep-curl', 3, 8, 75),
          ],
        },
        {
          day: 'چهارشنبه',
          exercises: [
            exercise('squat', 5, 5, 150),
            exercise('hip-thrust', 4, 8, 120),
            exercise('shoulder-press', 3, 6, 120),
          ],
        },
      ],
    },
  },
];

export const emptyProgram = () => ({
  title: '',
  note: '',
  days: [{ day: 'شنبه', exercises: [{ moveId: 'squat', sets: 3, reps: '12', restSec: 60 }] }],
});

export const newExercise = () => ({ moveId: 'squat', sets: 3, reps: '12', restSec: 60 });
