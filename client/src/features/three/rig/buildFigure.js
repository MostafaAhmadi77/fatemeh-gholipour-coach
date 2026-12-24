// The simple mannequin: capsule meshes hung on the skeleton's joints, plus a see-through
// highlight for the body part selected in the Pose Studio, and tap -> body part lookup.
import * as THREE from 'three';
import { hex, palette } from '@/theme/palette';
import { CAPSULES } from './skeleton';
import { capsuleWorld, createSkeleton } from './skeletonFK';

const COLORS = { skin: 0xece3d6, outfit: 0x1c3840, shoe: 0xf2f4ee, hair: 0x1a1512 };
const material = (color, roughness = 0.6) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.05 });

function colorFor(capsule) {
  if (capsule.foot) return 'shoe';
  if (/Hip|Knee|pelvis|lumbar|thoracic/.test(capsule.pivot)) return 'outfit';
  return 'skin';
}

/** A capsule mesh from a to b (local points), radius r. */
function capsuleMesh(capsule, mat, grow = 0) {
  const a = new THREE.Vector3().fromArray(capsule.a);
  const b = new THREE.Vector3().fromArray(capsule.b);
  const length = a.distanceTo(b);
  const r = capsule.r + grow;
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(length, 0.001), 6, 16), mat);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  if (length > 1e-4)
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return mesh;
}

export function buildFigure() {
  const skeleton = createSkeleton();
  const mats = Object.fromEntries(Object.entries(COLORS).map(([k, c]) => [k, material(c)]));
  const highlightMat = new THREE.MeshBasicMaterial({
    color: hex(palette.sage),
    transparent: true,
    opacity: 0.45,
    depthTest: false,
  });
  const overlays = [];

  for (const capsule of CAPSULES) {
    const pivot = skeleton.pivots[capsule.pivot];
    const mesh = capsuleMesh(capsule, mats[colorFor(capsule)]);
    if (capsule.torso && capsule.pivot !== 'neck' && capsule.pivot !== 'head')
      mesh.scale.set(1.25, 1, 0.82);
    mesh.castShadow = true;
    pivot.add(mesh);
    const overlay = capsuleMesh(capsule, highlightMat, 0.012);
    overlay.renderOrder = 10;
    overlay.visible = false;
    overlay.userData.part = capsule.part;
    pivot.add(overlay);
    overlays.push(overlay);
  }
  // hair + ponytail on the head
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.104, 20, 14), mats.hair);
  hair.position.set(0, 0.108, -0.018);
  hair.scale.set(0.98, 0.92, 1.02);
  const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.14, 6, 12), mats.hair);
  tail.position.set(0, 0.06, -0.1);
  tail.rotation.x = 0.45;
  skeleton.pivots.head.add(hair, tail);
  const meshes = [];
  skeleton.root.traverse((o) => o.isMesh && !overlays.includes(o) && meshes.push(o));

  return {
    skeleton,
    root: skeleton.root,
    setSimpleVisible(visible) {
      meshes.forEach((m) => (m.visible = visible));
    },
    highlight(part) {
      overlays.forEach((o) => (o.visible = !!part && o.userData.part === part));
    },
  };
}

const closest = new THREE.Vector3();
const seg = new THREE.Line3();

/** The body part nearest to a world point (what the coach tapped). */
export function partAtPoint(skeleton, point) {
  let best = null;
  let bestDistance = Infinity;
  for (const capsule of CAPSULES) {
    const [a, b] = capsuleWorld(skeleton, capsule);
    seg.set(a, b).closestPointToPoint(point, true, closest);
    const distance = closest.distanceTo(point) - capsule.r;
    if (distance < bestDistance) {
      bestDistance = distance;
      best = capsule.part;
    }
  }
  return bestDistance < 0.12 ? best : null;
}
