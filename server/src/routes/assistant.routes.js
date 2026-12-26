// /api/assistant — AI coach assistant (coach only; mounted behind requireAuth + requireRole('coach')).
// Express 4 does not catch async errors, so async handlers are wrapped with `safe`.
import { Router } from 'express';
import * as assistant from '../controllers/assistant.controller.js';
import { validateBody } from '../middlewares/validateBody.js';
import { ANGLES, MAX_PHOTOS } from '../services/assistant.service.js';

const router = Router();
const safe = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

const MAX_PHOTO_CHARS = 1_600_000; // ~1.2 MB image as base64 (client sends ≤1024px jpeg/webp)
const IMAGE_DATA_URL = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;

function checkCreate({
  athleteId,
  photos = [],
  draftText = '',
  heightCm,
  weightKg,
  medicalTestIds,
  profile,
}) {
  if (!athleteId) return 'شاگرد را انتخاب کن';
  if (profile != null && (typeof profile !== 'object' || Array.isArray(profile)))
    return 'اطلاعات شاگرد نامعتبر است';
  if (profile && JSON.stringify(profile).length > 6000) return 'اطلاعات شاگرد خیلی طولانی است';
  if (heightCm && !(Number(heightCm) >= 100 && Number(heightCm) <= 230))
    return 'قد را بین ۱۰۰ تا ۲۳۰ سانتی‌متر وارد کن';
  if (weightKg && !(Number(weightKg) > 20 && Number(weightKg) < 300))
    return 'وزن را بین ۲۰ تا ۳۰۰ کیلو وارد کن';
  if (medicalTestIds != null && (!Array.isArray(medicalTestIds) || medicalTestIds.length > 6))
    return 'حداکثر ۶ آزمایش قابل ارسال است';
  if (!Array.isArray(photos) || photos.length > MAX_PHOTOS) return `حداکثر ${MAX_PHOTOS} عکس`;
  for (const photo of photos) {
    if (!ANGLES.includes(photo?.angle)) return 'زاویه عکس نامعتبر است';
    if (typeof photo.dataUrl !== 'string' || !IMAGE_DATA_URL.test(photo.dataUrl))
      return 'فرمت عکس نامعتبر است';
    if (photo.dataUrl.length > MAX_PHOTO_CHARS) return 'حجم یکی از عکس‌ها زیاد است';
  }
  if (String(draftText).length > 8000) return 'پیش‌نویس خیلی طولانی است';
  return null;
}
const checkComment = ({ comment }) => (!comment?.trim() ? 'توضیح بازنویسی را بنویس' : null);
const checkRating = ({ rating }) =>
  !Number.isInteger(rating) || rating < 1 || rating > 5 ? 'امتیاز باید بین ۱ تا ۵ باشد' : null;
const checkOptionalRating = (body) => (body.rating == null ? null : checkRating(body));
const checkProgram = ({ program }) => (!program?.days?.length ? 'برنامه خالی است' : null);
const checkGuide = ({ text }) =>
  typeof text !== 'string' || text.length > 4000 ? 'متن نامعتبر است' : null;

router.get('/status', assistant.status);
router.get('/learned', assistant.learned);
router.put('/learned', validateBody(checkGuide), assistant.updateStyleGuide);
router.get('/current-program/:athleteId', assistant.currentProgram);
router.get('/requests', assistant.list);
router.get('/requests/:id', assistant.getOne);
router.post('/requests', validateBody(checkCreate), safe(assistant.create));
router.post('/requests/:id/revise', validateBody(checkComment), safe(assistant.revise));
router.post('/requests/:id/compare', safe(assistant.compare));
router.put('/requests/:id/program', validateBody(checkProgram), assistant.saveEdits);
router.post('/requests/:id/approve', validateBody(checkOptionalRating), safe(assistant.approve));
router.post('/requests/:id/reject', safe(assistant.reject));
router.post('/requests/:id/rate', validateBody(checkRating), safe(assistant.rate));

export default router;
