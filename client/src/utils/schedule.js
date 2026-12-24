// Finds today's (or the next) training day in a program.
import { WEEK_DAYS, weekDayName } from './dates';

/** Returns { day, index, isToday } or null when the program is empty. */
export function nextWorkout(program, date = new Date()) {
  if (!program?.days?.length) return null;
  const todayName = weekDayName(date);
  const todayIndex = WEEK_DAYS.indexOf(todayName);

  const todayPos = program.days.findIndex((d) => d.day === todayName);
  if (todayPos >= 0) return { day: program.days[todayPos], index: todayPos, isToday: true };

  for (let offset = 1; offset <= 7; offset++) {
    const name = WEEK_DAYS[(todayIndex + offset) % 7];
    const index = program.days.findIndex((d) => d.day === name);
    if (index >= 0) return { day: program.days[index], index, isToday: false };
  }
  return { day: program.days[0], index: 0, isToday: false };
}

/** Total number of sets in one training day. */
export const totalSets = (day) => day.exercises.reduce((sum, ex) => sum + (ex.sets || 0), 0);
