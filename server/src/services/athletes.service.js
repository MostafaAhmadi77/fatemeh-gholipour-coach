// Athletes (students) of the coach.
import { getDb, updateDb } from '../data/store.js';
import { notFound } from '../utils/HttpError.js';

function findAthlete(db, athleteId) {
  const athlete = db.athletes.find((a) => a.id === athleteId);
  if (!athlete) throw notFound('شاگرد پیدا نشد');
  return athlete;
}

export const listAthletes = () => getDb().athletes;

export const getAthlete = (athleteId) => findAthlete(getDb(), athleteId);

export function addWeight(athleteId, kg) {
  return updateDb((db) => {
    const athlete = findAthlete(db, athleteId);
    athlete.weights.push({ date: new Date().toISOString().slice(0, 10), kg });
    return athlete;
  });
}

export const getCoachProfile = () => getDb().coach;
