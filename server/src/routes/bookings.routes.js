// /api/bookings — public booking of assessments + coach/athlete booking lists.
import { Router } from 'express';
import * as bookings from '../controllers/bookings.controller.js';
import { optionalAuth } from '../middlewares/optionalAuth.js';
import { requireAuth } from '../middlewares/requireAuth.js';
import { requireRole } from '../middlewares/requireRole.js';
import { validateBody } from '../middlewares/validateBody.js';
import { isIranMobile, normalizePhone } from '../utils/digits.js';

const router = Router();

function checkBooking({ slotId, assessmentId, name, phone }) {
  if (!assessmentId) return 'نوع معاینه را انتخاب کنید.';
  if (!slotId) return 'روز و ساعت را انتخاب کنید.';
  if (!name || name.trim().length < 2) return 'نام خود را وارد کنید.';
  if (!isIranMobile(normalizePhone(phone)))
    return 'شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.';
  return null;
}

router.get('/slots', bookings.openSlots); // public
router.post('/', optionalAuth, validateBody(checkBooking), bookings.create); // public (links athlete if logged in)
router.get('/', requireAuth, requireRole('coach'), bookings.list);
router.get('/mine', requireAuth, requireRole('athlete'), bookings.mine);
router.patch('/:id', requireAuth, bookings.setStatus); // coach: any status · athlete: cancel own

export default router;
