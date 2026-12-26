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

/** Coach removes an athlete and everything that belongs to them (program, chat, bookings, tests…). */
export function deleteAthlete(athleteId) {
  updateDb((db) => {
    findAthlete(db, athleteId);
    db.athletes = db.athletes.filter((a) => a.id !== athleteId);
    for (const key of ['programs', 'nutrition', 'chats', 'coachSeen', 'variants', 'formChecks'])
      if (db[key]) delete db[key][athleteId];
    for (const booking of (db.bookings ?? []).filter((b) => b.athleteId === athleteId)) {
      const slot = (db.slots ?? []).find((s) => s.bookingId === booking.id);
      if (slot) slot.bookingId = null; // free the slot again
    }
    db.bookings = (db.bookings ?? []).filter((b) => b.athleteId !== athleteId);
    db.medicalTests = (db.medicalTests ?? []).filter((t) => t.athleteId !== athleteId);
    if (db.assistant)
      db.assistant.requests = db.assistant.requests.filter((r) => r.athleteId !== athleteId);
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
