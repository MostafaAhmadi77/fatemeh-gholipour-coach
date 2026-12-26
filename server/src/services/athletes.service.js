// Athletes (students) of the coach: profile, program type, dashboard modules, password,
// height + weights (BMI is computed from these, see utils/bmi.js).
import { getDb, updateDb } from '../data/store.js';
import { currentWeight } from '../utils/bmi.js';
import { notFound } from '../utils/HttpError.js';
import { hashPassword } from '../utils/password.js';
import { createAthlete } from './auth.service.js';

function findAthlete(db, athleteId) {
  const athlete = db.athletes.find((a) => a.id === athleteId);
  if (!athlete) throw notFound('شاگرد پیدا نشد');
  return athlete;
}

/** Never send password hashes to the browser. */
// eslint-disable-next-line no-unused-vars
const toPublic = ({ passwordHash, ...athlete }) => athlete;

export const listAthletes = () => getDb().athletes.map(toPublic);

/** Coach adds an athlete herself (name, phone, password, program type). */
export const addAthlete = (fields) => toPublic(createAthlete(fields));

export const getAthlete = (athleteId) => toPublic(findAthlete(getDb(), athleteId));

/** Logs a weight for today (replaces an earlier entry of the same day). */
function logWeight(athlete, kg) {
  const date = new Date().toISOString().slice(0, 10);
  athlete.weights = (athlete.weights ?? []).filter((w) => w.date !== date);
  athlete.weights.push({ date, kg });
  athlete.startWeight ??= kg;
}

/** Coach edits: name, programTypeId, modules, heightCm, profile, weightKg (logged as today's weight). */
export function updateAthlete(athleteId, changes) {
  return updateDb((db) => {
    const athlete = findAthlete(db, athleteId);
    if (changes.name) athlete.name = changes.name;
    if (changes.programTypeId) athlete.programTypeId = changes.programTypeId;
    if (Array.isArray(changes.modules)) athlete.modules = changes.modules;
    if (changes.heightCm) athlete.heightCm = changes.heightCm;
    // Structured assistant info (age, goal, injuries…, see ai/athleteProfile.js); replaced whole.
    if (changes.profile && typeof changes.profile === 'object') athlete.profile = changes.profile;
    if (changes.weightKg && changes.weightKg !== currentWeight(athlete))
      logWeight(athlete, changes.weightKg);
    return toPublic(athlete);
  });
}

export function resetPassword(athleteId, password) {
  updateDb((db) => {
    findAthlete(db, athleteId).passwordHash = hashPassword(password);
  });
}

export function addWeight(athleteId, kg) {
  return updateDb((db) => {
    const athlete = findAthlete(db, athleteId);
    logWeight(athlete, kg);
    return toPublic(athlete);
  });
}

// eslint-disable-next-line no-unused-vars
export const getCoachProfile = () => (({ passwordHash, ...coach }) => coach)(getDb().coach);
