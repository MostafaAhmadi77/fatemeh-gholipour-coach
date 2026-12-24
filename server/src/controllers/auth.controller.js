// POST /api/auth/login · POST /api/auth/signup · GET /api/auth/me
import * as authService from '../services/auth.service.js';
import { normalizePhone } from '../utils/digits.js';

export function login(req, res) {
  const { phone, password, role } = req.body;
  res.json(authService.login({ phone: normalizePhone(phone), password, role }));
}

export function signup(req, res) {
  const { name, phone, password, programTypeId, weightKg } = req.body;
  const result = authService.signup({
    name: name.trim(),
    phone: normalizePhone(phone),
    password,
    programTypeId,
    weightKg: Number(weightKg) || null,
  });
  res.status(201).json(result);
}

export function me(req, res) {
  res.json({ session: req.user });
}
