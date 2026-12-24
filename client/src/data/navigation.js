// Menus: public site header + the two panel sidebars. `icon` names come from components/ui/Icon.jsx
export const siteNavLinks = [
  { to: '/', label: 'خانه' },
  { to: '/about', label: 'درباره من' },
  { to: '/services', label: 'خدمات' },
  { to: '/plans', label: 'تعرفه‌ها' },
  { to: '/results', label: 'نتایج شاگردان' },
  { to: '/contact', label: 'تماس' },
];

export const athleteNavLinks = [
  { id: 'today', to: '/athlete', label: 'امروز', icon: 'home', end: true },
  { id: 'program', to: '/athlete/program', label: 'برنامه من', icon: 'clip' },
  { id: 'progress', to: '/athlete/progress', label: 'پیشرفت', icon: 'chart' },
  { id: 'viewer', to: '/athlete/viewer', label: 'سه‌بعدی', icon: 'cube' },
  { id: 'formcheck', to: '/athlete/form-check', label: 'بررسی فرم', icon: 'camera' },
  { id: 'chat', to: '/athlete/chat', label: 'چت', icon: 'chat' },
];

export const coachNavLinks = [
  { id: 'dash', to: '/coach', label: 'داشبورد', icon: 'home', end: true },
  { id: 'athletes', to: '/coach/athletes', label: 'شاگردان', icon: 'users' },
  { id: 'program', to: '/coach/program', label: 'برنامه‌نویسی', icon: 'clip' },
  { id: 'library', to: '/coach/library', label: 'حرکات', icon: 'dumbbell' },
  { id: 'studio', to: '/coach/studio', label: 'استودیو سه‌بعدی', icon: 'cube' },
  { id: 'chat', to: '/coach/chat', label: 'چت', icon: 'chat' }, // badge = unread count
];
