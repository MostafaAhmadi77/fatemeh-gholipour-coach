// /api/catalog — courses, program types and assessments shown on the public site.
import { Router } from 'express';
import * as catalog from '../controllers/catalog.controller.js';
import { requireAuth } from '../middlewares/requireAuth.js';
import { requireRole } from '../middlewares/requireRole.js';
import { validateBody } from '../middlewares/validateBody.js';

const router = Router();

function checkItem({ title, category, price }) {
  if (!title || title.trim().length < 2) return 'عنوان را بنویس.';
  if (!category) return 'دسته‌بندی را انتخاب کن.';
  if (!(Number(price) >= 0)) return 'قیمت معتبر نیست.';
  return null;
}

router.get('/', catalog.get); // public
router.put('/:kind/:id', requireAuth, requireRole('coach'), validateBody(checkItem), catalog.save);
router.delete('/:kind/:id', requireAuth, requireRole('coach'), catalog.remove);

export default router;
