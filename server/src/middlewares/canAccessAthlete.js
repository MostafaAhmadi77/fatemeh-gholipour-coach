// The coach can open any athlete; an athlete can only open their own data (:athleteId param).
import { forbidden } from '../utils/HttpError.js';

export function canAccessAthlete(req, _res, next) {
  const { role, athleteId } = req.user;
  if (role === 'coach' || athleteId === req.params.athleteId) return next();
  next(forbidden());
}
