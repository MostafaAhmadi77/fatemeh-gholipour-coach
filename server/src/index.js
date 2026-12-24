// Entry point: `npm run dev -w server` or `npm start -w server`.
import { createApp } from './app.js';
import { env } from './config/env.js';
import { getDb } from './data/store.js';

getDb(); // creates data/db.json with demo data on first run

createApp().listen(env.port, () => {
  console.log(`✔ FitZone API running on http://localhost:${env.port}/api`);
  console.log('  Demo coach: 09120000000 · Demo athlete: 09121234567 · OTP: any 5 digits');
});
