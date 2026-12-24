// The simple capsule mannequin, built with plain three.js objects so every joint is a Group
// we can rotate each frame. Also drives the realistic model (HumanoidRig copies its limbs).
import * as THREE from 'three';
import { DEG, HIP_HEIGHT, UNIT } from './poseMath';
import { hex, palette } from '@/theme/palette';

const COLORS = {
  skin: 0xece3d6,
  outfit: 0x1c3840,
  accent: hex(palette.sage),
  dark: 0x0d1a1d,
  shoe: 0xf2f4ee,
};

const material = (color, roughness = 0.55, metalness = 0.05) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

const capsule = (radius, length, mat) => {
  const mesh = new THREE.Mesh(
    new THREE.CapsuleGeometry(radius, Math.max(length - 2 * radius, 0.001), 6, 14),
    mat,
  );
  mesh.castShadow = true;
  return mesh;
};

const sphere = (radius, mat) => {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 20, 14), mat);
  mesh.castShadow = true;
  return mesh;
};

const at = (object, x, y, z) => {
  object.position.set(x, y, z);
  return object;
};

/** A dumbbell (hidden by default). Shared with HumanoidRig. */
export function createDumbbell(barMaterial, plateMaterial) {
  const dumbbell = new THREE.Group();
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.24, 10), barMaterial);
  bar.rotation.z = Math.PI / 2;
  dumbbell.add(bar);
  for (const x of [-0.1, 0.1]) {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 18), plateMaterial);
    plate.rotation.z = Math.PI / 2;
    plate.position.x = x;
    plate.castShadow = true;
    dumbbell.add(plate);
  }
  dumbbell.visible = false;
  return dumbbell;
}

/** Builds the mannequin. Returns { root, parts: { root, torso, arms, legs }, dumbbells }. */
export function buildMannequin() {
  const skin = material(COLORS.skin);
  const outfit = material(COLORS.outfit, 0.7);
  const accent = material(COLORS.accent, 0.4);
  const dark = material(COLORS.dark, 0.5, 0.4);
  const shoe = material(COLORS.shoe, 0.6);

  const root = new THREE.Group(); // = pelvis
  const pelvis = capsule(0.085, 0.3, outfit);
  pelvis.rotation.z = Math.PI / 2;
  pelvis.scale.set(1, 1, 0.8);
  root.add(pelvis);

  // Torso, neck, head, hair
  const torso = new THREE.Group();
  root.add(torso);
  const chest = at(capsule(0.13, 0.5, outfit), 0, 0.27, 0);
  chest.scale.set(1.3, 1, 0.75);
  const head = at(sphere(0.105, skin), 0, 0.7, 0);
  head.scale.set(0.92, 1.05, 1);
  const hair = at(sphere(0.108, dark), 0, 0.725, -0.015);
  hair.scale.set(0.95, 0.95, 0.98);
  const ponytail = at(capsule(0.035, 0.18, dark), 0, 0.66, -0.12);
  ponytail.rotation.x = 0.5;
  torso.add(
    chest,
    at(capsule(0.04, 0.12, skin), 0, 0.56, 0),
    head,
    at(sphere(0.022, skin), 0, 0.69, 0.1),
    hair,
    ponytail,
  );

  const arms = [];
  const legs = [];
  const dumbbells = [];

  for (const side of [1, -1]) {
    // Arm: shoulder -> elbow -> hand (+ dumbbell)
    const shoulder = at(new THREE.Group(), 0.2 * side, 0.47, 0);
    torso.add(shoulder);
    const elbow = at(new THREE.Group(), 0, -16 * UNIT, 0);
    shoulder.add(sphere(0.055, skin), at(capsule(0.048, 16 * UNIT, skin), 0, -8 * UNIT, 0), elbow);
    const dumbbell = at(createDumbbell(dark, accent), 0, -14 * UNIT - 0.02, 0);
    elbow.add(
      sphere(0.043, accent),
      at(capsule(0.04, 14 * UNIT, skin), 0, -7 * UNIT, 0),
      at(sphere(0.045, skin), 0, -14 * UNIT - 0.02, 0),
      dumbbell,
    );
    arms.push({ sh: shoulder, el: elbow });
    dumbbells.push(dumbbell);

    // Leg: base (stance/toe-out) -> hip -> knee -> ankle -> foot
    const base = at(new THREE.Group(), 0.095 * side, -0.02, 0);
    root.add(base);
    const hip = new THREE.Group();
    base.add(hip);
    const knee = at(new THREE.Group(), 0, -20 * UNIT, 0);
    hip.add(at(capsule(0.07, 20 * UNIT, outfit), 0, -10 * UNIT, 0), knee);
    const ankle = at(new THREE.Group(), 0, -20 * UNIT, 0);
    knee.add(sphere(0.052, accent), at(capsule(0.052, 20 * UNIT, skin), 0, -10 * UNIT, 0), ankle);
    const foot = at(new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.06, 0.22), shoe), 0, -0.03, 0.06);
    foot.castShadow = true;
    ankle.add(
      foot,
      at(new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.015, 0.224), accent), 0, -0.062, 0.06),
    );
    legs.push({ base, hip, kn: knee, an: ankle, side });
  }

  return { root, parts: { root, torso, arms, legs }, dumbbells };
}

/** Rotates the mannequin's joints to match an 11-number pose. */
export function applyPoseToMannequin(parts, pose, variant) {
  parts.root.position.set(0, (HIP_HEIGHT - pose[1]) * UNIT, pose[0] * UNIT);
  parts.torso.rotation.x = pose[2] * DEG;

  for (const arm of parts.arms) {
    arm.sh.rotation.x = pose[3] * DEG;
    arm.el.rotation.x = pose[4] * DEG;
  }

  parts.legs.forEach((leg, index) => {
    const first = index === 0 ? 5 : 8; // front leg uses 5..7, back leg 8..10
    leg.base.position.x = 0.095 * leg.side * variant.stance;
    leg.base.rotation.z = leg.side * (variant.stance - 1) * 0.18;
    leg.base.rotation.y = leg.side * variant.toe * DEG;
    leg.hip.rotation.x = pose[first] * DEG;
    leg.kn.rotation.x = pose[first + 1] * DEG;
    leg.an.rotation.x = pose[first + 2] * DEG;
  });
}
