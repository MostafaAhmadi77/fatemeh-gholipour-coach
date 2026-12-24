// Athletes (students) of the coach: profile, program type, dashboard modules, password, weights.
import { getDb, updateDb } from '../data/store.js';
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

/** Coach edits: name, programTypeId, modules. */
export function updateAthlete(athleteId, changes) {
  return updateDb((db) => {
    const athlete = findAthlete(db, athleteId);
    if (changes.name) athlete.name = changes.name;
    if (changes.programTypeId) athlete.programTypeId = changes.programTypeId;
    if (Array.isArray(changes.modules)) athlete.modules = changes.modules;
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
    athlete.weights.push({ date: new Date().toISOString().slice(0, 10), kg });
    athlete.startWeight ??= kg;
    return toPublic(athlete);
  });
}

// eslint-disable-next-line no-unused-vars
export const getCoachProfile = () => (({ passwordHash, ...coach }) => coach)(getDb().coach);
