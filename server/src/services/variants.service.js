// Per-athlete tuning of a 3D move (depth, tempo, camera angle, note) made in the coach's studio.
import { getDb, updateDb } from '../data/store.js';

export const listVariants = (athleteId) => getDb().variants[athleteId] ?? {};

export function saveVariant(athleteId, moveId, variant) {
  updateDb((db) => {
    db.variants[athleteId] ??= {};
    db.variants[athleteId][moveId] = variant;
  });
}
