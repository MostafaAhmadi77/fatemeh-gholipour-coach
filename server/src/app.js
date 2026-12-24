// Builds the Express app (middlewares + routes). Kept separate from index.js so it's easy to test.
import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { errorHandler, notFoundRoute } from './middlewares/errorHandler.js';
import apiRoutes from './routes/index.js';

export function createApp() {
  const app = express();

  app.use(cors({ origin: env.clientOrigins }));
  app.use(express.json({ limit: '2mb' })); // custom 3D moves recorded from video can be large

  app.use('/api', apiRoutes);

  app.use(notFoundRoute);
  app.use(errorHandler);
  return app;
}
