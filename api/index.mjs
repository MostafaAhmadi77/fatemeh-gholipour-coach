// Vercel serverless entry: every /api/* request is rewritten here (see vercel.json)
// and handled by the same Express app used locally by server/src/index.js.
import { createApp } from '../server/src/app.js';

const app = createApp();

export default app;
