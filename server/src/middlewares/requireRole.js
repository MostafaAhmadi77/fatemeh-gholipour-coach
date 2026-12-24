// Only lets users with the given role through. Use after requireAuth.
import { forbidden } from '../utils/HttpError.js';

export const requireRole = (role) => (req, _res, next) =>
  req.user?.role === role ? next() : next(forbidden());
