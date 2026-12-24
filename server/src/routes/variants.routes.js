// /api/variants — coach's per-athlete tuning of 3D moves.
import { Router } from 'express';
import * as variants from '../controllers/variants.controller.js';
import { canAccessAthlete } from '../middlewares/canAccessAthlete.js';
import { requireRole } from '../middlewares/requireRole.js';

const router = Router();

router.get('/:athleteId', canAccessAthlete, variants.list);
router.put('/:athleteId/:moveId', requireRole('coach'), variants.save);

export default router;
