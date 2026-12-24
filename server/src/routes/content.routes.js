// /api/content — public marketing content (plans, services, testimonials, results, FAQ).
import { Router } from 'express';
import * as content from '../controllers/content.controller.js';

const router = Router();

router.get('/plans', content.getPlans);
router.get('/services', content.getServices);
router.get('/testimonials', content.getTestimonials);
router.get('/results', content.getResults);
router.get('/faq', content.getFaq);

export default router;
