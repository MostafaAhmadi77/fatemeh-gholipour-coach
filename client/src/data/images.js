// Photos used on the public site. Files live in client/public/images (webp, ≤1400px).
// Demo photography (AI-generated sample images) — replace a file with a real photo of the
// same name, or change the paths here / in the catalog data's `image` fields.
import { assessments, courses, programTypes } from './catalog';

export const coachPhotos = {
  hero: { src: '/images/coach-portrait.webp', alt: 'فاطمه قلی‌پور، مربی فیتنس بانوان، در باشگاه' },
  teaser: { src: '/images/coach-teaser.webp', alt: 'فاطمه قلی‌پور با تبلت کنار رک اسکات' },
  about: { src: '/images/coach-about.webp', alt: 'فاطمه قلی‌پور نشسته روی نیمکت باشگاه' },
};

// Background of the closing call-to-action banner (BookingCta).
export const bannerPhoto = { src: '/images/banner-gym.webp', alt: '' };

// Catalog items edited by the coach are stored on the server and may not carry `image`;
// fall back to the default photo of the same id.
const byId = (list) => Object.fromEntries(list.map((item) => [item.id, item.image]));
const defaults = {
  course: byId(courses),
  program: byId(programTypes),
  assessment: byId(assessments),
};

/** kind: 'course' | 'program' | 'assessment' → { src, alt } or undefined */
export const catalogImage = (kind, item) => item?.image ?? defaults[kind]?.[item?.id];
