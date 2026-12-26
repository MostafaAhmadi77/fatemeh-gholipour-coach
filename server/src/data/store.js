// A tiny JSON "database". Everything is kept in memory and written to db.json after each change.
// On Vercel it is also mirrored to Upstash Redis (see remoteStore.js + middlewares/persistDb.js),
// so data survives cold starts and is shared between instances.
// Swap this file for a real database later without touching controllers.
import fs from 'node:fs';
import path from 'node:path';
import { env } from '../config/env.js';
import { isRemoteEnabled, loadRemote, saveRemote } from './remoteStore.js';
import { DB_VERSION, createSeedData, upgradeData } from './seedData.js';

let db = null;
let dirty = false;

const accept = (saved) => (saved?.version === DB_VERSION ? upgradeData(saved) : null);

function loadFromDisk() {
  try {
    return accept(JSON.parse(fs.readFileSync(env.dataFile, 'utf8')));
  } catch {
    return null; // file missing or broken -> start from the seed data
  }
}

function saveToDisk() {
  dirty = true;
  try {
    fs.mkdirSync(path.dirname(env.dataFile), { recursive: true });
    fs.writeFileSync(env.dataFile, JSON.stringify(db, null, 2));
  } catch (error) {
    console.error('db file write failed', error);
  }
}

/** Read-only access to the whole database object. */
export function getDb() {
  if (!db) {
    db = loadFromDisk() ?? createSeedData();
    saveToDisk();
  }
  return db;
}

/** Change the database inside `mutate(db)`, then persist. Returns whatever `mutate` returns. */
export function updateDb(mutate) {
  const result = mutate(getDb());
  saveToDisk();
  return result;
}

/** Replace everything with fresh demo data. */
export function resetDb() {
  db = createSeedData();
  saveToDisk();
}

/** Before a request: take the latest copy from Redis (when enabled). */
export async function pullRemote() {
  if (!isRemoteEnabled()) return;
  const saved = accept(await loadRemote());
  if (saved) {
    db = saved;
    dirty = false;
  } else {
    getDb(); // first run: seed, then pushRemote saves it
    dirty = true;
  }
}

/** After a request changed something: save to Redis (when enabled). */
export async function pushRemote() {
  if (!isRemoteEnabled() || !dirty || !db) return;
  dirty = false;
  await saveRemote(db);
}
