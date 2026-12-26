// A tiny JSON-file "database". Everything is kept in memory and written to db.json after each change.
// Swap this file for a real database later without touching controllers.
import fs from 'node:fs';
import path from 'node:path';
import { env } from '../config/env.js';
import { DB_VERSION, createSeedData, upgradeData } from './seedData.js';

let db = null;

function loadFromDisk() {
  try {
    const saved = JSON.parse(fs.readFileSync(env.dataFile, 'utf8'));
    if (saved?.version === DB_VERSION) return upgradeData(saved);
  } catch {
    // file missing or broken -> start from the seed data
  }
  return null;
}

function saveToDisk() {
  fs.mkdirSync(path.dirname(env.dataFile), { recursive: true });
  fs.writeFileSync(env.dataFile, JSON.stringify(db, null, 2));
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
