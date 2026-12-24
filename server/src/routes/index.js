// Mounts every resource router under /api. Public routes first, then everything behind login.
import { Router } from 'express';
import { requireAuth } from '../middlewares/requireAuth.js';
import athletesRoutes from './athletes.routes.js';
import authRoutes from './auth.routes.js';
import chatRoutes from './chat.routes.js';
import contactRoutes from './contact.routes.js';
import contentRoutes from './content.routes.js';
import formChecksRoutes from './formChecks.routes.js';
import movesRoutes from './moves.routes.js';
import panelRoutes from './panel.routes.js';
import programsRoutes from './programs.routes.js';
import variantsRoutes from './variants.routes.js';

const router = Router();

// Public
router.get('/health', (_req, res) => res.json({ ok: true }));
router.use('/auth', authRoutes);
router.use('/content', contentRoutes);
router.use('/contact', contactRoutes); // POST is public, inbox is coach-only

// Logged-in users (coach or athlete)
router.use('/athletes', requireAuth, athletesRoutes);
router.use('/programs', requireAuth, programsRoutes);
router.use('/panel', requireAuth, panelRoutes);
router.use('/moves', requireAuth, movesRoutes);
router.use('/variants', requireAuth, variantsRoutes);
router.use('/chat', requireAuth, chatRoutes);
router.use('/form-checks', requireAuth, formChecksRoutes);

export default router;
