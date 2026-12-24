// /api/contact — public consultation form + coach inbox.
import { Router } from 'express';
import * as contact from '../controllers/contact.controller.js';
import { requireAuth } from '../middlewares/requireAuth.js';
import { requireRole } from '../middlewares/requireRole.js';
import { validateBody } from '../middlewares/validateBody.js';
import { isIranMobile, normalizePhone } from '../utils/digits.js';

const router = Router();

function checkContact(body) {
  if (!body.name || body.name.trim().length < 2) return 'نام خود را وارد کنید.';
  if (!isIranMobile(normalizePhone(body.phone)))
    return 'شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.';
  return null;
}

router.post('/', validateBody(checkContact), contact.create); // public
router.get('/', requireAuth, requireRole('coach'), contact.list);
router.patch('/:id/read', requireAuth, requireRole('coach'), contact.markRead);

export default router;
