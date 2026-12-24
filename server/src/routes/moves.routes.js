// /api/moves — exercise library; the coach can add/remove custom 3D moves.
import { Router } from 'express';
import * as moves from '../controllers/moves.controller.js';
import { requireRole } from '../middlewares/requireRole.js';
import { validateBody } from '../middlewares/validateBody.js';

const router = Router();

// A move needs a name and either keyframes (`rig.frames`, Pose Studio) or the old start/end `pose`.
const checkMove = ({ name, pose, rig }) => {
  if (!name || name.trim().length < 2) return 'نام حرکت را بنویس';
  const hasFrames = Array.isArray(rig?.frames) && rig.frames.length >= 1 && rig.frames.length <= 40;
  const hasPose = Array.isArray(pose) && pose.length === 2;
  if (!hasFrames && !hasPose) return 'حداقل یک ژست برای حرکت لازم است';
  return null;
};

router.get('/', moves.list);
router.post('/', requireRole('coach'), validateBody(checkMove), moves.create);
router.delete('/:moveId', requireRole('coach'), moves.remove);

export default router;
