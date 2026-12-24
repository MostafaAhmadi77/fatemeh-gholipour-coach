// /api/programs — read an athlete program; the coach writes/sends it.
import { Router } from 'express';
import * as programs from '../controllers/programs.controller.js';
import { canAccessAthlete } from '../middlewares/canAccessAthlete.js';
import { requireRole } from '../middlewares/requireRole.js';
import { validateBody } from '../middlewares/validateBody.js';

const router = Router();

function checkProgram({ title, days }) {
  if (!title?.trim()) return 'عنوان برنامه را بنویس';
  if (!Array.isArray(days) || !days.some((d) => d.exercises?.length))
    return 'حداقل یک حرکت اضافه کن';
  return null;
}

router.get('/:athleteId', canAccessAthlete, programs.getOne);
router.put('/:athleteId', requireRole('coach'), validateBody(checkProgram), programs.send);

export default router;
