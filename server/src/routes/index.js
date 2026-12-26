// Mounts every resource router under /api. Public routes first, then everything behind login.
import { Router } from 'express';
import { requireAuth } from '../middlewares/requireAuth.js';
import { requireRole } from '../middlewares/requireRole.js';
import assistantRoutes from './assistant.routes.js';
import athletesRoutes from './athletes.routes.js';
import authRoutes from './auth.routes.js';
import bookingsRoutes from './bookings.routes.js';
import catalogRoutes from './catalog.routes.js';
import chatRoutes from './chat.routes.js';
import formChecksRoutes from './formChecks.routes.js';
import movesRoutes from './moves.routes.js';
import nutritionRoutes from './nutrition.routes.js';
import panelRoutes from './panel.routes.js';
import programsRoutes from './programs.routes.js';
import slotsRoutes from './slots.routes.js';
import variantsRoutes from './variants.routes.js';

const router = Router();

// Public (some routes inside check login themselves)
router.get('/health', (_req, res) => res.json({ ok: true }));
router.use('/auth', authRoutes);
router.use('/catalog', catalogRoutes); // GET public, edits coach-only
router.use('/bookings', bookingsRoutes); // slots + POST public, lists need login

// Logged-in users (coach or athlete)
router.use('/athletes', requireAuth, athletesRoutes);
router.use('/programs', requireAuth, programsRoutes);
router.use('/nutrition', requireAuth, nutritionRoutes);
router.use('/slots', requireAuth, slotsRoutes);
router.use('/panel', requireAuth, panelRoutes);
router.use('/moves', requireAuth, movesRoutes);
router.use('/variants', requireAuth, variantsRoutes);
router.use('/chat', requireAuth, chatRoutes);
router.use('/form-checks', requireAuth, formChecksRoutes);

// Coach only
router.use('/assistant', requireAuth, requireRole('coach'), assistantRoutes); // AI coach assistant

export default router;
