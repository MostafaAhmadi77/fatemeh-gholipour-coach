// The figure's bare skeleton (three.js Groups, no meshes) + "stand it on the floor".
// Shared by the 3D view (meshes hang on these Groups), the realistic model (copies the rotations),
// the props and the keyframe thumbnails.
import * as THREE from 'three';
import { CAPSULES, PIVOT_NAMES, PIVOTS } from './skeleton';

export function createSkeleton() {
  const root = new THREE.Group();
  const pivots = {};
  for (const name of PIVOT_NAMES) {
    const group = new THREE.Group();
    group.name = name;
    group.position.fromArray(PIVOTS[name].at);
    (PIVOTS[name].parent ? pivots[PIVOTS[name].parent] : root).add(group);
    pivots[name] = group;
  }
  return { root, pivots };
}

/** Copies joint rotations ({ pivotName: Quaternion }) onto the skeleton. */
export function setRotations(skeleton, rotations) {
  for (const name of PIVOT_NAMES) skeleton.pivots[name].quaternion.copy(rotations[name]);
}

const tmpA = new THREE.Vector3();
const tmpB = new THREE.Vector3();

/** World-space ends of a capsule. */
export function capsuleWorld(skeleton, capsule, a = new THREE.Vector3(), b = new THREE.Vector3()) {
  const pivot = skeleton.pivots[capsule.pivot];
  return [pivot.localToWorld(a.fromArray(capsule.a)), pivot.localToWorld(b.fromArray(capsule.b))];
}

export const pivotWorld = (skeleton, name, target = new THREE.Vector3()) =>
  skeleton.pivots[name].getWorldPosition(target);

/** Lowest body point (y), the feet midpoint (x,z) and the horizontal body bounds. */
function measure(skeleton, bench) {
  let floor = Infinity;
  let minX = Infinity,
    maxX = -Infinity,
    minZ = Infinity,
    maxZ = -Infinity,
    maxY = -Infinity;
  for (const capsule of CAPSULES) {
    const [a, b] = capsuleWorld(skeleton, capsule, tmpA, tmpB);
    const low = Math.min(a.y, b.y) - capsule.r;
    if (!(bench && capsule.torso)) floor = Math.min(floor, low);
    minX = Math.min(minX, a.x, b.x);
    maxX = Math.max(maxX, a.x, b.x);
    minZ = Math.min(minZ, a.z, b.z);
    maxZ = Math.max(maxZ, a.z, b.z);
    maxY = Math.max(maxY, a.y + capsule.r, b.y + capsule.r);
  }
  const l = pivotWorld(skeleton, 'lAnkle', tmpA);
  const r = pivotWorld(skeleton, 'rAnkle', tmpB);
  return {
    floor,
    feet: new THREE.Vector2((l.x + r.x) / 2, (l.z + r.z) / 2),
    center: new THREE.Vector2((minX + maxX) / 2, (minZ + maxZ) / 2),
    size: new THREE.Vector3(maxX - minX, maxY - floor, maxZ - minZ),
  };
}

/**
 * Places the posed skeleton: lowest point on the floor (y = 0) and the feet pinned to where
 * they were in the first keyframe, so they never slide, sink or float. `anchor` comes from
 * groundFirstFrame(); without it the body is just centred. `offset` (metres) moves the body
 * across the floor (forward/back, left/right) from «جابه‌جایی روی زمین».
 */
export function placeOnFloor(skeleton, { anchor, bench = false, offset } = {}) {
  const pelvis = skeleton.pivots.pelvis;
  pelvis.position.set(0, 0, 0);
  skeleton.root.updateMatrixWorld(true);
  const m = measure(skeleton, bench);
  if (anchor) pelvis.position.set(anchor.x - m.feet.x, -m.floor, anchor.y - m.feet.y);
  else pelvis.position.set(-m.center.x, -m.floor, -m.center.y);
  if (offset) pelvis.position.add({ x: offset.x, y: 0, z: offset.y }); // moved on the floor (cm → m)
  skeleton.root.updateMatrixWorld(true);
  return m;
}

/** Pose the first keyframe, centre it, and return where its feet are (the anchor for all frames). */
export function groundFirstFrame(skeleton, rotations, bench = false) {
  setRotations(skeleton, rotations);
  const m = placeOnFloor(skeleton, { bench });
  return {
    anchor: new THREE.Vector2(m.feet.x - m.center.x, m.feet.y - m.center.y),
    height: m.size.y,
    span: Math.max(m.size.x, m.size.z),
  };
}

/** Geometric joint angles for the readout under the viewer (degrees, 180 = straight). */
export function jointAngles(skeleton) {
  const p = (name) => pivotWorld(skeleton, name, new THREE.Vector3());
  const angle = (a, b, c) =>
    Math.round(a.clone().sub(b).angleTo(c.clone().sub(b)) / (Math.PI / 180));
  const hip = p('lHip');
  const chest = p('thoracic');
  return {
    knee: angle(hip, p('lKnee'), p('lAnkle')),
    hip: angle(chest, hip, p('lKnee')),
    elbow: angle(p('lShoulder'), p('lElbow'), p('lWrist')),
    torso: Math.round(
      chest
        .clone()
        .sub(p('pelvis'))
        .angleTo(new THREE.Vector3(0, 1, 0)) /
        (Math.PI / 180),
    ),
  };
}
