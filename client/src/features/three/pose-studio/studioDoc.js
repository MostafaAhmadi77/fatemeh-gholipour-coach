// Pure helpers for the Pose Studio document:
//   doc = { frames: [{ id, pose, hold }], index, props, speed, reps, mirror }
// Editing always targets frames[index].pose.
import { clampValue, mirrorPartId, PARTS, PART_IDS } from '../rig/joints';
import { poseToLegacy } from '../rig/legacy';
import { STAND } from '../rig/poseLibrary';

let nextId = 1;
export const newFrame = (pose = STAND, hold = 0.3) => ({
  id: `f${nextId++}`,
  pose: structuredClone(pose),
  hold,
});

export const newDoc = (frames = [newFrame()], props = {}) => ({
  frames,
  index: 0,
  props: { equipment: 'none', bench: false, mat: false, ...props },
  speed: 1,
  reps: 10,
  mirror: false, // left and right are edited separately; «قرینه» is an opt-in
});

const updateFrame = (doc, fn) => ({
  ...doc,
  frames: doc.frames.map((f, i) => (i === doc.index ? { ...f, pose: fn(f.pose) } : f)),
});

/** Set one slider (and the other side too when mirror is on). */
export function setJoint(doc, partId, key, value) {
  return updateFrame(doc, (pose) => {
    const next = {
      ...pose,
      [partId]: { ...(pose[partId] ?? {}), [key]: clampValue(partId, key, value) },
    };
    const other = doc.mirror ? mirrorPartId(partId) : null;
    if (other) next[other] = { ...(pose[other] ?? {}), [key]: clampValue(other, key, value) };
    return next;
  });
}

export const resetPart = (doc, partId) =>
  updateFrame(doc, (pose) => {
    const next = { ...pose };
    for (const id of doc.mirror && mirrorPartId(partId)
      ? [partId, mirrorPartId(partId)]
      : [partId]) {
      if (STAND[id]) next[id] = { ...STAND[id] };
      else delete next[id];
    }
    return next;
  });

export const resetBody = (doc) => updateFrame(doc, () => structuredClone(STAND));
export const setPose = (doc, pose) => updateFrame(doc, () => structuredClone(pose));

/** Copies a limb's values to the same limb on the other side. */
export function copyToOtherSide(doc, partId) {
  const other = mirrorPartId(partId);
  if (!other) return doc;
  return updateFrame(doc, (pose) => ({ ...pose, [other]: { ...(pose[partId] ?? {}) } }));
}

export function setOrientation(doc, orientation) {
  return updateFrame(doc, (pose) => {
    const next = { ...pose, body: { ...(pose.body ?? {}), ...orientation.body } };
    if (orientation.hips)
      for (const s of 'lr') next[`${s}Hip`] = { ...(pose[`${s}Hip`] ?? {}), ...orientation.hips };
    if (orientation.knees)
      for (const s of 'lr')
        next[`${s}Knee`] = { ...(pose[`${s}Knee`] ?? {}), ...orientation.knees };
    return next;
  });
}

export function isSymmetric(pose) {
  return PART_IDS.filter((id) => id[0] === 'l' && mirrorPartId(id)).every((id) =>
    PARTS[id].sliders.every(
      ({ key }) => Math.abs((pose[id]?.[key] ?? 0) - (pose[mirrorPartId(id)]?.[key] ?? 0)) < 0.5,
    ),
  );
}

// ---- keyframes -------------------------------------------------------------------------
export const addFrame = (doc) => {
  const frames = [...doc.frames];
  frames.splice(doc.index + 1, 0, newFrame(doc.frames[doc.index].pose, 0.3));
  return { ...doc, frames, index: doc.index + 1 };
};
export const duplicateFrame = addFrame;
export const deleteFrame = (doc, index) => {
  if (doc.frames.length < 2) return doc;
  const frames = doc.frames.filter((_, i) => i !== index);
  return { ...doc, frames, index: Math.min(doc.index, frames.length - 1) };
};
export const moveFrame = (doc, index, delta) => {
  const to = index + delta;
  if (to < 0 || to >= doc.frames.length) return doc;
  const frames = [...doc.frames];
  [frames[index], frames[to]] = [frames[to], frames[index]];
  return { ...doc, frames, index: to };
};
export const setHold = (doc, index, hold) => ({
  ...doc,
  frames: doc.frames.map((f, i) => (i === index ? { ...f, hold } : f)),
});

/** The clip the 3D stage plays. */
export const docClip = (doc) => ({
  frames: doc.frames.map(({ pose, hold }) => ({ pose, hold })),
  speed: doc.speed,
  reps: doc.reps,
  props: doc.props,
});

/** Doc from any move (built-in or custom) via its clip. */
export const docFromClip = (clip) => ({
  ...newDoc(
    clip.frames.map((f) => newFrame(f.pose, f.hold)),
    clip.props,
  ),
  speed: clip.speed ?? 1,
  reps: clip.reps ?? 10,
});

function farthestFrame(frames) {
  const first = frames[0].pose;
  let best = frames[frames.length - 1];
  let bestScore = -1;
  for (const f of frames.slice(1)) {
    let score = 0;
    for (const id of PART_IDS)
      for (const { key } of PARTS[id].sliders)
        score += Math.abs((f.pose[id]?.[key] ?? 0) - (first[id]?.[key] ?? 0));
    if (score > bestScore) [best, bestScore] = [f, score];
  }
  return best;
}

/** What gets saved to the library (old fields kept so form check + old app versions still work). */
export function movePayload(doc, { id, name, muscles, muscleText, cue, view }) {
  const frames = doc.frames.map(({ pose, hold }) => ({ pose, hold }));
  return {
    ...(id ? { id } : {}),
    name: name.trim(),
    muscle: muscleText || 'حرکت اختصاصی',
    muscles,
    cue: cue.trim(),
    custom: true,
    dumbbells: doc.props.equipment === 'dumbbells',
    pose: [poseToLegacy(frames[0].pose), poseToLegacy(farthestFrame(frames).pose)],
    rig: { v: 2, frames, speed: doc.speed, reps: doc.reps, props: doc.props, view },
  };
}
