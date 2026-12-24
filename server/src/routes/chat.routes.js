// /api/chat — one thread per athlete; unread counts for the coach.
import { Router } from 'express';
import * as chat from '../controllers/chat.controller.js';
import { canAccessAthlete } from '../middlewares/canAccessAthlete.js';
import { requireRole } from '../middlewares/requireRole.js';
import { validateBody } from '../middlewares/validateBody.js';

const router = Router();

const checkText = ({ text }) => !text?.trim() && 'متن پیام خالی است';

router.get('/unread', requireRole('coach'), chat.unread); // must be before /:athleteId
router.get('/:athleteId', canAccessAthlete, chat.list);
router.post('/:athleteId', canAccessAthlete, validateBody(checkText), chat.send);
router.post('/:athleteId/read', canAccessAthlete, chat.markRead);

export default router;
