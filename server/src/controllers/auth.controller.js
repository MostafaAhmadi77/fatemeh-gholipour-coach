// POST /api/auth/request-otp · POST /api/auth/verify-otp · GET /api/auth/me
import * as authService from '../services/auth.service.js';
import { normalizePhone } from '../utils/digits.js';

export function requestOtp(_req, res) {
  res.json(authService.requestOtp());
}

export function verifyOtp(req, res) {
  const { phone, code, signup } = req.body;
  res.json(
    authService.verifyOtp({ phone: normalizePhone(phone), code: normalizePhone(code), signup }),
  );
}

export function me(req, res) {
  res.json({ session: req.user });
}
