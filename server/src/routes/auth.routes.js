// /api/auth — request a code, verify it (login / athlete sign-up), current session.
import { Router } from 'express';
import * as auth from '../controllers/auth.controller.js';
import { requireAuth } from '../middlewares/requireAuth.js';
import { validateBody } from '../middlewares/validateBody.js';
import { isIranMobile, normalizePhone } from '../utils/digits.js';

const router = Router();

const checkPhone = (body) =>
  !isIranMobile(normalizePhone(body.phone)) && 'شماره باید با ۰۹ شروع شود و ۱۱ رقم باشد.';

function checkSignup({ signup }) {
  if (!signup) return null;
  if (!signup.name || signup.name.trim().length < 2) return 'نام خود را وارد کنید.';
  if (!signup.goal) return 'هدف خود را انتخاب کنید.';
  if (!(signup.weightKg > 20 && signup.weightKg < 300))
    return 'وزن فعلی را بین ۲۰ تا ۳۰۰ کیلو وارد کنید.';
  return null;
}

router.post('/request-otp', validateBody(checkPhone), auth.requestOtp);
router.post('/verify-otp', validateBody(checkPhone), validateBody(checkSignup), auth.verifyOtp);
router.get('/me', requireAuth, auth.me);

export default router;
