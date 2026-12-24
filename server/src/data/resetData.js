// `npm run reset-data -w server` — wipes db.json and writes the demo data again.
import { resetDb } from './store.js';

resetDb();
console.log('✔ Demo data restored.');
