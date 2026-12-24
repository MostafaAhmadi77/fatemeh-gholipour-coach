// /api/form-checks — camera form-check reports per athlete.
import { Router } from 'express';
import * as formChecks from '../controllers/formChecks.controller.js';
import { canAccessAthlete } from '../middlewares/canAccessAthlete.js';

const router = Router();

router.get('/:athleteId', canAccessAthlete, formChecks.list);
router.post('/:athleteId', canAccessAthlete, formChecks.create);

export default router;
