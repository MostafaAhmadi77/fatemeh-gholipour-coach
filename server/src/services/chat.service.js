// Coach <-> athlete chat. One thread per athlete.
import { getDb, updateDb } from '../data/store.js';
import { createId } from '../utils/createId.js';

export const listMessages = (athleteId) => getDb().chats[athleteId] ?? [];

export function sendMessage(athleteId, from, text) {
  const message = { id: createId('m'), from, text, time: new Date().toISOString() };
  updateDb((db) => {
    db.chats[athleteId] ??= [];
    db.chats[athleteId].push(message);
    if (from === 'coach') db.coachSeen[athleteId] = message.time;
  });
  return message;
}

export function markReadByCoach(athleteId) {
  updateDb((db) => {
    db.coachSeen[athleteId] = new Date().toISOString();
  });
}

/** { [athleteId]: number of athlete messages the coach hasn't seen } */
export function unreadCounts() {
  const db = getDb();
  const counts = {};
  for (const athlete of db.athletes) {
    const seenAt = db.coachSeen[athlete.id] ?? '';
    counts[athlete.id] = (db.chats[athlete.id] ?? []).filter(
      (m) => m.from === 'athlete' && m.time > seenAt,
    ).length;
  }
  return counts;
}
