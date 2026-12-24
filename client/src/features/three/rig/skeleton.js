// Body proportions (metres) — copied from the realistic "Xbot" model so the simple mannequin,
// the realistic model, the floor contacts and the props all line up exactly.
// The figure faces +z, y is up, its LEFT side is +x.

/** Every rotating joint ("pivot"): parent and offset from the parent at rest. */
export const PIVOTS = {
  pelvis: { parent: null, at: [0, 0, 0] }, // = the point between the two hip joints
  lumbar: { parent: 'pelvis', at: [0, 0.17, 0.017] },
  thoracic: { parent: 'lumbar', at: [0, 0.192, -0.024] },
  neck: { parent: 'thoracic', at: [0, 0.166, -0.025] },
  head: { parent: 'neck', at: [0, 0.096, 0.017] },
  lShoulder: { parent: 'thoracic', at: [0.152, 0.104, -0.048] },
  lElbow: { parent: 'lShoulder', at: [0, -0.278, 0] },
  lWrist: { parent: 'lElbow', at: [0, -0.283, 0] },
  rShoulder: { parent: 'thoracic', at: [-0.152, 0.104, -0.048] },
  rElbow: { parent: 'rShoulder', at: [0, -0.278, 0] },
  rWrist: { parent: 'rElbow', at: [0, -0.283, 0] },
  lHip: { parent: 'pelvis', at: [0.082, 0, 0] },
  lKnee: { parent: 'lHip', at: [0, -0.443, 0.003] },
  lAnkle: { parent: 'lKnee', at: [0, -0.445, -0.03] },
  rHip: { parent: 'pelvis', at: [-0.082, 0, 0] },
  rKnee: { parent: 'rHip', at: [0, -0.443, 0.003] },
  rAnkle: { parent: 'rKnee', at: [0, -0.445, -0.03] },
};

export const PIVOT_NAMES = Object.keys(PIVOTS); // parents always come before children

/**
 * Body volumes as capsules: from `a` to `b` (in the pivot's local space), radius `r`.
 * Used for: the simple mannequin's meshes, touching the floor (grounding), tap-to-select.
 * `part` = the body part (studio joint) selected when this capsule is tapped.
 * `torso` = rests on a bench instead of the floor when the bench is on.
 */
export const CAPSULES = [
  {
    pivot: 'pelvis',
    part: 'body',
    a: [-0.085, 0.04, -0.015],
    b: [0.085, 0.04, -0.015],
    r: 0.105,
    torso: true,
  },
  { pivot: 'lumbar', part: 'spine', a: [0, 0, 0], b: [0, 0.19, 0], r: 0.1, torso: true },
  { pivot: 'thoracic', part: 'spine', a: [0, 0, 0], b: [0, 0.16, -0.01], r: 0.105, torso: true },
  { pivot: 'neck', part: 'neck', a: [0, 0, 0], b: [0, 0.1, 0.01], r: 0.045, torso: true },
  { pivot: 'head', part: 'head', a: [0, 0.085, 0.02], b: [0, 0.095, 0.02], r: 0.1, torso: true },
  ...['l', 'r'].flatMap((s) => [
    { pivot: `${s}Shoulder`, part: `${s}Shoulder`, a: [0, 0, 0], b: [0, -0.278, 0], r: 0.045 },
    { pivot: `${s}Elbow`, part: `${s}Elbow`, a: [0, 0, 0], b: [0, -0.283, 0], r: 0.038 },
    { pivot: `${s}Wrist`, part: `${s}Wrist`, a: [0, -0.02, 0], b: [0, -0.12, 0], r: 0.032 },
    { pivot: `${s}Hip`, part: `${s}Hip`, a: [0, 0, 0], b: [0, -0.443, 0], r: 0.07 },
    { pivot: `${s}Knee`, part: `${s}Knee`, a: [0, 0, 0], b: [0, -0.445, 0], r: 0.05 },
    {
      pivot: `${s}Ankle`,
      part: `${s}Ankle`,
      a: [0, -0.05, -0.05],
      b: [0, -0.05, 0.14],
      r: 0.035,
      foot: true,
    },
  ]),
];

/** Grip point inside the hand (props attach here), in the wrist pivot's space. */
export const GRIP = [0, -0.085, 0.01];

/** Xbot "Hips" bone sits this far from our pelvis pivot. */
export const XBOT_HIPS_OFFSET = [0, 0.068, 0.016];
