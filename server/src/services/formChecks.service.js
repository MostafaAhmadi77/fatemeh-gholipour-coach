// Camera form-check reports (summary only — no video is ever uploaded).
import { getDb, updateDb } from '../data/store.js';
import { createId } from '../utils/createId.js';

const MAX_REPORTS_PER_ATHLETE = 60;

/** Newest first. */
export const listFormChecks = (athleteId) => [...(getDb().formChecks[athleteId] ?? [])].reverse();

export function addFormCheck(athleteId, report) {
  const saved = {
    ...report,
    id: report.id || createId('f'),
    at: report.at || new Date().toISOString(),
  };
  return updateDb((db) => {
    const list = (db.formChecks[athleteId] ??= []);
    list.push(saved);
    if (list.length > MAX_REPORTS_PER_ATHLETE)
      list.splice(0, list.length - MAX_REPORTS_PER_ATHLETE);
    return saved;
  });
}
