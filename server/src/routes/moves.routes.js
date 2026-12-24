// /api/moves — exercise library; the coach can add/remove custom 3D moves.
import { Router } from 'express';
import * as moves from '../controllers/moves.controller.js';
import { requireRole } from '../middlewares/requireRole.js';
import { validateBody } from '../middlewares/validateBody.js';

const router = Router();

const checkMove = ({ name, pose }) => {
  if (!name || name.trim().length < 2) return 'نام حرکت را بنویس';
  if (!Array.isArray(pose) || pose.length !== 2) return 'حالت شروع و پایان حرکت لازم است';
  return null;
};

router.get('/', moves.list);
router.post('/', requireRole('coach'), validateBody(checkMove), moves.create);
router.delete('/:moveId', requireRole('coach'), moves.remove);

export default router;
