// Tiny validation helper: pass a function that returns an error message (or nothing) for req.body.
//   router.post('/', validateBody((b) => !b.name && 'نام لازم است'), controller)
import { badRequest } from '../utils/HttpError.js';

export const validateBody = (check) => (req, _res, next) => {
  const message = check(req.body ?? {});
  return message ? next(badRequest(message)) : next();
};
