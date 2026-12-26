// Defensive normalizing of the assistant result ({ analysis, program, changes }), whatever the model
// returned, plus conversion of an assistant program into the regular athlete program model.
import { WEEK_DAYS } from '../../utils/weekDays.js';

const str = (value, fallback = '') =>
  typeof value === 'string' ? value.trim() : value == null ? fallback : String(value).trim();
const list = (value) => (Array.isArray(value) ? value : []);
const int = (value, fallback, min, max) => {
  const n = parseInt(
    String(value ?? '').replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)),
    10,
  );
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};

/** Persian text key for fuzzy name matching (ي/ك, zero-width joiners, spaces). */
export const textKey = (text) =>
  str(text)
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\u200c\s\-_()،,.]/g, '')
    .toLowerCase();

/** Finds the library move for an exercise (by id, then by name). Returns the id or null. */
export function matchMoveId(exercise, moves) {
  if (exercise.moveId && moves.some((m) => m.id === exercise.moveId)) return exercise.moveId;
  const key = textKey(exercise.name);
  if (!key) return null;
  const exact = moves.find((m) => textKey(m.name) === key);
  if (exact) return exact.id;
  const partial = moves.find((m) => key.includes(textKey(m.name)) && textKey(m.name).length >= 3);
  return partial?.id ?? null;
}

function normalizeExercise(raw, moves) {
  const exercise = {
    name: str(raw?.name || raw?.exercise, 'حرکت'),
    moveId: raw?.moveId ? str(raw.moveId) : null,
    sets: int(raw?.sets, 3, 1, 10),
    reps: str(raw?.reps, '12') || '12',
    restSec: int(raw?.restSec ?? raw?.rest, 60, 0, 600),
    tempo: str(raw?.tempo),
    note: str(raw?.note || raw?.notes),
  };
  exercise.moveId = matchMoveId(exercise, moves);
  return exercise;
}

const normalizeItem = (raw) => ({
  name: str(raw?.name || raw?.exercise || raw, ''),
  dose: str(
    raw?.dose ||
      raw?.duration ||
      [raw?.sets && `${raw.sets} ست`, raw?.reps].filter(Boolean).join(' × '),
  ),
  note: str(raw?.note || raw?.target || raw?.reason),
});

export function normalizeProgram(raw, moves) {
  const days = list(raw?.days)
    .map((day, index) => ({
      day: WEEK_DAYS.includes(str(day?.day)) ? str(day.day) : WEEK_DAYS[(index * 2) % 7],
      focus: str(day?.focus),
      exercises: list(day?.exercises).map((ex) => normalizeExercise(ex, moves)),
    }))
    .filter((day) => day.exercises.length);
  return {
    title: str(raw?.title, 'برنامه تمرینی') || 'برنامه تمرینی',
    summary: str(raw?.summary),
    weeks: int(raw?.weeks, 4, 1, 16),
    split: str(raw?.split),
    warmup: list(raw?.warmup)
      .map(normalizeItem)
      .filter((i) => i.name),
    correctives: list(raw?.correctives)
      .map(normalizeItem)
      .filter((i) => i.name),
    progression: list(raw?.progression)
      .map((p) => ({ week: str(p?.week || p?.weeks), text: str(p?.text || p?.plan || p) }))
      .filter((p) => p.text),
    cooldown: str(raw?.cooldown),
    days,
  };
}

export function normalizeAnalysis(raw) {
  return {
    bodyType: str(raw?.bodyType),
    posture: list(raw?.posture).map((p) => ({
      issue: str(p?.issue || p),
      severity: str(p?.severity),
      evidence: str(p?.evidence),
    })),
    asymmetries: list(raw?.asymmetries)
      .map((a) => str(a?.text || a))
      .filter(Boolean),
    fatDistribution: str(raw?.fatDistribution),
    muscleDevelopment: str(raw?.muscleDevelopment),
    photoQuality: str(raw?.photoQuality),
    recommendations: list(raw?.recommendations)
      .map((r) => str(r?.text || r))
      .filter(Boolean),
    disclaimer:
      str(raw?.disclaimer) ||
      'این تحلیل یک برآورد تصویری است و جایگزین معاینه پزشکی یا فیزیوتراپی نیست.',
  };
}

export function normalizeResult(raw, moves) {
  const program = normalizeProgram(raw?.program ?? raw, moves);
  if (!program.days.length) throw new Error('برنامه بدون روز تمرینی برگشت');
  return {
    analysis: normalizeAnalysis(raw?.analysis),
    program,
    changes: list(raw?.changes)
      .map((c) => ({ change: str(c?.change || c), reason: str(c?.reason) }))
      .filter((c) => c.change),
  };
}

/** Assistant program -> the program model the athlete dashboard already shows (programs.service). */
export function toAthleteProgram(program) {
  return {
    title: program.title,
    note: [program.summary, program.split && `تقسیم‌بندی: ${program.split}`]
      .filter(Boolean)
      .join('\n'),
    days: program.days.map((day) => ({
      day: day.day,
      focus: day.focus,
      exercises: day.exercises.map((ex) => ({
        moveId: ex.moveId || ex.name, // unknown moves fall back to showing their name
        name: ex.name,
        sets: ex.sets,
        reps: ex.reps,
        restSec: ex.restSec,
        ...(ex.tempo && { tempo: ex.tempo }),
        ...(ex.note && { note: ex.note }),
      })),
    })),
    extras: {
      weeks: program.weeks,
      warmup: program.warmup,
      correctives: program.correctives,
      progression: program.progression,
      cooldown: program.cooldown,
    },
  };
}
