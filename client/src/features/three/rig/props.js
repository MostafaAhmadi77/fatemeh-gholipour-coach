// Equipment around the figure: dumbbells / barbell / kettlebell in the hands, a bench under the
// back or seat, an exercise mat. Bench and mat are placed from the first keyframe.
import * as THREE from 'three';
import { hex, palette } from '@/theme/palette';
import { CAPSULES, GRIP } from './skeleton';
import { capsuleWorld, pivotWorld } from './skeletonFK';

const dark = new THREE.MeshStandardMaterial({ color: 0x0d1a1d, roughness: 0.5, metalness: 0.4 });
const plate = new THREE.MeshStandardMaterial({ color: hex(palette.sage), roughness: 0.4 });
const benchMat = new THREE.MeshStandardMaterial({ color: hex(palette.raised), roughness: 0.8 });
const padMat = new THREE.MeshStandardMaterial({ color: 0x24434b, roughness: 0.7 });
const matMat = new THREE.MeshStandardMaterial({ color: 0x3f6f5e, roughness: 0.95 });

const shadow = (o) => {
  o.traverse((n) => n.isMesh && ((n.castShadow = true), (n.receiveShadow = true)));
  return o;
};

/** Bar with two plates along its local z axis. */
function weightBar(length, barRadius, plateRadius, plateWidth, platesAt) {
  const group = new THREE.Group();
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(barRadius, barRadius, length, 10), dark);
  bar.rotation.x = Math.PI / 2;
  group.add(bar);
  for (const z of [-platesAt, platesAt]) {
    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(plateRadius, plateRadius, plateWidth, 22),
      plate,
    );
    disc.rotation.x = Math.PI / 2;
    disc.position.z = z;
    group.add(disc);
  }
  return shadow(group);
}

function kettlebell() {
  const group = new THREE.Group();
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.09, 20, 16), dark);
  bell.position.y = -0.1;
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.012, 8, 20, Math.PI), dark);
  handle.position.y = -0.03;
  group.add(bell, handle);
  return shadow(group);
}

export class PropSet {
  constructor(skeleton) {
    this.skeleton = skeleton;
    this.group = new THREE.Group();
    this.dumbbells = ['lWrist', 'rWrist'].map((name) => {
      const d = weightBar(0.26, 0.015, 0.055, 0.05, 0.095);
      d.position.fromArray(GRIP);
      skeleton.pivots[name].add(d);
      return d;
    });
    this.barbell = weightBar(1.7, 0.014, 0.2, 0.07, 0.7);
    this.kettlebell = kettlebell();
    this.bench = shadow(new THREE.Group());
    this.mat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.012, 1.8), matMat);
    this.mat.receiveShadow = true;
    this.group.add(this.barbell, this.kettlebell, this.bench, this.mat);
    this.set({});
  }

  set(props) {
    this.props = { equipment: 'none', bench: false, mat: false, ...props };
    const eq = this.props.equipment;
    this.dumbbells.forEach((d) => (d.visible = eq === 'dumbbells'));
    this.barbell.visible = eq === 'barbell';
    this.kettlebell.visible = eq === 'kettlebell';
    this.bench.visible = !!this.props.bench;
    this.mat.visible = !!this.props.mat;
  }

  /** Call with the skeleton posed + grounded in its FIRST keyframe. */
  placeStatic() {
    const sk = this.skeleton;
    const pelvis = pivotWorld(sk, 'pelvis');
    const chest = pivotWorld(sk, 'thoracic');
    const head = pivotWorld(sk, 'head');
    const along = new THREE.Vector2(head.x - pelvis.x, head.z - pelvis.z);
    const yaw = along.lengthSq() > 0.01 ? Math.atan2(along.x, along.y) : 0;

    // mat: under the whole body, along it
    const lying = Math.abs(head.y - pelvis.y) < 0.45;
    const center = pelvis.clone().lerp(head, lying ? 0.3 : 0);
    this.mat.position.set(center.x, 0.006, center.z);
    this.mat.rotation.y = lying ? yaw : 0;

    // bench: under the upper back when leaning back, otherwise under the seat
    this.bench.clear();
    const leanBack = chest.y - pelvis.y < 0.25 || chest.z < pelvis.z - 0.1;
    const support = CAPSULES.filter((c) => c.pivot === (leanBack ? 'thoracic' : 'pelvis'))
      .map((c) => capsuleWorld(sk, c))
      .map(([a, b]) => (a.y < b.y ? a : b))[0];
    const top = Math.max(0.2, Math.min(0.62, support.y - 0.1));
    const flat = Math.abs(chest.y - pelvis.y) < 0.12; // lying on the bench
    const size = flat ? [0.32, 1.15] : leanBack ? [1.1, 0.34] : [0.4, 0.42];
    const seat = new THREE.Mesh(new THREE.BoxGeometry(size[0], 0.07, size[1]), padMat);
    seat.position.y = top - 0.035;
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(size[0] * 0.8, top - 0.07, size[1] * 0.6),
      benchMat,
    );
    frame.position.y = (top - 0.07) / 2;
    this.bench.add(shadow(seat), shadow(frame));
    const benchCenter = flat ? support.clone().lerp(pelvis, 0.5) : support;
    this.bench.position.set(benchCenter.x, 0, benchCenter.z - (leanBack && !flat ? 0.04 : 0));
    this.bench.rotation.y = yaw;
  }

  /** Per frame: barbell / kettlebell follow the hands. */
  update() {
    const eq = this.props.equipment;
    if (eq !== 'barbell' && eq !== 'kettlebell') return;
    const l = this.skeleton.pivots.lWrist.localToWorld(new THREE.Vector3().fromArray(GRIP));
    const r = this.skeleton.pivots.rWrist.localToWorld(new THREE.Vector3().fromArray(GRIP));
    const mid = l.clone().add(r).multiplyScalar(0.5);
    if (eq === 'kettlebell') {
      this.kettlebell.position.copy(mid);
      return;
    }
    this.barbell.position.copy(mid);
    const dir = l.sub(r);
    if (dir.lengthSq() < 0.09)
      dir
        .set(1, 0, 0)
        .applyQuaternion(this.skeleton.pivots.thoracic.getWorldQuaternion(new THREE.Quaternion()));
    this.barbell.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.normalize());
  }
}
