// The 8 ready-made exercises. Their 3D poses live in the client (features/three/movePoses.js),
// matched by `id`. Custom moves made in the coach's 3D studio are stored in db.customMoves.
const MOVES_WITH_DUMBBELLS = new Set(['shoulder-press', 'bicep-curl', 'deadlift', 'lunge']);

export const builtInMoves = [
  {
    id: 'squat',
    name: 'اسکات',
    muscle: 'ران و باسن',
    cue: 'سینه بالا، زانو هم‌جهت پنجه؛ تا موازی پایین برو و از پاشنه بلند شو.',
  },
  {
    id: 'lunge',
    name: 'لانج',
    muscle: 'ران و باسن',
    cue: 'قدم بلند، تنه صاف؛ زانوی عقب تا نزدیک زمین پایین بیاید.',
  },
  {
    id: 'hip-thrust',
    name: 'هیپ تراست',
    muscle: 'باسن',
    cue: 'کتف روی نیمکت، چانه پایین؛ بالا که رسیدی باسن را یک ثانیه منقبض کن.',
  },
  {
    id: 'deadlift',
    name: 'ددلیفت رومانیایی',
    muscle: 'همسترینگ و باسن',
    cue: 'زانو کمی خم، لگن به عقب؛ کمر صاف و وزنه نزدیک پا.',
  },
  {
    id: 'shoulder-press',
    name: 'پرس سرشانه',
    muscle: 'سرشانه',
    cue: 'شکم سفت، دنده‌ها پایین؛ دمبل را مستقیم بالای سر برسان.',
  },
  {
    id: 'bicep-curl',
    name: 'جلو بازو',
    muscle: 'جلو بازو',
    cue: 'آرنج کنار بدن ثابت؛ آهسته پایین بیاور، تاب نده.',
  },
  {
    id: 'plank',
    name: 'پلانک',
    muscle: 'میان‌تنه',
    cue: 'آرنج زیر شانه، بدن یک خط صاف؛ باسن نه بالا نه پایین.',
  },
  {
    id: 'glute-bridge',
    name: 'پل باسن',
    muscle: 'باسن',
    cue: 'کف پا روی زمین، از پاشنه فشار بده؛ لگن را تا خط صاف بالا ببر.',
  },
].map((move) => ({ ...move, dumbbells: MOVES_WITH_DUMBBELLS.has(move.id) }));
