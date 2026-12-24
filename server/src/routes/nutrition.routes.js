// /api/nutrition — read an athlete's nutrition plan; the coach writes/sends it.
import { Router } from 'express';
import * as nutrition from '../controllers/nutrition.controller.js';
import { canAccessAthlete } from '../middlewares/canAccessAthlete.js';
import { requireRole } from '../middlewares/requireRole.js';
import { validateBody } from '../middlewares/validateBody.js';

const router = Router();

function checkPlan({ title, meals }) {
  if (!title?.trim()) return 'عنوان برنامه غذایی را بنویس';
  if (!Array.isArray(meals) || !meals.some((m) => m.items?.length)) return 'حداقل یک وعده اضافه کن';
  return null;
}

router.get('/:athleteId', canAccessAthlete, nutrition.getOne);
router.put('/:athleteId', requireRole('coach'), validateBody(checkPlan), nutrition.send);

export default router;
