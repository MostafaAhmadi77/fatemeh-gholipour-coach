// /api/athletes — list + add (coach), detail, coach edits & password reset, weight logging.
import { Router } from 'express';
import * as athletes from '../controllers/athletes.controller.js';
import { canAccessAthlete } from '../middlewares/canAccessAthlete.js';
import { requireRole } from '../middlewares/requireRole.js';
import { validateBody } from '../middlewares/validateBody.js';
import { isIranMobile, normalizePhone } from '../utils/digits.js';
import { passwordProblem } from '../utils/password.js';

const router = Router(); // all routes here require login (see routes/index.js)

const checkWeight = ({ kg }) =>
  !(Number(kg) > 20 && Number(kg) < 300) && 'وزن را بین ۲۰ تا ۳۰۰ کیلو وارد کنید.';
const checkPassword = ({ password }) => passwordProblem(password);
function checkNewAthlete({ name, phone, password }) {
  if (!name || name.trim().length < 2) return 'نام شاگرد را وارد کنید.';
  if (!isIranMobile(normalizePhone(phone))) return 'شماره باید با ۰۹ شروع شود و ۱۱ رقم باشد.';
  return passwordProblem(password);
}

router.get('/', requireRole('coach'), athletes.list);
router.post('/', requireRole('coach'), validateBody(checkNewAthlete), athletes.create);
router.get('/:athleteId', canAccessAthlete, athletes.getOne);
router.patch('/:athleteId', requireRole('coach'), athletes.update);
router.put(
  '/:athleteId/password',
  requireRole('coach'),
  validateBody(checkPassword),
  athletes.resetPassword,
);
router.post('/:athleteId/weights', canAccessAthlete, validateBody(checkWeight), athletes.addWeight);

export default router;
