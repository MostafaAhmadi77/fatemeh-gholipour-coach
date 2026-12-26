// The parts of the athlete dashboard. Each athlete has `modules` (set from their program type,
// editable by the coach); the athlete menu only shows enabled modules. `always` = never hidden.
export const athleteModules = [
  { id: 'today', label: 'امروز', icon: 'home', to: '/athlete', end: true, always: true },
  { id: 'workout', label: 'برنامه تمرین', icon: 'clip', to: '/athlete/program' },
  { id: 'nutrition', label: 'تغذیه', icon: 'leaf', to: '/athlete/nutrition' },
  { id: 'viewer', label: 'حرکات سه‌بعدی', icon: 'cube', to: '/athlete/viewer' },
  { id: 'formCheck', label: 'بررسی فرم', icon: 'camera', to: '/athlete/form-check' },
  { id: 'progress', label: 'پیشرفت', icon: 'chart', to: '/athlete/progress' },
  { id: 'bookings', label: 'نوبت‌های من', icon: 'calendar', to: '/athlete/bookings' },
  { id: 'medical', label: 'آزمایش‌ها', icon: 'flask', to: '/athlete/medical', always: true },
  { id: 'chat', label: 'چت با مربی', icon: 'chat', to: '/athlete/chat', always: true },
];

/** Modules the coach can switch on/off for one athlete. */
export const optionalModules = athleteModules.filter((m) => !m.always);
