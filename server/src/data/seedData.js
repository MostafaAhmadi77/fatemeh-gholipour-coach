// Demo data written to db.json the first time the server starts (or with `npm run reset-data`).
// Demo logins:  coach 09120000000  ·  athlete 09121234567  ·  OTP: any 5 digits.
const DAY_MS = 86_400_000;
const HOUR_MS = 3_600_000;

const iso = (time) => new Date(time).toISOString();

// Builds a weight history ending today, one entry every `gapDays` days.
function weightHistory(kilos, gapDays, now) {
  return kilos.map((kg, index) => ({
    date: iso(now - (kilos.length - 1 - index) * gapDays * DAY_MS).slice(0, 10),
    kg,
  }));
}

export const DEMO_COACH_PHONE = '09120000000';

export function createSeedData(now = Date.now()) {
  return {
    version: 1,
    coach: {
      id: 'c1',
      name: 'سارا احمدی',
      phone: DEMO_COACH_PHONE,
      specialty: 'مربی بدنسازی و فیتنس بانوان',
      city: 'اصفهان',
      bio: 'مربی رسمی بدنسازی و فیتنس با سال‌ها تجربه در باشگاه‌های بانوان. تمرکزم روی چربی‌سوزی، فرم‌دهی و افزایش قدرت است؛ با برنامه‌ای که با بدن و زندگی تو جور باشد.',
    },
    athletes: [
      {
        id: 'a1',
        name: 'مریم',
        phone: '09121234567',
        goal: 'کاهش وزن',
        startWeight: 66,
        joinedAt: iso(now - 40 * DAY_MS),
        weights: weightHistory([66, 65.2, 64.5, 63.8, 63.1, 62.4], 7, now),
      },
      {
        id: 'a2',
        name: 'نگار',
        phone: '09359876543',
        goal: 'فرم‌دهی',
        startWeight: 58,
        joinedAt: iso(now - 35 * DAY_MS),
        weights: weightHistory([58, 57.6, 57.8, 57.3], 10, now),
      },
      {
        id: 'a3',
        name: 'الهام',
        phone: '09191112233',
        goal: 'قدرت',
        startWeight: 70,
        joinedAt: iso(now - 30 * DAY_MS),
        weights: weightHistory([70, 70.4, 71], 14, now),
      },
    ],
    // programs[athleteId] = the program currently assigned to that athlete
    programs: {
      a1: {
        id: 'p1',
        title: 'برنامه کاهش وزن · ماه اول',
        note: 'قبل از هر جلسه ۱۰ دقیقه گرم کردن. آب زیاد بخور 💧',
        sentAt: iso(now - 2 * DAY_MS),
        days: [
          {
            day: 'شنبه',
            exercises: [
              { moveId: 'squat', sets: 4, reps: '12', restSec: 60 },
              { moveId: 'lunge', sets: 3, reps: '10', restSec: 60 },
              { moveId: 'plank', sets: 3, reps: '40 ثانیه', restSec: 45 },
            ],
          },
          {
            day: 'دوشنبه',
            exercises: [
              { moveId: 'shoulder-press', sets: 3, reps: '12', restSec: 60 },
              { moveId: 'bicep-curl', sets: 3, reps: '12', restSec: 45 },
              { moveId: 'glute-bridge', sets: 3, reps: '15', restSec: 45 },
            ],
          },
          {
            day: 'چهارشنبه',
            exercises: [
              { moveId: 'deadlift', sets: 4, reps: '10', restSec: 90 },
              { moveId: 'hip-thrust', sets: 4, reps: '12', restSec: 75 },
              { moveId: 'plank', sets: 3, reps: '45 ثانیه', restSec: 45 },
            ],
          },
        ],
      },
    },
    // chats[athleteId] = messages between the coach and that athlete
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
          text: 'مرسی سارا جون! امروز اسکات رو با ۱۲ کیلو زدم 🙌',
          time: iso(now - 5 * HOUR_MS),
        },
        { id: 'm3', from: 'athlete', text: 'وزنم رسید به ۶۲٫۴', time: iso(now - 4 * HOUR_MS) },
      ],
      a2: [
        {
          id: 'm4',
          from: 'athlete',
          text: 'سلام، برای فرم‌دهی پایین‌تنه چی پیشنهاد می‌کنی؟',
          time: iso(now - DAY_MS),
        },
        {
          id: 'm5',
          from: 'coach',
          text: 'سلام نگار جان، این هفته برنامه‌ت رو می‌فرستم.',
          time: iso(now - 20 * HOUR_MS),
        },
      ],
    },
    // coachSeen[athleteId] = last time the coach opened that chat (for unread counts)
    coachSeen: {},
    // moves the coach built in the 3D studio
    customMoves: [],
    // variants[athleteId][moveId] = coach's per-athlete tuning of a 3D move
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
        },
      },
    },
    // formChecks[athleteId] = camera form-check reports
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
    // messages sent from the public contact form
    contactRequests: [],
  };
}
