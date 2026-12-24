// Contact page: info cards, working hours and the consultation form options.
import { site } from '../config/site';

export const contactPage = {
  hero: {
    kicker: 'تماس',
    title: 'بیا با هم',
    accent: 'شروع',
    tail: 'کنیم',
    text: 'فرم مشاوره را پر کن یا مستقیم تماس بگیر؛ خیلی زود باهات تماس می‌گیرم.',
  },
  formTitle: 'چند خط درباره خودت بگو',
  successTitle: 'درخواستت ثبت شد؛ به‌زودی تماس می‌گیریم',
  successText: 'اگر عجله داری، همین حالا تماس بگیر یا در واتساپ پیام بده.',
  goals: ['کاهش وزن و چربی‌سوزی', 'عضله‌سازی و فرم‌دهی', 'افزایش قدرت', 'آمادگی مسابقات'],
  infoCards: [
    { icon: 'phone', title: 'تلفن و واتساپ', value: site.phonePersian },
    { icon: 'chat', title: 'اینستاگرام', value: site.instagram },
    { icon: 'pin', title: 'آدرس', value: site.address },
  ],
  hoursTitle: 'ساعات کاری',
  workingDays: ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه'],
  workingHours: '۸:۰۰ تا ۲۰:۰۰',
};
