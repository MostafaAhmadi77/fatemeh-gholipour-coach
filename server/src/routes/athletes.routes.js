// /api/athletes — list (coach), detail and weight logging (coach or the athlete).
import { Router } from 'express';
import * as athletes from '../controllers/athletes.controller.js';
import { canAccessAthlete } from '../middlewares/canAccessAthlete.js';
import { requireRole } from '../middlewares/requireRole.js';
import { validateBody } from '../middlewares/validateBody.js';

const router = Router(); // all routes here require login (see routes/index.js)

const checkWeight = ({ kg }) =>
  !(Number(kg) > 20 && Number(kg) < 300) && 'وزن را بین ۲۰ تا ۳۰۰ کیلو وارد کنید.';

router.get('/', requireRole('coach'), athletes.list);
router.get('/:athleteId', canAccessAthlete, athletes.getOne);
router.post('/:athleteId/weights', canAccessAthlete, validateBody(checkWeight), athletes.addWeight);

export default router;
