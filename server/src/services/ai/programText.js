// Turns programs into short readable text (for prompts, few-shot examples and the style-guide summary)
// and parses a coach's free-text draft into days/exercises (used by demo mode).
import { WEEK_DAYS } from '../../utils/weekDays.js';

const toEnglishDigits = (s) =>
  String(s ?? '')
    .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));

/** Assistant program (or athlete program) -> text. `nameOf(ex)` resolves names for library moves. */
export function programToText(program, nameOf = (ex) => ex.name || ex.moveId) {
  if (!program) return '';
  const lines = [`عنوان: ${program.title}`];
  if (program.split) lines.push(`تقسیم‌بندی: ${program.split}`);
  if (program.warmup?.length)
    lines.push(`گرم کردن: ${program.warmup.map((w) => `${w.name} ${w.dose}`).join('، ')}`);
  for (const day of program.days ?? []) {
    lines.push(`${day.day}${day.focus ? ` (${day.focus})` : ''}:`);
    for (const ex of day.exercises ?? []) {
      const extra = [ex.tempo && `تمپو ${ex.tempo}`, ex.note].filter(Boolean).join('، ');
      lines.push(
        `- ${nameOf(ex)}: ${ex.sets}×${ex.reps}، استراحت ${ex.restSec}ث${extra ? `، ${extra}` : ''}`,
      );
    }
  }
  if (program.correctives?.length)
    lines.push(`اصلاحی: ${program.correctives.map((c) => `${c.name} ${c.dose}`).join('، ')}`);
  if (program.progression?.length)
    lines.push(
      `پیشرفت: ${program.progression.map((p) => `هفته ${p.week}: ${p.text}`).join(' | ')}`,
    );
  return lines.join('\n');
}

/**
 * Best-effort parse of a coach draft like:
 *   شنبه: اسکات ۴×۱۲، لانج ۳×۱۰
 *   - پلانک 3x40 ثانیه
 * Returns [{ day, exercises: [{ name, sets, reps, restSec }] }].
 */
export function parseDraftText(text) {
  const days = [];
  let current = null;
  // Days may be on separate lines or on one line separated by «؛» or « / ».
  for (const rawLine of String(text ?? '').split(/\n|؛|\s\/\s|\s\|\s/)) {
    const line = rawLine.trim();
    if (!line) continue;
    const dayName = WEEK_DAYS.find((d) => line.startsWith(d) || line.includes(`روز ${d}`));
    let rest = line;
    if (dayName) {
      current = { day: dayName, exercises: [] };
      days.push(current);
      rest = line.slice(line.indexOf(dayName) + dayName.length).replace(/^[\s:：\-–]+/, '');
    }
    for (const part of rest.split(/[،,]/)) {
      const exercise = parseExercise(part);
      if (!exercise) continue;
      if (!current) {
        current = { day: WEEK_DAYS[0], exercises: [] };
        days.push(current);
      }
      current.exercises.push(exercise);
    }
  }
  return days.filter((d) => d.exercises.length);
}

function parseExercise(part) {
  const clean = part.replace(/^[\s\-•*\d.)]+(?=\D)/, '').trim();
  if (clean.length < 2) return null;
  const latin = toEnglishDigits(clean);
  const match = latin.match(/(\d+)\s*[x×*]\s*(\d+(?:\s*-\s*\d+)?)(\s*ثانیه)?/i);
  const setsWord = latin.match(/(\d+)\s*ست/);
  const repsWord = latin.match(/(\d+(?:\s*-\s*\d+)?)\s*تکرار/);
  const minutes = !match && latin.match(/(\d+)\s*دقیقه/); // «دویدن ۳۰ دقیقه» = 1 × 30 min
  const name = clean
    .replace(/[\d۰-۹٠-٩]+\s*[x×*]\s*[\d۰-۹٠-٩]+(\s*-\s*[\d۰-۹٠-٩]+)?(\s*ثانیه)?/i, '')
    .replace(/[\d۰-۹٠-٩]+\s*(ست|تکرار|دقیقه)/g, '')
    .replace(/[:：\-–]+$/, '')
    .trim();
  if (!name || name.length < 2) return null;
  return {
    name,
    sets: minutes ? 1 : Number(match?.[1] ?? setsWord?.[1] ?? 3),
    reps: match
      ? `${match[2].replace(/\s/g, '')}${match[3] ? ' ثانیه' : ''}`
      : minutes
        ? `${minutes[1]} دقیقه`
        : (repsWord?.[1] ?? '12'),
    restSec: 60,
  };
}
