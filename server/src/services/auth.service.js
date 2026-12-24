// Phone + password login and athlete sign-up. Passwords are stored as bcrypt hashes only.
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { getDb, updateDb } from '../data/store.js';
import { createId } from '../utils/createId.js';
import { badRequest, unauthorized } from '../utils/HttpError.js';
import { checkPassword, hashPassword } from '../utils/password.js';

const WRONG_LOGIN = 'شماره موبایل یا رمز عبور اشتباه است.';
const DEFAULT_PROGRAM_TYPE = 'weight-loss';

function signSession(session) {
  const token = jwt.sign(session, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
  return { token, session };
}

const athleteSession = (athlete) =>
  signSession({
    role: 'athlete',
    userId: `u-${athlete.id}`,
    athleteId: athlete.id,
    name: athlete.name,
  });

/** role = 'coach' | 'athlete' — which login page the request came from. */
export function login({ phone, password, role }) {
  const db = getDb();

  if (phone === db.coach.phone) {
    if (role !== 'coach') throw badRequest('این شماره مربی است؛ از صفحه «ورود مربی» وارد شوید.');
    if (!checkPassword(password, db.coach.passwordHash)) throw unauthorized(WRONG_LOGIN);
    return signSession({ role: 'coach', userId: 'u-coach', name: db.coach.name });
  }
  if (role === 'coach') throw unauthorized(WRONG_LOGIN);

  const athlete = db.athletes.find((a) => a.phone === phone);
  if (!athlete || !checkPassword(password, athlete.passwordHash)) throw unauthorized(WRONG_LOGIN);
  return athleteSession(athlete);
}

/** New athlete account. Their dashboard modules come from the chosen program type. */
export function signup({ name, phone, password, programTypeId, weightKg }) {
  const db = getDb();
  if (phone === db.coach.phone || db.athletes.some((a) => a.phone === phone)) {
    throw badRequest('با این شماره قبلاً ثبت‌نام شده؛ وارد شوید.');
  }
  const programType =
    db.catalog.programTypes.find((p) => p.id === programTypeId) ??
    db.catalog.programTypes.find((p) => p.id === DEFAULT_PROGRAM_TYPE) ??
    db.catalog.programTypes[0];

  const today = new Date().toISOString();
  const athlete = {
    id: createId('a'),
    name,
    phone,
    passwordHash: hashPassword(password),
    programTypeId: programType?.id ?? null,
    modules: programType?.modules ?? ['workout', 'progress', 'chat'],
    startWeight: weightKg || null,
    joinedAt: today,
    weights: weightKg ? [{ date: today.slice(0, 10), kg: weightKg }] : [],
  };
  updateDb((data) => data.athletes.push(athlete));
  return athleteSession(athlete);
}
