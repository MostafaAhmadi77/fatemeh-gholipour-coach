// LEGACY pose numbers + the coach's per-athlete variant defaults.
// The 3D view now uses keyframe clips (rig/); these 11-number poses are still used by the
// camera form check (target angles) and by moves made from video. A pose = 11 numbers:
//   [0] body forward/back   [1] body down   [2] torso bend (°)   [3] arm from shoulder (°)
//   [4] forearm at elbow (°)   [5..7] front leg: hip, knee, ankle (°)   [8..10] back leg (°)
import { BUILT_IN_POSES } from './movePoses';

export const DEG = Math.PI / 180;

const JOINT_LIMITS = [
  [-40, 40],
  [-10, 45],
  [-140, 100],
  [-185, 110],
  [-165, 10],
  [-140, 95],
  [0, 155],
  [-75, 45],
  [-140, 95],
  [0, 155],
  [-75, 45],
];

const STANDING_POSE = [0, 0, 0, 0, 0, -1.3, 2.6, -1.3, -1.3, 2.6, -1.3];

// Coach's per-athlete tuning. depth/stance are ratios, torso/knee/arm/toe are degrees,
// down/hold/up are seconds, az/el is the camera angle.
export const DEFAULT_VARIANT = {
  depth: 1,
  torso: 0,
  knee: 0,
  arm: 0,
  stance: 1,
  toe: 8,
  down: 1.2,
  hold: 0.3,
  up: 1.2,
  az: 40,
  el: 12,
  note: '',
};

export const withDefaults = (variant) => ({ ...DEFAULT_VARIANT, ...(variant ?? {}) });

export const clampPose = (pose) =>
  pose.map((value, i) => Math.max(JOINT_LIMITS[i][0], Math.min(JOINT_LIMITS[i][1], value)));

/** Legacy [start, end] poses of a move (saved pose > built-in pose > standing). */
export function posesForMove(move) {
  return move?.pose ?? BUILT_IN_POSES[move?.id] ?? [[...STANDING_POSE], [...STANDING_POSE]];
}

/** Applies depth + torso/knee/arm offsets to the legacy end pose (form check targets). */
export function applyVariant([start, end], variant) {
  const tuned = end.map((value, i) => start[i] + (value - start[i]) * variant.depth);
  tuned[2] += variant.torso;
  tuned[6] += variant.knee;
  tuned[9] += variant.knee;
  tuned[3] += variant.arm;
  return [start, tuned];
}
