// A move = a CLIP of keyframes. Playback blends keyframe -> keyframe with eased quaternion slerp
// and loops back to the first frame (so a 2-frame move goes start -> end -> start).
//   clip = { frames: [{ pose, hold }], speed, reps, props: { equipment, bench, mat } }
// The coach's per-athlete variant (depth, tempo, …) is applied by applyVariant().
import * as THREE from 'three';
import { clampPose, partRotations, PART_IDS, PARTS } from './joints';
import { PIVOT_NAMES } from './skeleton';

export const EQUIPMENT = ['none', 'dumbbells', 'barbell', 'kettlebell'];
export const DEFAULT_PROPS = { equipment: 'none', bench: false, mat: false };
const BASE_TRANSITION = 1.2; // seconds per keyframe change at speed 1

// Same defaults as poseMath.DEFAULT_VARIANT (kept here so the rig has no legacy imports).
const VARIANT_DEFAULTS = {
  depth: 1,
  torso: 0,
  knee: 0,
  arm: 0,
  stance: 1,
  toe: 8,
  down: 1.2,
  hold: 0.3,
  up: 1.2,
};

export function normalizeClip(clip) {
  const frames = (clip?.frames ?? []).filter((f) => f && f.pose);
  return {
    frames: frames.length
      ? frames.map((f) => ({ pose: clampPose(f.pose), hold: Number(f.hold) || 0 }))
      : [{ pose: {}, hold: 0 }],
    speed: Math.min(3, Math.max(0.25, Number(clip?.speed) || 1)),
    reps: Math.max(1, Math.round(Number(clip?.reps) || 10)),
    props: { ...DEFAULT_PROPS, ...(clip?.props ?? {}) },
    linear: !!clip?.linear,
    fps: clip?.fps,
  };
}

const mapPose = (pose, fn) => {
  const out = {};
  for (const id of PART_IDS) {
    for (const { key } of PARTS[id].sliders) {
      const v = fn(id, key, pose[id]?.[key] ?? 0);
      if (v) (out[id] ??= {})[key] = v;
    }
  }
  return out;
};

const add = (pose, id, key, delta) => {
  if (!delta) return;
  pose[id] = { ...(pose[id] ?? {}), [key]: (pose[id]?.[key] ?? 0) + delta };
};

/** The clip as this athlete should see it (depth, torso/knee/arm offsets, stance, toe-out). */
export function applyVariant(clip, rawVariant) {
  const v = { ...VARIANT_DEFAULTS, ...(rawVariant ?? {}) };
  const first = clip.frames[0].pose;
  const frames = clip.frames.map((frame, index) => {
    let pose =
      index === 0 || v.depth === 1
        ? structuredClone(frame.pose)
        : mapPose(frame.pose, (id, key, value) => {
            const start = first[id]?.[key] ?? 0;
            return start + (value - start) * v.depth;
          });
    if (index > 0) {
      for (const s of ['l', 'r']) {
        add(pose, `${s}Hip`, 'flex', v.torso);
        add(pose, `${s}Knee`, 'bend', v.knee);
        add(pose, `${s}Shoulder`, 'front', v.arm);
      }
      add(pose, 'body', 'pitch', v.torso);
    }
    for (const s of ['l', 'r']) {
      add(pose, `${s}Hip`, 'abd', (v.stance - 1) * 25);
      add(pose, `${s}Hip`, 'rot', v.toe - VARIANT_DEFAULTS.toe);
    }
    pose = clampPose(pose);
    return { ...frame, pose };
  });
  return { ...clip, frames, tempo: { down: v.down, hold: v.hold, up: v.up } };
}

const ease = (t) => (1 - Math.cos(Math.PI * t)) / 2;

/** Precomputes rotations and timing. Returns { rotations[], steps[], total, still }. */
export function buildTimeline(clip) {
  const tempo = clip.tempo ?? { down: 1.2, hold: 0.3, up: 1.2 };
  const n = clip.frames.length;
  const rotations = clip.frames.map((f) => partRotations(f.pose));
  const offsets = clip.frames.map((f) => placeOffset(f.pose));
  const steps = clip.frames.map((frame, i) => {
    if (clip.linear) return { hold: 0, move: 1 / (clip.fps || 10) };
    const isReturn = i === n - 1;
    const move = (BASE_TRANSITION / clip.speed) * ((isReturn ? tempo.up : tempo.down) / 1.2);
    const hold = i === 0 ? Math.max(frame.hold, 0.35) : Math.max(0, frame.hold + tempo.hold - 0.3);
    return { hold, move };
  });
  const total = steps.reduce((sum, s) => sum + s.hold + s.move, 0);
  return { rotations, offsets, steps, total, still: n === 1, linear: clip.linear };
}

/** Fills `out` ({ pivot: Quaternion }) with the pose at `seconds`. Returns the rep number. */
export function sampleTimeline(timeline, seconds, out) {
  const { rotations, offsets, steps, total } = timeline;
  if (timeline.still) {
    for (const name of PIVOT_NAMES) out[name].copy(rotations[0][name]);
    out.offset.copy(offsets[0]);
    return 0;
  }
  const rep = Math.floor(seconds / total);
  let t = seconds - rep * total;
  for (let i = 0; i < steps.length; i++) {
    const { hold, move } = steps[i];
    const from = rotations[i];
    if (t < hold) {
      for (const name of PIVOT_NAMES) out[name].copy(from[name]);
      out.offset.copy(offsets[i]);
      return rep;
    }
    t -= hold;
    if (t < move || i === steps.length - 1) {
      const to = rotations[(i + 1) % rotations.length];
      const k = Math.min(1, t / move);
      const e = timeline.linear ? k : ease(k);
      for (const name of PIVOT_NAMES) out[name].slerpQuaternions(from[name], to[name], e);
      out.offset.lerpVectors(offsets[i], offsets[(i + 1) % offsets.length], e);
      return rep;
    }
    t -= move;
  }
  return rep;
}

/** Where the body has walked to on the floor (pose.place, cm) -> metres { x: side, y: forward }. */
export const placeOffset = (pose = {}) =>
  new THREE.Vector2((pose.place?.side ?? 0) / 100, (pose.place?.forward ?? 0) / 100);

/** { pivot: Quaternion, …, offset: Vector2 } — reused every frame. */
export const emptyRotations = () => ({
  ...Object.fromEntries(PIVOT_NAMES.map((name) => [name, new THREE.Quaternion()])),
  offset: new THREE.Vector2(),
});
