// Starting points in the coach's nutrition editor. Edit or add templates here.
export const emptyNutrition = () => ({
  title: '',
  calories: '',
  protein: '',
  note: '',
  meals: [{ name: 'صبحانه', time: '08:00', items: [] }],
});

export const nutritionTemplates = [
  {
    id: 'nt-loss',
    name: 'کاهش وزن · ۱۶۰۰ کالری',
    plan: {
      title: 'برنامه غذایی کاهش وزن',
      calories: 1600,
      protein: 110,
      note: 'روزی ۸ لیوان آب؛ شیرینی فقط آخر هفته.',
      meals: [
        {
          name: 'صبحانه',
          time: '08:00',
          items: ['۲ تخم‌مرغ آب‌پز', 'یک کف دست نان سنگک', 'خیار و گوجه'],
        },
        { name: 'میان‌وعده', time: '11:00', items: ['ماست کم‌چرب', 'یک سیب'] },
        { name: 'ناهار', time: '14:00', items: ['۴ قاشق برنج', '۱۲۰ گرم مرغ', 'سالاد'] },
        { name: 'شام', time: '20:00', items: ['املت سبزیجات', 'یک کف دست نان'] },
      ],
    },
  },
  {
    id: 'nt-gain',
    name: 'عضله‌سازی · ۲۲۰۰ کالری',
    plan: {
      title: 'تغذیه عضله‌سازی',
      calories: 2200,
      protein: 130,
      note: 'بعد از تمرین پروتئین + کربوهیدرات.',
      meals: [
        { name: 'صبحانه', time: '08:00', items: ['جو دوسر با شیر', 'موز', '۳ سفیده'] },
        { name: 'ناهار', time: '14:00', items: ['۶ قاشق برنج', '۱۵۰ گرم گوشت', 'سبزی'] },
        { name: 'بعد از تمرین', time: '18:30', items: ['شیر و خرما'] },
        { name: 'شام', time: '21:00', items: ['ماهی', 'سیب‌زمینی تنوری'] },
      ],
    },
  },
];
