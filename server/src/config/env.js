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
    ? '/tmp/fitzone-db.json'
    : path.resolve(serverRoot, process.env.DATA_FILE || 'data/db.json'),
  demoOtp: (process.env.DEMO_OTP ?? 'true') === 'true',
  isProduction: process.env.NODE_ENV === 'production',
};
