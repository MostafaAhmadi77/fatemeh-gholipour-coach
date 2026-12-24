// Checks the "Authorization: Bearer <token>" header and puts the logged-in user on req.user.
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { unauthorized } from '../utils/HttpError.js';

export function requireAuth(req, _res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return next(unauthorized());

  try {
    // payload: { role: 'coach' | 'athlete', userId, athleteId?, name }
    req.user = jwt.verify(token, env.jwtSecret);
    next();
  } catch {
    next(unauthorized('نشست شما منقضی شده؛ دوباره وارد شوید.'));
  }
}
