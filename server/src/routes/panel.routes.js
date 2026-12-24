// /api/panel — athlete panel helpers: workout of the day, coach profile.
import { Router } from 'express';
import { coachProfile } from '../controllers/athletes.controller.js';
import { today } from '../controllers/programs.controller.js';
import { requireRole } from '../middlewares/requireRole.js';

const router = Router();

router.get('/today', requireRole('athlete'), today); // workout of the day
router.get('/coach', coachProfile); // coach name/specialty shown in the athlete's chat

export default router;
