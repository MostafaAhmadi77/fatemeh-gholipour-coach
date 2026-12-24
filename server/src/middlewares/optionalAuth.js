// Like requireAuth, but never blocks: puts the user on req.user when a valid token is sent.
// Used by public endpoints that behave a bit differently for logged-in athletes (booking).
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export function optionalAuth(req, _res, next) {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) {
    try {
      req.user = jwt.verify(header.slice(7), env.jwtSecret);
    } catch {
      // expired/invalid token -> treat as a guest
    }
  }
  next();
}
