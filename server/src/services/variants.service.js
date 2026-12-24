// Per-athlete tuning of a 3D move (depth, tempo, camera angle, note) made in the coach's studio.
// Saving = sending it to that athlete: they get a chat message and see it in their 3D page.
import { getDb, updateDb } from '../data/store.js';
import { createId } from '../utils/createId.js';
import { listMoves } from './moves.service.js';

export const listVariants = (athleteId) => getDb().variants[athleteId] ?? {};

export function saveVariant(athleteId, moveId, variant) {
  const moveName = listMoves().find((m) => m.id === moveId)?.name ?? moveId;
  const sentAt = new Date().toISOString();
  updateDb((db) => {
    db.variants[athleteId] ??= {};
    db.variants[athleteId][moveId] = { ...variant, sentAt };
    db.chats[athleteId] ??= [];
    db.chats[athleteId].push({
      id: createId('m'),
      from: 'coach',
      text: `حرکت سه‌بعدی «${moveName}» مخصوص تو تنظیم و ارسال شد 🎯`,
      time: sentAt,
    });
  });
}
