// /api/athletes/:athleteId/medical-tests — blood tests etc. The athlete uploads her own; the coach
// can open every athlete's. Access is checked by canAccessAthlete on the :athleteId param.
import { Router } from 'express';
import * as medicalTests from '../controllers/medicalTests.controller.js';
import { canAccessAthlete } from '../middlewares/canAccessAthlete.js';
import { validateBody } from '../middlewares/validateBody.js';

const router = Router({ mergeParams: true });
const safe = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

// ~3 MB file as base64 (images are compressed in the browser first). Vercel caps bodies at 4.5 MB.
export const MAX_TEST_CHARS = 4_100_000;
const FILE_DATA_URL = /^data:(image\/(jpeg|png|webp)|application\/pdf);base64,[A-Za-z0-9+/=]+$/;

function checkUpload({ title, date, dataUrl }) {
  if (!title?.trim() || title.length > 120) return 'عنوان آزمایش را بنویس';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date ?? '')) return 'تاریخ آزمایش نامعتبر است';
  if (typeof dataUrl !== 'string' || !FILE_DATA_URL.test(dataUrl))
    return 'فقط عکس (JPG/PNG/WebP) یا PDF قابل قبول است';
  if (dataUrl.length > MAX_TEST_CHARS) return 'حجم فایل باید کمتر از ۳ مگابایت باشد';
  return null;
}

router.use(canAccessAthlete);
router.get('/', medicalTests.list);
router.get('/:testId', medicalTests.getOne);
router.post('/', validateBody(checkUpload), safe(medicalTests.create));
router.delete('/:testId', medicalTests.remove);

export default router;
