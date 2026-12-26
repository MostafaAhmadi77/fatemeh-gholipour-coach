// Structured athlete info the coach fills in the request form (age, goal, level, days, injuries, lifestyle…).
// Saved on the athlete (athlete.profile) so the next request is prefilled, and turned into prompt lines.
// To add or rename a field, edit PROFILE_FIELDS here and client/src/features/assistant/profileFields.js.
import { toEnglishDigits } from '../../utils/digits.js';

/** key → { label (Persian, used in prompts), kind: 'text' | 'int', min, max } */
export const PROFILE_FIELDS = {
  age: { label: 'سن', kind: 'int', min: 10, max: 90 },
  goal: { label: 'هدف شاگرد (به زبان خودش)', kind: 'text' },
  level: { label: 'سطح تمرینی', kind: 'text' },
  experience: { label: 'سابقه تمرین', kind: 'text' },
  daysPerWeek: { label: 'روزهای تمرین در هفته', kind: 'int', min: 1, max: 7 },
  sessionMinutes: { label: 'مدت هر جلسه (دقیقه)', kind: 'int', min: 15, max: 180 },
  place: { label: 'محل تمرین', kind: 'text' },
  equipment: { label: 'تجهیزات در دسترس', kind: 'text' },
  injuries: { label: 'آسیب‌ها و دردها', kind: 'text' },
  posture: { label: 'مشکلات پاسچر', kind: 'text' },
  medical: { label: 'بیماری‌ها و داروها', kind: 'text' },
  lifestyle: { label: 'شغل و سبک زندگی (نشستن، فعالیت روزانه)', kind: 'text' },
  sleep: { label: 'خواب', kind: 'text' },
  stress: { label: 'استرس', kind: 'text' },
  diet: { label: 'محدودیت‌ها و ترجیحات غذایی', kind: 'text' },
};

const MAX_TEXT = 300;

/** Keeps only known fields, trims text, clamps numbers. Empty values are dropped. */
export function normalizeProfile(raw) {
  const profile = {};
  for (const [key, field] of Object.entries(PROFILE_FIELDS)) {
    const value = raw?.[key];
    if (value == null || value === '') continue;
    if (field.kind === 'int') {
      const n = parseInt(toEnglishDigits(value), 10);
      if (Number.isFinite(n)) profile[key] = Math.min(field.max, Math.max(field.min, n));
    } else {
      const text = String(value).trim().slice(0, MAX_TEXT);
      if (text) profile[key] = text;
    }
  }
  return profile;
}

/** "label: value" lines for the prompt (only filled fields). */
export const profileLines = (profile = {}) =>
  Object.entries(PROFILE_FIELDS)
    .filter(([key]) => profile[key] != null && profile[key] !== '')
    .map(([key, field]) => `${field.label}: ${profile[key]}`);

/** All free text about the athlete in one string (used by demo-mode keyword rules). */
export const profileText = (profile = {}, notes = '') =>
  [...Object.values(profile).map(String), notes].join(' ');
