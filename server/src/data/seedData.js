// Demo data written to db.json the first time the server starts (or with `npm run reset-data`).
// Demo logins (phone / password):
//   coach   09120000000 / coach1234      (login at /coach/login)
//   athletes 09121234567, 09359876543, 09191112233, 09124445566 / athlete1234
import { hashPassword } from '../utils/password.js';
import { addDays, tehranNow, weekDay } from '../utils/tehranTime.js';
import { assessments, courses, programTypes } from './catalogDefaults.js';
import { seedNutrition, seedPrograms } from './seedPlans.js';

export const DB_VERSION = 2;
export const DEMO_COACH_PHONE = '09120000000';
const DEMO_COACH_PASSWORD = 'coach1234';
const DEMO_ATHLETE_PASSWORD = 'athlete1234';

const DAY_MS = 86_400_000;
const HOUR_MS = 3_600_000;
const iso = (time) => new Date(time).toISOString();
const modulesOf = (programTypeId) => programTypes.find((p) => p.id === programTypeId).modules;

// Builds a weight history ending today, one entry every `gapDays` days.
function weightHistory(kilos, gapDays, now) {
  return kilos.map((kg, index) => ({
    date: iso(now - (kilos.length - 1 - index) * gapDays * DAY_MS).slice(0, 10),
    kg,
  }));
}

// Demo heights (cm), also back-filled into older databases by upgradeData().
const SEED_HEIGHTS = { a1: 163, a2: 158, a3: 168, a4: 165 };

function athlete(id, name, phone, programTypeId, kilos, gapDays, joinedDaysAgo, passwordHash, now) {
  return {
    id,
    name,
    phone,
    passwordHash,
    programTypeId,
    heightCm: SEED_HEIGHTS[id] ?? null,
    modules: modulesOf(programTypeId),
    startWeight: kilos[0],
    joinedAt: iso(now - joinedDaysAgo * DAY_MS),
    weights: weightHistory(kilos, gapDays, now),
  };
}

// Open slots for the next 14 days (no Fridays), four times a day.
function seedSlots() {
  const today = tehranNow().slice(0, 10);
  const slots = [];
  for (let offset = 1; offset <= 14; offset++) {
    const date = addDays(today, offset);
    if (weekDay(date) === 5) continue; // Friday off
    for (const time of ['10:00', '11:30', '17:00', '18:30']) {
      slots.push({ id: `s-${date}-${time.replace(':', '')}`, date, time, bookingId: null });
    }
  }
  return slots;
}

function seedBookings(slots, now) {
  const bookings = [
    {
      id: 'b1',
      slotId: slots[1].id,
      assessmentId: 'body-composition',
      athleteId: 'a1',
      name: 'مریم',
      phone: '09121234567',
      note: 'آنالیز ماهانه',
      status: 'confirmed',
      createdAt: iso(now - 2 * DAY_MS),
    },
    {
      id: 'b2',
      slotId: slots[6].id,
      assessmentId: 'posture',
      athleteId: null,
      name: 'شیوا کریمی',
      phone: '09351231234',
      note: 'درد گردن پشت میز',
      status: 'pending',
      createdAt: iso(now - 5 * HOUR_MS),
    },
  ];
  for (const booking of bookings) slots.find((s) => s.id === booking.slotId).bookingId = booking.id;
  return bookings;
}

export function createSeedData(now = Date.now()) {
  const athletePassword = hashPassword(DEMO_ATHLETE_PASSWORD);
  const slots = seedSlots();

  return {
    version: DB_VERSION,
    coach: {
      id: 'c1',
      name: 'فاطمه قلی‌پور',
      phone: DEMO_COACH_PHONE,
      passwordHash: hashPassword(DEMO_COACH_PASSWORD),
      specialty: 'مربی بدنسازی، فیتنس و حرکات اصلاحی بانوان',
    },
    athletes: [
      athlete(
        'a1',
        'مریم',
        '09121234567',
        'weight-loss',
        [66, 65.2, 64.5, 63.8, 63.1, 62.4],
        7,
        40,
        athletePassword,
        now,
      ),
      athlete(
        'a2',
        'نگار',
        '09359876543',
        'home-workout',
        [58, 57.6, 57.8, 57.3],
        10,
        35,
        athletePassword,
        now,
      ),
      athlete(
        'a3',
        'الهام',
        '09191112233',
        'muscle-gain',
        [56, 56.4, 57, 57.5],
        10,
        30,
        athletePassword,
        now,
      ),
      athlete(
        'a4',
        'سمیرا',
        '09124445566',
        'postpartum',
        [72, 71.1, 70.4],
        14,
        28,
        athletePassword,
        now,
      ),
    ],
    // editable copy of the public catalog (coach edits it from her dashboard)
    catalog: { courses, programTypes, assessments },
    programs: seedPrograms(now), // programs[athleteId]
    nutrition: seedNutrition(now), // nutrition[athleteId]
    slots,
    bookings: seedBookings(slots, now),
    chats: {
      a1: [
        {
          id: 'm1',
          from: 'coach',
          text: 'برنامه جدید برات ارسال شد 💪',
          time: iso(now - 2 * DAY_MS),
        },
        {
          id: 'm2',
          from: 'athlete',
          text: 'مرسی فاطمه جون! امروز اسکات رو با ۱۲ کیلو زدم 🙌',
          time: iso(now - 5 * HOUR_MS),
        },
        { id: 'm3', from: 'athlete', text: 'وزنم رسید به ۶۲٫۴', time: iso(now - 4 * HOUR_MS) },
      ],
      a2: [
        {
          id: 'm4',
          from: 'athlete',
          text: 'سلام، توی خونه فقط دو تا دمبل ۳ کیلویی دارم، کافیه؟',
          time: iso(now - DAY_MS),
        },
        {
          id: 'm5',
          from: 'coach',
          text: 'سلام نگار جان، کاملاً کافیه؛ برنامه‌ت رو با همین‌ها نوشتم.',
          time: iso(now - 20 * HOUR_MS),
        },
      ],
      a4: [
        {
          id: 'm6',
          from: 'coach',
          text: 'سمیرا جان این هفته فقط تمرین‌های تنفس و کف لگن، عجله نکن 🌸',
          time: iso(now - 3 * DAY_MS),
        },
      ],
    },
    coachSeen: {}, // coachSeen[athleteId] = last time the coach opened that chat
    customMoves: [], // moves the coach built in the 3D studio
    medicalTests: [], // athletes' uploaded blood tests etc. (see medicalTests.service.js)
    // variants[athleteId][moveId] = coach's per-athlete tuning of a 3D move ("sent" to that athlete)
    variants: {
      a1: {
        squat: {
          depth: 0.85,
          torso: 4,
          knee: 0,
          arm: 0,
          stance: 1.1,
          toe: 12,
          down: 2,
          hold: 0.5,
          up: 1.2,
          az: 40,
          el: 12,
          note: 'فعلاً تا ۸۵٪ پایین برو؛ زانو هم‌جهت پنجه.',
          sentAt: iso(now - 3 * DAY_MS),
        },
      },
    },
    formChecks: {
      a1: [
        {
          id: 'f1',
          moveId: 'squat',
          moveName: 'اسکات',
          reps: 12,
          unit: 'rep',
          target: '12',
          score: 84,
          issues: ['کمرت رو صاف نگه دار؛ سینه بالا'],
          counts: { 'کمرت رو صاف نگه دار؛ سینه بالا': 2 },
          at: iso(now - DAY_MS),
          secs: 48,
        },
      ],
    },
  };
}

/** Adds fields introduced after DB_VERSION 2 to an older saved database (no reset needed). */
export function upgradeData(db) {
  db.medicalTests ??= [];
  for (const a of db.athletes)
    if (a.heightCm === undefined) a.heightCm = SEED_HEIGHTS[a.id] ?? null;
  return db;
}
