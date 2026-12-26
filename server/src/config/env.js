// All server settings live here, read once from environment variables (.env).
import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const serverRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export const env = {
  port: Number(process.env.PORT) || 4000,
  clientOrigins: (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  jwtSecret: process.env.JWT_SECRET || 'dev-only-secret-change-me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  // On Vercel the project folder is read-only, so the JSON store lives in /tmp
  // (demo-grade: it resets whenever Vercel starts a fresh instance).
  dataFile: process.env.VERCEL
    ? '/tmp/fg-coach-db.json'
    : path.resolve(serverRoot, process.env.DATA_FILE || 'data/db.json'),
  isProduction: process.env.NODE_ENV === 'production',
  // AI coach assistant — any OpenAI-compatible chat-completions API (AvalAI, GapGPT, OpenAI…).
  // Without AI_API_KEY the assistant runs in demo mode (canned output, no network calls).
  ai: {
    baseUrl: (process.env.AI_BASE_URL || 'https://api.openai.com/v1').replace(/\/+$/, ''),
    apiKey: process.env.AI_API_KEY || '',
    model: process.env.AI_MODEL || 'gpt-4o-mini', // text-only requests
    // Requests with body photos or lab files (images / PDF text) use this stronger vision model.
    visionModel: process.env.AI_VISION_MODEL || 'gpt-4o',
    timeoutMs: Number(process.env.AI_TIMEOUT_MS) || 55_000,
  },
};
