// Phone + one-time-code login. In demo mode any 5-digit code works (no SMS provider).
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { getDb, updateDb } from '../data/store.js';
import { createId } from '../utils/createId.js';
import { badRequest } from '../utils/HttpError.js';

const OTP_EXPIRES_IN_SECONDS = 120;

export function requestOtp() {
  // A real app would send an SMS here.
  return {
    expiresIn: OTP_EXPIRES_IN_SECONDS,
    demoHint: env.demoOtp ? 'نسخه نمایشی: هر کد ۵ رقمی قبول است (مثلاً ۱۲۳۴۵)' : undefined,
  };
}

function signSession(session) {
  const token = jwt.sign(session, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
  return { token, session };
}

/**
 * Checks the code and logs the user in.
 * - coach phone        -> coach session
 * - known athlete      -> athlete session
 * - unknown + signup   -> creates the athlete, then logs in
 * - unknown, no signup -> { needsSignup: true }
 */
export function verifyOtp({ phone, code, signup }) {
  if (!/^\d{5}$/.test(code)) throw badRequest('کد ۵ رقمی را کامل وارد کنید.');

  const db = getDb();
  if (phone === db.coach.phone) {
    return signSession({ role: 'coach', userId: 'u-coach', name: db.coach.name });
  }

  let athlete = db.athletes.find((a) => a.phone === phone);
  if (!athlete) {
    if (!signup) return { needsSignup: true };
    athlete = createAthlete({ phone, ...signup });
  }

  return signSession({
    role: 'athlete',
    userId: `u-${athlete.id}`,
    athleteId: athlete.id,
    name: athlete.name,
  });
}

function createAthlete({ phone, name, goal, weightKg }) {
  const today = new Date().toISOString();
  const athlete = {
    id: createId('a'),
    name,
    phone,
    goal,
    startWeight: weightKg,
    joinedAt: today,
    weights: [{ date: today.slice(0, 10), kg: weightKg }],
  };
  return updateDb((db) => {
    db.athletes.push(athlete);
    return athlete;
  });
}
