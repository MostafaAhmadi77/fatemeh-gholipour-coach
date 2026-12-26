// Menus: public site header/footer + the coach dashboard sidebar.
// (The athlete menu is built from data/athleteModules.js.) `icon` names: components/ui/Icon.jsx
export const siteNavLinks = [
  { to: '/about', label: 'معرفی مربی' },
  { to: '/testimonials', label: 'رضایت مشتری‌ها' },
  { to: '/courses', label: 'دوره‌ها' },
  { to: '/programs', label: 'نوع برنامه‌ها' },
  { to: '/assessments', label: 'آنالیز و معاینات' },
  { to: '/booking', label: 'نوبت‌دهی' },
];

// `mobile: true` items sit in the phone bottom bar; the rest open from «بیشتر».
export const coachNavLinks = [
  { id: 'dash', to: '/coach', label: 'نمای کلی', icon: 'home', end: true, mobile: true },
  { id: 'athletes', to: '/coach/athletes', label: 'شاگردان', icon: 'users', mobile: true },
  { id: 'chat', to: '/coach/chat', label: 'چت', icon: 'chat', mobile: true }, // badge = unread
  { id: 'bookings', to: '/coach/bookings', label: 'نوبت‌ها', icon: 'calendar', mobile: true },
  { id: 'assistant', to: '/coach/assistant', label: 'دستیار هوش مصنوعی', icon: 'sparkle' },
  { id: 'program', to: '/coach/program', label: 'برنامه تمرین', icon: 'clip' },
  { id: 'nutrition', to: '/coach/nutrition', label: 'برنامه غذایی', icon: 'leaf' },
  { id: 'studio', to: '/coach/studio', label: 'استودیو سه‌بعدی', icon: 'cube' },
  { id: 'library', to: '/coach/library', label: 'کتابخانه حرکات', icon: 'dumbbell' },
  { id: 'schedule', to: '/coach/schedule', label: 'زمان‌های آزاد', icon: 'clock' },
  { id: 'content', to: '/coach/content', label: 'دوره‌ها و برنامه‌ها', icon: 'layers' },
];
