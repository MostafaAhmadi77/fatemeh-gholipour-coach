// Body parts the coach can pose, their plain-language sliders with anatomical limits, and the
// math that turns those angles (degrees) into joint rotations.
//
// A POSE is a plain object: { body: { pitch, roll, yaw }, spine: { flex, side, twist }, lKnee: { bend }, … }
// Missing values are 0. "l" / "r" = the figure's own left / right (left is +x, the figure faces +z).
// To change a slider's range or label, edit PARTS below; to change how a slider moves the joint,
// edit partRotations().
import * as THREE from 'three';

const side = (part, label) => `${label} ${part === 'l' ? 'چپ' : 'راست'}`;

const limbParts = (s) => ({
  [`${s}Shoulder`]: {
    label: side(s, 'شانه و بازوی'),
    sliders: [
      { key: 'side', label: 'بالا / پایین بردن از کنار', min: -20, max: 180 },
      { key: 'front', label: 'بالا بردن از جلو / عقب', min: -60, max: 180 },
      { key: 'twist', label: 'چرخش بازو (داخل / بیرون)', min: -80, max: 90 },
    ],
  },
  [`${s}Elbow`]: {
    label: side(s, 'آرنج'),
    sliders: [{ key: 'bend', label: 'خم کردن آرنج', min: 0, max: 150 }],
  },
  [`${s}Wrist`]: {
    label: side(s, 'مچ دست'),
    sliders: [
      { key: 'flex', label: 'خم کردن مچ', min: -70, max: 70 },
      { key: 'dev', label: 'کج کردن مچ', min: -25, max: 30 },
    ],
  },
  [`${s}Hip`]: {
    label: side(s, 'ران'),
    sliders: [
      { key: 'flex', label: 'بالا آوردن ران به جلو / عقب', min: -30, max: 135 },
      { key: 'abd', label: 'باز کردن پا به کنار', min: -20, max: 70 },
      { key: 'rot', label: 'چرخش پا به بیرون / داخل', min: -40, max: 50 },
    ],
  },
  [`${s}Knee`]: {
    label: side(s, 'زانوی'),
    sliders: [{ key: 'bend', label: 'خم کردن زانو', min: 0, max: 150 }],
  },
  [`${s}Ankle`]: {
    label: side(s, 'مچ پای'),
    sliders: [
      { key: 'point', label: 'پنجه بالا / پایین', min: -35, max: 50 },
      { key: 'roll', label: 'چرخش کف پا به داخل / بیرون', min: -25, max: 25 },
    ],
  },
});

export const PARTS = {
  place: {
    label: 'جابه‌جایی روی زمین',
    sliders: [
      { key: 'forward', label: 'جلو / عقب رفتن روی زمین', min: -150, max: 150, unit: 'cm' },
      { key: 'side', label: 'رفتن به چپ / راست روی زمین', min: -150, max: 150, unit: 'cm' },
    ],
  },
  body: {
    label: 'لگن و کل بدن',
    sliders: [
      { key: 'pitch', label: 'خم شدن کل بدن به جلو / عقب', min: -180, max: 180 },
      { key: 'roll', label: 'غلت زدن به پهلو', min: -90, max: 90 },
      { key: 'yaw', label: 'چرخش رو به چپ / راست', min: -180, max: 180 },
    ],
  },
  spine: {
    label: 'تنه (ستون فقرات)',
    sliders: [
      { key: 'flex', label: 'خم شدن به جلو / عقب', min: -30, max: 90 },
      { key: 'side', label: 'خم شدن به پهلو', min: -35, max: 35 },
      { key: 'twist', label: 'چرخش تنه', min: -45, max: 45 },
    ],
  },
  neck: {
    label: 'گردن',
    sliders: [
      { key: 'flex', label: 'خم گردن به جلو / عقب', min: -40, max: 50 },
      { key: 'twist', label: 'چرخاندن به چپ / راست', min: -70, max: 70 },
      { key: 'side', label: 'کج کردن به پهلو', min: -35, max: 35 },
    ],
  },
  head: {
    label: 'سر',
    sliders: [
      { key: 'nod', label: 'سر بالا / پایین', min: -30, max: 30 },
      { key: 'tilt', label: 'کج کردن سر', min: -25, max: 25 },
    ],
  },
  ...limbParts('l'),
  ...limbParts('r'),
};

export const PART_IDS = Object.keys(PARTS);

/** The other side's part ("lKnee" -> "rKnee"), or null for centre parts. */
export const mirrorPartId = (id) =>
  id[0] === 'l' && id[1] === id[1].toUpperCase()
    ? `r${id.slice(1)}`
    : id[0] === 'r' && id[1] === id[1].toUpperCase()
      ? `l${id.slice(1)}`
      : null;

export const clampValue = (partId, key, value) => {
  const slider = PARTS[partId]?.sliders.find((s) => s.key === key);
  return slider ? Math.max(slider.min, Math.min(slider.max, value)) : value;
};

/** A copy of `pose` with every value inside its anatomical range (unknown keys dropped). */
export function clampPose(pose = {}) {
  const out = {};
  for (const id of PART_IDS) {
    const values = pose[id];
    if (!values) continue;
    const clean = {};
    for (const { key, min, max } of PARTS[id].sliders) {
      const v = Number(values[key]);
      if (Number.isFinite(v) && v !== 0) clean[key] = Math.max(min, Math.min(max, v));
    }
    if (Object.keys(clean).length) out[id] = clean;
  }
  return out;
}

export const getValue = (pose, partId, key) => pose?.[partId]?.[key] ?? 0;

// ---- angles -> rotations -------------------------------------------------------------
const DEG = Math.PI / 180;
const AX = {
  x: new THREE.Vector3(1, 0, 0),
  y: new THREE.Vector3(0, 1, 0),
  z: new THREE.Vector3(0, 0, 1),
};
const rot = (axis, degrees) => new THREE.Quaternion().setFromAxisAngle(AX[axis], degrees * DEG);
const chain = (...qs) => qs.reduce((acc, q) => acc.multiply(q), new THREE.Quaternion());

function spineSegment(v, share) {
  return chain(
    rot('x', (v.flex ?? 0) * share),
    rot('z', -(v.side ?? 0) * share),
    rot('y', (v.twist ?? 0) * share),
  );
}

/** Shoulder as "swing" (no gimbal lock): side + front raise give the arm's direction, then twist. */
function shoulder(v, s) {
  const a = v.side ?? 0;
  const f = v.front ?? 0;
  const elevation = Math.min(180, Math.hypot(a, f));
  const plane = elevation < 1e-3 ? 0 : Math.atan2(f, a) / DEG;
  const p = -s * plane;
  return chain(rot('y', p), rot('z', s * elevation), rot('y', -p), rot('y', s * (v.twist ?? 0)));
}

/** Joint rotations of a pose: { pelvis, lumbar, thoracic, neck, head, lShoulder, … } -> Quaternion. */
export function partRotations(pose = {}) {
  const g = (id) => pose[id] ?? {};
  const out = {
    pelvis: chain(
      rot('y', g('body').yaw ?? 0),
      rot('x', g('body').pitch ?? 0),
      rot('z', -(g('body').roll ?? 0)),
    ),
    lumbar: spineSegment(g('spine'), 0.55),
    thoracic: spineSegment(g('spine'), 0.45),
    neck: chain(
      rot('x', g('neck').flex ?? 0),
      rot('z', -(g('neck').side ?? 0)),
      rot('y', g('neck').twist ?? 0),
    ),
    head: chain(rot('x', g('head').nod ?? 0), rot('z', -(g('head').tilt ?? 0))),
  };
  for (const [s, sign] of [
    ['l', 1],
    ['r', -1],
  ]) {
    out[`${s}Shoulder`] = shoulder(g(`${s}Shoulder`), sign);
    out[`${s}Elbow`] = rot('x', -(g(`${s}Elbow`).bend ?? 0));
    out[`${s}Wrist`] = chain(
      rot('z', -sign * (g(`${s}Wrist`).flex ?? 0)),
      rot('x', -(g(`${s}Wrist`).dev ?? 0)),
    );
    const hip = g(`${s}Hip`);
    out[`${s}Hip`] = chain(
      rot('x', -(hip.flex ?? 0)),
      rot('z', sign * (hip.abd ?? 0)),
      rot('y', sign * (hip.rot ?? 0)),
    );
    out[`${s}Knee`] = rot('x', g(`${s}Knee`).bend ?? 0);
    const ankle = g(`${s}Ankle`);
    out[`${s}Ankle`] = chain(rot('x', ankle.point ?? 0), rot('z', -sign * (ankle.roll ?? 0)));
  }
  return out;
}
