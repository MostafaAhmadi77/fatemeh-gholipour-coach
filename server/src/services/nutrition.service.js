// Nutrition plans the coach writes for each athlete (only shown when the athlete has the module).
import { getDb, updateDb } from '../data/store.js';
import { createId } from '../utils/createId.js';
import { getAthlete } from './athletes.service.js';

export const getNutrition = (athleteId) => getDb().nutrition[athleteId] ?? null;

/** Saves the plan and posts an automatic chat message to the athlete. */
export function sendNutrition(athleteId, { title, calories, protein, note, meals }) {
  getAthlete(athleteId); // 404 for unknown athletes
  const plan = {
    id: createId('n'),
    title,
    calories: Number(calories) || null,
    protein: Number(protein) || null,
    note: note ?? '',
    meals,
    sentAt: new Date().toISOString(),
  };
  return updateDb((db) => {
    db.nutrition[athleteId] = plan;
    db.chats[athleteId] ??= [];
    db.chats[athleteId].push({
      id: createId('m'),
      from: 'coach',
      text: `برنامه غذایی «${plan.title}» برات ارسال شد 🥗`,
      time: plan.sentAt,
    });
    return plan;
  });
}
