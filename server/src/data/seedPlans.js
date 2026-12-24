// Demo workout programs and nutrition plans for the seeded athletes (see seedData.js).
const DAY_MS = 86_400_000;
const iso = (time) => new Date(time).toISOString();
const ex = (moveId, sets, reps, restSec) => ({ moveId, sets, reps: String(reps), restSec });

export function seedPrograms(now) {
  return {
    a1: {
      id: 'p1',
      title: 'کاهش وزن · ماه اول',
      note: 'قبل از هر جلسه ۱۰ دقیقه گرم کردن. آب زیاد بخور 💧',
      sentAt: iso(now - 2 * DAY_MS),
      days: [
        {
          day: 'شنبه',
          exercises: [
            ex('squat', 4, 12, 60),
            ex('lunge', 3, 10, 60),
            ex('plank', 3, '40 ثانیه', 45),
          ],
        },
        {
          day: 'دوشنبه',
          exercises: [
            ex('shoulder-press', 3, 12, 60),
            ex('bicep-curl', 3, 12, 45),
            ex('glute-bridge', 3, 15, 45),
          ],
        },
        {
          day: 'چهارشنبه',
          exercises: [
            ex('deadlift', 4, 10, 90),
            ex('hip-thrust', 4, 12, 75),
            ex('plank', 3, '45 ثانیه', 45),
          ],
        },
      ],
    },
    a2: {
      id: 'p2',
      title: 'تمرین در خانه · ۳۰ دقیقه',
      note: 'یک مت و دو دمبل سبک کافیه. بین حرکات ۳۰ ثانیه استراحت.',
      sentAt: iso(now - 4 * DAY_MS),
      days: [
        {
          day: 'یکشنبه',
          exercises: [
            ex('squat', 3, 15, 30),
            ex('glute-bridge', 3, 15, 30),
            ex('plank', 3, '30 ثانیه', 30),
          ],
        },
        {
          day: 'سه‌شنبه',
          exercises: [
            ex('lunge', 3, 12, 30),
            ex('shoulder-press', 3, 12, 30),
            ex('bicep-curl', 3, 12, 30),
          ],
        },
        {
          day: 'پنجشنبه',
          exercises: [
            ex('glute-bridge', 4, 15, 30),
            ex('squat', 3, 15, 30),
            ex('plank', 3, '35 ثانیه', 30),
          ],
        },
      ],
    },
    a3: {
      id: 'p3',
      title: 'قدرت پایه · بلوک اول',
      note: 'هر هفته اگر همه ست‌ها کامل شد، ۲ کیلو به وزنه اضافه کن.',
      sentAt: iso(now - DAY_MS),
      days: [
        { day: 'شنبه', exercises: [ex('squat', 5, 5, 120), ex('hip-thrust', 4, 8, 90)] },
        { day: 'دوشنبه', exercises: [ex('shoulder-press', 4, 8, 90), ex('bicep-curl', 3, 10, 60)] },
        { day: 'چهارشنبه', exercises: [ex('deadlift', 5, 5, 120), ex('lunge', 3, 8, 75)] },
        {
          day: 'پنجشنبه',
          exercises: [ex('glute-bridge', 3, 12, 60), ex('plank', 3, '60 ثانیه', 45)],
        },
      ],
    },
    a4: {
      id: 'p4',
      title: 'بازگشت آرام · پس از زایمان',
      note: 'هر جلسه با ۵ دقیقه تنفس دیافراگمی شروع شود. درد = توقف.',
      sentAt: iso(now - 3 * DAY_MS),
      days: [
        { day: 'شنبه', exercises: [ex('glute-bridge', 3, 10, 60), ex('plank', 2, '20 ثانیه', 60)] },
        { day: 'سه‌شنبه', exercises: [ex('squat', 2, 10, 60), ex('glute-bridge', 3, 12, 60)] },
      ],
    },
  };
}

export function seedNutrition(now) {
  return {
    a1: {
      id: 'n1',
      title: 'برنامه غذایی کاهش وزن',
      calories: 1600,
      protein: 110,
      note: 'روزی ۸ لیوان آب؛ شیرینی فقط آخر هفته و یک وعده.',
      sentAt: iso(now - 2 * DAY_MS),
      meals: [
        {
          name: 'صبحانه',
          time: '08:00',
          items: ['۲ عدد تخم‌مرغ آب‌پز', 'یک کف دست نان سنگک', 'خیار و گوجه'],
        },
        { name: 'میان‌وعده', time: '11:00', items: ['یک لیوان ماست کم‌چرب', 'یک سیب'] },
        { name: 'ناهار', time: '14:00', items: ['۴ قاشق برنج', '۱۲۰ گرم مرغ گریل', 'سالاد بزرگ'] },
        { name: 'شام', time: '20:00', items: ['املت سبزیجات', 'یک کف دست نان'] },
      ],
    },
    a3: {
      id: 'n3',
      title: 'تغذیه عضله‌سازی',
      calories: 2200,
      protein: 130,
      note: 'بعد از تمرین حتماً پروتئین + کربوهیدرات.',
      sentAt: iso(now - DAY_MS),
      meals: [
        { name: 'صبحانه', time: '08:00', items: ['جو دوسر با شیر', 'موز', '۳ سفیده تخم‌مرغ'] },
        { name: 'ناهار', time: '14:00', items: ['۶ قاشق برنج', '۱۵۰ گرم گوشت قرمز', 'سبزی خوردن'] },
        { name: 'بعد از تمرین', time: '18:30', items: ['شیر و خرما', 'نان و پنیر'] },
        { name: 'شام', time: '21:00', items: ['ماهی', 'سیب‌زمینی تنوری', 'سالاد'] },
      ],
    },
    a4: {
      id: 'n4',
      title: 'تغذیه دوران شیردهی',
      calories: 2000,
      protein: 95,
      note: 'کاهش وزن آرام؛ هیچ وعده‌ای را حذف نکن.',
      sentAt: iso(now - 3 * DAY_MS),
      meals: [
        { name: 'صبحانه', time: '08:30', items: ['نان و پنیر و گردو', 'یک لیوان شیر'] },
        { name: 'ناهار', time: '13:30', items: ['خورش سبزی با ۵ قاشق برنج', 'ماست'] },
        { name: 'عصرانه', time: '17:00', items: ['میوه و مغزها'] },
        { name: 'شام', time: '20:30', items: ['عدسی یا سوپ جو', 'نان'] },
      ],
    },
  };
}
