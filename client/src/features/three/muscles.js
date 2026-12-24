// Muscle groups highlighted on the realistic model, and which ones each move works (0..1).
export const MUSCLE_LABELS = {
  quads: 'چهارسر ران',
  hams: 'همسترینگ (پشت ران)',
  glutes: 'باسن',
  calves: 'ساق پا',
  delts: 'سرشانه',
  biceps: 'جلو بازو',
  triceps: 'پشت بازو',
  core: 'شکم و میان‌تنه',
  lowback: 'فیله کمر',
  chest: 'سینه',
  back: 'پشت و زیربغل',
};

export const MUSCLE_KEYS = Object.keys(MUSCLE_LABELS);

const BUILT_IN_MUSCLES = {
  squat: { quads: 1, glutes: 0.8 },
  lunge: { quads: 1, glutes: 0.9 },
  'hip-thrust': { glutes: 1, hams: 0.45 },
  deadlift: { hams: 1, glutes: 0.8, lowback: 0.55 },
  'shoulder-press': { delts: 1, triceps: 0.6 },
  'bicep-curl': { biceps: 1 },
  plank: { core: 1, delts: 0.35 },
  'glute-bridge': { glutes: 1, hams: 0.55 },
};

/** Guesses muscles from Persian text like "ران و باسن" (used for custom moves). */
export function musclesFromText(text = '') {
  const found = {};
  if (/باسن/.test(text)) found.glutes = 1;
  if (/همسترینگ|پشت ران/.test(text)) found.hams = 1;
  if (/ران|اسکات|لانج|چهارسر/.test(text.replace(/پشت ران/g, ''))) found.quads = 1;
  if (/شانه/.test(text)) found.delts = 1;
  if (/جلو ?بازو/.test(text)) found.biceps = 1;
  if (/پشت ?بازو/.test(text)) found.triceps = 1;
  if (/شکم|میان[‌ ]?تنه|پهلو|کور/.test(text)) found.core = 1;
  if (/کمر/.test(text)) found.lowback = 1;
  if (/سینه/.test(text)) found.chest = 1;
  if (/زیربغل|پشت(?! ران| ?بازو)/.test(text)) found.back = 1;
  if (/ساق/.test(text)) found.calves = 1;
  return Object.keys(found).length ? found : null;
}

/** Muscles a move works: chosen in the Pose Studio > built-in list > guessed from its text. */
export const musclesForMove = (move) =>
  (move.muscles && Object.keys(move.muscles).length ? move.muscles : null) ??
  BUILT_IN_MUSCLES[move.id] ??
  musclesFromText(`${move.muscle ?? ''} ${move.name ?? ''}`);
