// Pose numbers and animation math. A pose = 11 numbers:
//   [0] body forward/back (cm)   [1] body down (cm)   [2] torso bend (°)
//   [3] arm from shoulder (°)    [4] forearm at elbow (°)
//   [5..7] front leg: hip, knee, ankle (°)     [8..10] back leg: hip, knee, ankle (°)
import { BUILT_IN_POSES } from './movePoses';

export const UNIT = 0.022; // 1 "cm" of the figure in three.js metres
export const HIP_HEIGHT = 42.5; // standing hip height in figure units
export const CAMERA_TARGET_Y = 0.75; // the camera looks at this height
export const DEG = Math.PI / 180;

export const JOINT_LABELS = [
  'جلو / عقب رفتن بدن',
  'پایین آمدن بدن',
  'خم شدن تنه',
  'بازو (از شانه)',
  'ساعد (آرنج)',
  'ران پای جلو',
  'زانوی پای جلو',
  'مچ پای جلو',
  'ران پای عقب',
  'زانوی پای عقب',
  'مچ پای عقب',
];

// [min, max] for each slider in the studio
export const JOINT_LIMITS = [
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

export const STANDING_POSE = [0, 0, 0, 0, 0, -1.3, 2.6, -1.3, -1.3, 2.6, -1.3];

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

const lerp = (a, b, t) => a + (b - a) * t;
export const lerpPose = (a, b, t) => a.map((value, i) => lerp(value, b[i], t));

export const standingPoses = () => [[...STANDING_POSE], [...STANDING_POSE]];

/** [start, end] poses of a move (custom pose > built-in pose > standing). */
export function posesForMove(move) {
  if (!move) return standingPoses();
  return move.pose ?? BUILT_IN_POSES[move.id] ?? standingPoses();
}

/** Applies depth + torso/knee/arm offsets to the end pose. */
export function applyVariant([start, end], variant) {
  const tuned = end.map((value, i) => start[i] + (value - start[i]) * variant.depth);
  tuned[2] += variant.torso;
  tuned[6] += variant.knee;
  tuned[9] += variant.knee;
  tuned[3] += variant.arm;
  return [start, tuned];
}

/** 0 -> 1 -> 0 progress through one repetition (pause, down, hold, up), eased. */
export function tempoProgress(seconds, variant) {
  const pause = 0.35;
  const cycle = pause + variant.down + variant.hold + variant.up + 0.0001;
  const t = ((seconds % cycle) + cycle) % cycle;

  let progress;
  if (t < pause) progress = 0;
  else if (t < pause + variant.down) progress = (t - pause) / variant.down;
  else if (t < pause + variant.down + variant.hold) progress = 1;
  else progress = 1 - (t - pause - variant.down - variant.hold) / variant.up;

  const clamped = Math.min(Math.max(progress, 0), 1);
  return (1 - Math.cos(Math.PI * clamped)) / 2;
}

/** Plays a recorded frame sequence (moves made from video). */
function sequencePose(seq, seconds, depth = 1) {
  const count = seq.frames.length;
  if (count === 0) return STANDING_POSE;
  if (count === 1) return seq.frames[0];
  const position = (seconds * (seq.fps || 10)) % (count - 1);
  const index = Math.floor(position);
  const frame = lerpPose(seq.frames[index], seq.frames[index + 1], position - index);
  const first = seq.frames[0];
  return frame.map((value, i) => first[i] + (value - first[i]) * depth);
}

/** The pose to show at `seconds` since the animation started. */
export function samplePose(seconds, poses, variant, seq) {
  if (seq && seq.frames.length > 2) return sequencePose(seq, seconds, variant.depth);
  const [start, end] = applyVariant(poses, variant);
  return lerpPose(start, end, tempoProgress(seconds, variant));
}

/** Joint angles shown under the 3D view (knee, hip, torso, elbow). */
export function jointReadout(pose) {
  return {
    knee: Math.round(180 - Math.abs(pose[6])),
    hip: Math.round(180 - Math.abs(pose[2] - pose[5])),
    torso: Math.round(pose[2]),
    elbow: Math.round(180 - Math.abs(pose[4])),
  };
}
