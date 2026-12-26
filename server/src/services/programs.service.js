// Workout programs the coach writes for each athlete, plus "today's workout" for the athlete panel.
import { getDb, updateDb } from '../data/store.js';
import { createId } from '../utils/createId.js';
import { WEEK_DAYS, persianDayName } from '../utils/weekDays.js';
import { getAthlete } from './athletes.service.js';

export const getProgram = (athleteId) => getDb().programs[athleteId] ?? null;

/** Saves the program and posts an automatic chat message to the athlete. */
export function sendProgram(athleteId, { title, note, days, extras, source }) {
  getAthlete(athleteId); // throws 404 for unknown athletes
  const program = {
    id: createId('p'),
    title,
    note: note ?? '',
    days,
    // optional: warm-up / correctives / progression written by the AI assistant (shown on the athlete page)
    ...(extras && { extras }),
    ...(source && { source }),
    sentAt: new Date().toISOString(),
  };

  return updateDb((db) => {
    db.programs[athleteId] = program;
    db.chats[athleteId] ??= [];
    db.chats[athleteId].push({
      id: createId('m'),
      from: 'coach',
      text: `برنامه «${program.title}» برات ارسال شد 💪`,
      time: program.sentAt,
    });
    return program;
  });
}

/**
 * Today's workout if today is a training day, otherwise the next training day.
 * Returns { day, index, isToday } or null when there is no program.
 */
export function getNextWorkout(program, date = new Date()) {
  if (!program?.days?.length) return null;
  const todayName = persianDayName(date);
  const todayIndex = WEEK_DAYS.indexOf(todayName);

  const todayDay = program.days.findIndex((d) => d.day === todayName);
  if (todayDay >= 0) return { day: program.days[todayDay], index: todayDay, isToday: true };

  for (let offset = 1; offset <= 7; offset++) {
    const name = WEEK_DAYS[(todayIndex + offset) % 7];
    const index = program.days.findIndex((d) => d.day === name);
    if (index >= 0) return { day: program.days[index], index, isToday: false };
  }
  return { day: program.days[0], index: 0, isToday: false };
}

export const getTodayWorkout = (athleteId) => getNextWorkout(getProgram(athleteId));
