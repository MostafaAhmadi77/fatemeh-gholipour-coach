// Realistic model ("Xbot" from the three.js examples) driven by our skeleton (rig/): each frame
// every bone takes the world rotation of its joint (drive()), so twists and bends carry over 1:1.
// It can also reshape the body (thin / average / muscular, female / male) and paint working muscles red.
import * as THREE from 'three';
import { MUSCLE_KEYS } from './muscles';
import { XBOT_HIPS_OFFSET } from './rig/skeleton';

const LEG_LENGTH = 0.443 + 0.445;

// Bone-length multipliers for body shapes and sexes.
const BODY_SHAPES = {
  thin: {
    thigh: 0.84,
    shin: 0.88,
    fore: 0.86,
    upper: 0.82,
    sh: 0.92,
    chest: 0.9,
    waist: 0.86,
    hips: 0.92,
    neck: 0.92,
  },
  avg: {},
  musc: {
    thigh: 1.16,
    shin: 1.1,
    fore: 1.15,
    upper: 1.28,
    sh: 1.2,
    chest: 1.16,
    waist: 1.04,
    hips: 1.04,
    neck: 1.15,
  },
};
const SEX_SHAPES = {
  f: {
    thigh: 1.03,
    upper: 0.9,
    fore: 0.9,
    sh: 0.9,
    chest: 0.97,
    waist: 0.88,
    hips: 1.04,
    neck: 0.88,
  },
  m: { waist: 1.03, sh: 1.04 },
};

function boneGroup(name) {
  if (/UpLeg$/.test(name)) return 'thigh';
  if (/Leg$/.test(name)) return 'shin';
  if (/ForeArm$/.test(name)) return 'fore';
  if (/Arm$/.test(name)) return 'upper';
  if (/Shoulder$/.test(name)) return 'sh';
  if (name === 'Spine2') return 'chest';
  if (/^Spine/.test(name)) return 'waist';
  if (name === 'Hips') return 'hips';
  if (name === 'Neck') return 'neck';
  return 'other';
}

const shapeFactor = (boneName, body, sex) => {
  const group = boneGroup(boneName);
  return (BODY_SHAPES[body][group] ?? 1) * (SEX_SHAPES[sex][group] ?? 1);
};

const tmpV = new THREE.Vector3();
const tmpW = new THREE.Vector3();
const tmpQ = new THREE.Quaternion();
const tmpP = new THREE.Quaternion();
const qLow = new THREE.Quaternion();
const qHigh = new THREE.Quaternion();

/** Sets a bone's world rotation. */
function setWorldQuaternion(bone, quaternion) {
  bone.parent.getWorldQuaternion(tmpP);
  bone.quaternion.copy(tmpP.invert().multiply(quaternion));
  bone.updateMatrixWorld(true);
}

// Which skeleton joint drives each bone. The model's rest pose is a T-pose, ours hangs the arms
// down, so arm bones get a fixed 90° correction (ALIGN). Bones are listed parents first.
const Z = new THREE.Vector3(0, 0, 1);
const ALIGN = {
  Left: new THREE.Quaternion().setFromAxisAngle(Z, -Math.PI / 2),
  Right: new THREE.Quaternion().setFromAxisAngle(Z, Math.PI / 2),
};
const BONE_MAP = [
  ['Hips', 'pelvis'],
  ['Spine', 'lumbar'],
  ['Spine1', null], // halfway between lumbar and thoracic
  ['Spine2', 'thoracic'],
  ['Neck', 'neck'],
  ['Head', 'head'],
  ...['Left', 'Right'].flatMap((side) => {
    const s = side[0].toLowerCase();
    return [
      [`${side}Shoulder`, 'thoracic'],
      [`${side}Arm`, `${s}Shoulder`, ALIGN[side]],
      [`${side}ForeArm`, `${s}Elbow`, ALIGN[side]],
      [`${side}Hand`, `${s}Wrist`, ALIGN[side]],
      [`${side}UpLeg`, `${s}Hip`],
      [`${side}Leg`, `${s}Knee`],
      [`${side}Foot`, `${s}Ankle`],
      [`${side}ToeBase`, `${s}Ankle`],
    ];
  }),
];

export class HumanoidRig {
  bones = {};
  restQuaternions = {};
  preps = [];
  regions = {};
  baseColor = new THREE.Color(0xeae6dd);
  hotColor = new THREE.Color(0xe0796b).convertSRGBToLinear();
  muscles = null;
  musclesOn = true;
  frame = 0;

  constructor(root) {
    this.root = root;
    const meshes = [];
    root.traverse((node) => {
      if (node.isBone) this.bones[node.name.replace('mixamorig', '')] = node;
      if (node.isSkinnedMesh) {
        node.castShadow = true;
        node.frustumCulled = false;
        meshes.push(node);
        if (/Surface/.test(node.name)) this.body = node;
        else this.joints = node;
      }
    });
    for (const name in this.bones) this.restQuaternions[name] = this.bones[name].quaternion.clone();

    // Scale the model so its leg length matches our skeleton (thigh + shin).
    root.updateMatrixWorld(true);
    const { LeftUpLeg, LeftFoot } = this.bones;
    const legLength = LeftUpLeg.getWorldPosition(tmpV).distanceTo(LeftFoot.getWorldPosition(tmpW));
    root.scale.setScalar(LEG_LENGTH / legLength);

    this.body.material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.5,
      metalness: 0.06,
    });
    this.joints.material = new THREE.MeshStandardMaterial({
      color: 0x163038,
      roughness: 0.45,
      metalness: 0.35,
    });

    this.preps = meshes.map((mesh) => this.prepare(mesh));
    this.bodyPrep = this.preps.find((prep) => prep.mesh === this.body);
    this.computeRegions();

    const geometry = this.body.geometry;
    geometry.setAttribute(
      'color',
      new THREE.BufferAttribute(new Float32Array(geometry.attributes.position.count * 3), 3),
    );

    // Ponytail on the head bone (shown for the female shape)
    const hairMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1512, roughness: 0.65 });
    this.ponytail = new THREE.Group();
    const bun = new THREE.Mesh(new THREE.SphereGeometry(4.6, 16, 12), hairMaterial);
    bun.position.set(0, 13, -9.5);
    const tail = new THREE.Mesh(new THREE.CapsuleGeometry(2.6, 13, 6, 12), hairMaterial);
    tail.position.set(0, 6, -14);
    tail.rotation.x = 0.42;
    this.ponytail.add(bun, tail);
    this.ponytail.traverse((node) => node.isMesh && (node.castShadow = true));
    this.bones.Head.add(this.ponytail);
  }

  /** Precomputes per-vertex data used for reshaping and muscle regions. */
  prepare(mesh) {
    const geometry = mesh.geometry;
    const positions = geometry.attributes.position;
    const count = positions.count;
    const skeleton = mesh.skeleton;
    const bones = skeleton.bones;
    const bonePos = bones.map((_, i) =>
      new THREE.Vector3().setFromMatrixPosition(
        new THREE.Matrix4().copy(skeleton.boneInverses[i]).invert(),
      ),
    );
    const childIndex = bones.map((bone) => {
      const child = bone.children.find((c) => c.isBone && bones.includes(c));
      return child ? bones.indexOf(child) : -1;
    });

    const skinIndexAttr = geometry.attributes.skinIndex;
    const skinWeightAttr = geometry.attributes.skinWeight;
    const skinIndex = new Uint16Array(count * 4);
    const skinWeight = new Float32Array(count * 4);
    for (let v = 0; v < count; v++) {
      for (let k = 0; k < 4; k++) {
        skinIndex[v * 4 + k] = skinIndexAttr.getComponent(v, k);
        skinWeight[v * 4 + k] = skinWeightAttr.getComponent(v, k);
      }
    }

    // bind-space vertex positions + the closest point on each influencing bone segment
    const bindPos = new Float32Array(count * 3);
    const closest = new Float32Array(count * 16);
    const vertex = new THREE.Vector3();
    for (let v = 0; v < count; v++) {
      vertex.fromBufferAttribute(positions, v).applyMatrix4(mesh.bindMatrix);
      bindPos.set([vertex.x, vertex.y, vertex.z], v * 3);
      for (let k = 0; k < 4; k++) {
        const boneIdx = skinIndex[v * 4 + k];
        const a = bonePos[boneIdx];
        const childIdx = childIndex[boneIdx];
        const offset = v * 16 + k * 4;
        if (childIdx < 0) {
          closest.set([a.x, a.y, a.z, 0], offset);
          continue;
        }
        const b = bonePos[childIdx];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dz = b.z - a.z;
        const lengthSq = dx * dx + dy * dy + dz * dz || 1e-9;
        const t = Math.max(
          0,
          Math.min(
            1,
            ((vertex.x - a.x) * dx + (vertex.y - a.y) * dy + (vertex.z - a.z) * dz) / lengthSq,
          ),
        );
        closest.set([a.x + dx * t, a.y + dy * t, a.z + dz * t, t], offset);
      }
    }

    return {
      mesh,
      positions,
      count,
      skinIndex,
      skinWeight,
      bonePos,
      bindPos,
      closest,
      boneNames: bones.map((bone) => bone.name.replace('mixamorig', '')),
      bindInverse: new THREE.Matrix4().copy(mesh.bindMatrix).invert(),
    };
  }

  /** Decides, per vertex, how much it belongs to each muscle group (front/back of each bone). */
  computeRegions() {
    const prep = this.bodyPrep;
    const count = prep.count;
    const regions = Object.fromEntries(MUSCLE_KEYS.map((key) => [key, new Float32Array(count)]));
    const hipsY = prep.bonePos[prep.boneNames.indexOf('Hips')].y;
    const facing = (value) => Math.max(0, Math.min(1, (value + 0.12) / 0.5));

    for (let v = 0; v < count; v++) {
      const x = prep.bindPos[v * 3];
      const y = prep.bindPos[v * 3 + 1];
      const z = prep.bindPos[v * 3 + 2];
      for (let k = 0; k < 4; k++) {
        const weight = prep.skinWeight[v * 4 + k];
        if (weight < 0.02) continue;
        const bone = prep.boneNames[prep.skinIndex[v * 4 + k]];
        const offset = v * 16 + k * 4;
        const cx = prep.closest[offset];
        const cy = prep.closest[offset + 1];
        const cz = prep.closest[offset + 2];
        const along = prep.closest[offset + 3];
        const front = (z - cz) / (Math.hypot(x - cx, y - cy, z - cz) || 1e-6); // +1 front, -1 back

        if (/UpLeg$/.test(bone)) {
          regions.quads[v] += weight * facing(front) * (along > 0.06 ? 1 : 0);
          regions.hams[v] += weight * facing(-front) * Math.min(1, along / 0.35);
          regions.glutes[v] += weight * facing(-front) * (along < 0.33 ? 1 : 0);
        } else if (/Leg$/.test(bone)) {
          regions.calves[v] += weight * facing(-front) * (along < 0.6 ? 1 : 0);
          if (along < 0.1) regions.quads[v] += weight * facing(front) * 0.6;
        } else if (bone === 'Hips') {
          if (y < hipsY + 0.01) regions.glutes[v] += weight * facing(-front);
          else regions.lowback[v] += weight * facing(-front);
          if (y > hipsY - 0.04) regions.core[v] += weight * facing(front) * 0.6;
        } else if (bone === 'Spine' || bone === 'Spine1') {
          regions.core[v] += weight * facing(front);
          regions.lowback[v] += weight * facing(-front) * (bone === 'Spine' ? 1 : 0.5);
          if (bone === 'Spine1') regions.back[v] += weight * facing(-front) * 0.6;
        } else if (bone === 'Spine2') {
          regions.chest[v] += weight * facing(front);
          regions.back[v] += weight * facing(-front);
        } else if (/Shoulder$/.test(bone)) {
          regions.delts[v] += weight * 0.7;
          regions.back[v] += weight * facing(-front) * 0.4;
        } else if (/^(Left|Right)Arm$/.test(bone)) {
          if (along < 0.32) regions.delts[v] += weight;
          else {
            regions.biceps[v] += weight * facing(front);
            regions.triceps[v] += weight * facing(-front);
          }
        } else if (/ForeArm$/.test(bone) && along < 0.12) {
          regions.biceps[v] += weight * facing(front) * 0.5;
        }
      }
    }
    for (const key of MUSCLE_KEYS)
      for (let v = 0; v < count; v++) regions[key][v] = Math.min(1, regions[key][v]);
    this.regions = regions;
  }

  /** Thin/avg/muscular and female/male: scales vertices around their bones. */
  setShape(body, sex) {
    const out = new THREE.Vector3();
    for (const prep of this.preps) {
      const factors = prep.boneNames.map((name) => shapeFactor(name, body, sex));
      const isHipArea = prep.boneNames.map((name) => name === 'Hips' || /UpLeg$/.test(name));
      for (let v = 0; v < prep.count; v++) {
        const x = prep.bindPos[v * 3];
        const y = prep.bindPos[v * 3 + 1];
        const z = prep.bindPos[v * 3 + 2];
        let nx = 0;
        let ny = 0;
        let nz = 0;
        let totalWeight = 0;
        let hipWeight = 0;
        for (let k = 0; k < 4; k++) {
          const weight = prep.skinWeight[v * 4 + k];
          if (weight <= 0) continue;
          const boneIdx = prep.skinIndex[v * 4 + k];
          const offset = v * 16 + k * 4;
          const cx = prep.closest[offset];
          const cy = prep.closest[offset + 1];
          const cz = prep.closest[offset + 2];
          const factor = factors[boneIdx];
          nx += weight * (cx + (x - cx) * factor);
          ny += weight * (cy + (y - cy) * factor);
          nz += weight * (cz + (z - cz) * factor);
          totalWeight += weight;
          if (
            isHipArea[boneIdx] &&
            (prep.boneNames[boneIdx] === 'Hips' || prep.closest[offset + 3] < 0.45)
          ) {
            hipWeight += weight;
          }
        }
        if (totalWeight < 1) {
          nx += (1 - totalWeight) * x;
          ny += (1 - totalWeight) * y;
          nz += (1 - totalWeight) * z;
        }
        if (sex === 'f' && hipWeight > 0) nx += Math.sign(x) * 0.008 * hipWeight; // wider hips
        out.set(nx, ny, nz).applyMatrix4(prep.bindInverse);
        prep.positions.setXYZ(v, out.x, out.y, out.z);
      }
      prep.positions.needsUpdate = true;
      prep.mesh.geometry.computeBoundingSphere();
    }
    this.ponytail.visible = sex === 'f';
    this.baseColor = new THREE.Color(sex === 'f' ? 0xeae6dd : 0xcabfb2).convertSRGBToLinear();
    this.joints.material.color.set(sex === 'f' ? 0x163038 : 0x1c3840);
    this.paint(1);
  }

  setMuscles(muscles, enabled) {
    this.muscles = muscles;
    this.musclesOn = enabled;
    this.paint(1);
  }

  /** Writes vertex colors: base color blended to red by muscle involvement × intensity. */
  paint(intensity) {
    const colorAttr = this.body.geometry.attributes.color;
    const colors = colorAttr.array;
    const base = this.baseColor;
    const hot = this.hotColor;
    const active =
      this.musclesOn && this.muscles
        ? Object.keys(this.muscles).filter((key) => this.regions[key])
        : [];

    for (let v = 0; v < colorAttr.count; v++) {
      let heat = 0;
      for (const key of active) {
        const value = this.regions[key][v] * (this.muscles[key] ?? 0);
        if (value > heat) heat = value;
      }
      heat = Math.min(1, heat * 1.25) * intensity;
      colors[v * 3] = base.r + (hot.r - base.r) * heat;
      colors[v * 3 + 1] = base.g + (hot.g - base.g) * heat;
      colors[v * 3 + 2] = base.b + (hot.b - base.b) * heat;
    }
    colorAttr.needsUpdate = true;
  }

  /** Copies the skeleton's current pose onto the bones. Call every frame after posing it. */
  drive(skeleton) {
    const bones = this.bones;
    const p = skeleton.pivots;
    // hips position
    const hips = p.pelvis.localToWorld(tmpV.fromArray(XBOT_HIPS_OFFSET));
    bones.Hips.parent.updateMatrixWorld(true);
    bones.Hips.position.copy(bones.Hips.parent.worldToLocal(hips));
    for (const [bone, pivot, align] of BONE_MAP) {
      if (!bones[bone]) continue;
      if (pivot) p[pivot].getWorldQuaternion(tmpQ);
      else
        tmpQ.slerpQuaternions(
          p.lumbar.getWorldQuaternion(qLow),
          p.thoracic.getWorldQuaternion(qHigh),
          0.5,
        );
      if (align) tmpQ.multiply(align);
      setWorldQuaternion(bones[bone], tmpQ);
    }

    // gentle pulse on the working muscles (repaint every 4th frame)
    if (this.musclesOn && this.muscles) {
      this.frame = (this.frame + 1) % 4;
      if (!this.frame) this.paint(0.78 + 0.22 * Math.sin(performance.now() / 260));
    }
  }
}
