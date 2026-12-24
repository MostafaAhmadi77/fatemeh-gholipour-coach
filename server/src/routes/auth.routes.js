// /api/auth — phone + password login (coach or athlete), athlete sign-up, current session.
import { Router } from 'express';
import * as auth from '../controllers/auth.controller.js';
import { requireAuth } from '../middlewares/requireAuth.js';
import { validateBody } from '../middlewares/validateBody.js';
import { isIranMobile, normalizePhone } from '../utils/digits.js';
import { passwordProblem } from '../utils/password.js';

const router = Router();

const checkPhone = (body) =>
  !isIranMobile(normalizePhone(body.phone)) && 'شماره باید با ۰۹ شروع شود و ۱۱ رقم باشد.';

const checkLogin = ({ password, role }) => {
  if (!password) return 'رمز عبور را وارد کنید.';
  if (!['coach', 'athlete'].includes(role)) return 'نوع ورود مشخص نیست.';
  return null;
};

function checkSignup({ name, password, weightKg }) {
  if (!name || name.trim().length < 2) return 'نام خود را وارد کنید.';
  if (weightKg && !(Number(weightKg) > 20 && Number(weightKg) < 300))
    return 'وزن را بین ۲۰ تا ۳۰۰ کیلو وارد کنید.';
  return passwordProblem(password);
}

router.post('/login', validateBody(checkPhone), validateBody(checkLogin), auth.login);
router.post('/signup', validateBody(checkPhone), validateBody(checkSignup), auth.signup);
router.get('/me', requireAuth, auth.me);

export default router;
