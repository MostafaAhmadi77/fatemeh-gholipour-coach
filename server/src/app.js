// Builds the Express app (middlewares + routes). Kept separate from index.js so it's easy to test.
import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { errorHandler, notFoundRoute } from './middlewares/errorHandler.js';
import { persistDb } from './middlewares/persistDb.js';
import apiRoutes from './routes/index.js';

export function createApp() {
  const app = express();

  app.use(cors({ origin: env.clientOrigins }));
  // AI assistant uploads up to 6 compressed photos (base64). Note: Vercel caps request bodies at 4.5 MB.
  app.use('/api/assistant', express.json({ limit: '8mb' }));
  // Medical test uploads: one ≤3 MB file as base64 per request.
  app.use(/^\/api\/athletes\/[^/]+\/medical-tests/, express.json({ limit: '5mb' }));
  app.use(express.json({ limit: '2mb' })); // custom 3D moves recorded from video can be large

  app.use('/api', persistDb); // Redis-backed persistence on Vercel (no-op locally)
  app.use('/api', apiRoutes);

  app.use(notFoundRoute);
  app.use(errorHandler);
  return app;
}
