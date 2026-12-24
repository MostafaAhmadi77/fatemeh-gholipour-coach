// /api/slots — the coach opens/removes assessment time slots (all routes coach-only).
import { Router } from 'express';
import * as bookings from '../controllers/bookings.controller.js';
import { requireRole } from '../middlewares/requireRole.js';
import { validateBody } from '../middlewares/validateBody.js';

const router = Router();

function checkSlots({ date, times }) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date ?? '')) return 'تاریخ را انتخاب کنید.';
  if (!Array.isArray(times) || !times.length || !times.every((t) => /^\d{2}:\d{2}$/.test(t)))
    return 'حداقل یک ساعت معتبر (مثل 17:30) وارد کنید.';
  return null;
}

router.use(requireRole('coach'));
router.get('/', bookings.allSlots);
router.post('/', validateBody(checkSlots), bookings.addSlots);
router.delete('/:id', bookings.removeSlot);

export default router;
