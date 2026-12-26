// DEMO MODE nutrition + health blocks (no AI): calories from weight/height and goal, canned meals,
// and BMI-based considerations. Lab tests are NOT read in demo mode. To change the canned text, edit here.
const fa = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);

// kcal per kg of body weight, by goal (rough coaching rule of thumb)
const KCAL_PER_KG = { 'weight-loss': 24, 'muscle-gain': 33, postpartum: 30, toning: 28 };

export function demoNutrition({ body, goalId }) {
  const kg = body.weightKg || 62;
  const calories = Math.round(((KCAL_PER_KG[goalId] ?? 27) * kg) / 50) * 50;
  const protein = Math.round(kg * (goalId === 'muscle-gain' ? 1.8 : 1.6));
  const fat = Math.round((calories * 0.28) / 9);
  const carbs = Math.max(80, Math.round((calories - protein * 4 - fat * 9) / 4));
  return {
    summary: `حدود ${fa(calories)} کالری در روز با پروتئین کافی (${fa(protein)} گرم) برای حفظ عضله؛ وعده‌های ساده و منظم.`,
    calories,
    protein,
    carbs,
    fat,
    meals: [
      {
        name: 'صبحانه',
        time: '08:00',
        items: ['۲ عدد تخم‌مرغ', 'یک کف دست نان سنگک', 'گوجه و خیار'],
      },
      { name: 'میان‌وعده', time: '11:00', items: ['یک لیوان ماست یونانی', 'یک عدد میوه'] },
      {
        name: 'ناهار',
        time: '14:00',
        items: ['۵ قاشق برنج یا بلغور', '۱۵۰ گرم مرغ یا ماهی', 'سالاد بزرگ'],
      },
      { name: 'بعد از تمرین', time: '18:00', items: ['شیر یا دوغ کم‌نمک', '۳ عدد خرما'] },
      { name: 'شام', time: '20:30', items: ['خوراک عدس یا املت سبزیجات', 'سبزی خوردن'] },
    ],
    hydration: `روزانه حدود ${fa(Math.round(kg * 0.033 * 10) / 10)} لیتر آب؛ روزهای تمرین کمی بیشتر.`,
    tips: [
      'پروتئین را بین وعده‌ها پخش کن.',
      'منابع آهن (عدس، گوشت قرمز کم‌چرب) را با ویتامین C (لیمو، سبزی) بخور.',
    ],
  };
}

export function demoHealth({ body, tests }) {
  const considerations = [];
  if (body.bmi?.category === 'obese' || body.bmi?.category === 'over')
    considerations.push(
      'به دلیل BMI بالاتر، حرکات پرشی و پرفشار برای مفاصل فعلاً حذف یا کم‌حجم شده‌اند.',
    );
  if (body.bmi?.category === 'under')
    considerations.push('BMI پایین است؛ کسری کالری نداریم و حجم کاردیو کم نگه داشته شده.');
  if (tests.length)
    considerations.push(
      `حالت نمایشی: ${fa(tests.length)} آزمایش انتخاب شد ولی در این حالت خوانده نمی‌شود؛ در حالت واقعی مقادیر آن بررسی می‌شود.`,
    );
  return {
    labFindings: [],
    considerations,
    doctorNote: tests.length
      ? 'اگر در برگه آزمایش مقداری خارج از محدوده مرجع است، قبل از شروع برنامه با پزشک مشورت شود.'
      : '',
  };
}
