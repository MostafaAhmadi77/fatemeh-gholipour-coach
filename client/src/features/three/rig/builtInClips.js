// The 8 built-in moves as keyframe clips (matched to the library by move id).
// Each is [start, end] and plays start -> end -> start. Poses live in poseLibrary.js.
import * as P from './poseLibrary';

const two = (a, b, props = {}, holdEnd = 0.3) => ({
  frames: [
    { pose: a, hold: 0.35 },
    { pose: b, hold: holdEnd },
  ],
  props,
});

export const BUILT_IN_CLIPS = {
  squat: two(P.STAND, P.SQUAT),
  lunge: two(P.LUNGE_TOP, P.LUNGE, { equipment: 'dumbbells' }),
  deadlift: two(P.STAND, P.RDL, { equipment: 'dumbbells' }),
  'shoulder-press': two(P.PRESS_START, P.PRESS_END, { equipment: 'dumbbells' }),
  'bicep-curl': two(P.STAND, P.CURL_END, { equipment: 'dumbbells' }),
  'hip-thrust': two(P.HT_DOWN, P.HT_UP, { bench: true }, 0.8),
  'glute-bridge': two(P.BRIDGE_DOWN, P.BRIDGE_UP, { mat: true }, 0.8),
  plank: two(P.PLANK, P.PLANK2, { mat: true }, 1.5),
};
