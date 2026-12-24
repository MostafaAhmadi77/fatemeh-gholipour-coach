// Old moves stored 11 numbers per pose (see ../poseMath.js). These convert them to and from
// the new joint poses so old custom moves and video-made moves still play.
import { clampPose } from './joints';

/** [fwd, down, torso, arm, forearm, hipF, kneeF, ankleF, hipB, kneeB, ankleB] -> pose */
export function legacyToPose(p = []) {
  const n = (i) => Number(p[i]) || 0;
  const torso = n(2);
  const leg = (hip, knee, ankle) => [
    { flex: torso - n(hip) },
    { bend: Math.max(0, n(knee)) },
    { point: n(ankle) },
  ];
  const [lHip, lKnee, lAnkle] = leg(5, 6, 7);
  const [rHip, rKnee, rAnkle] = leg(8, 9, 10);
  const arm = { front: -n(3), side: 6 };
  const elbow = { bend: Math.max(0, -n(4)) };
  return clampPose({
    body: { pitch: torso },
    lShoulder: arm,
    rShoulder: arm,
    lElbow: elbow,
    rElbow: elbow,
    lHip,
    lKnee,
    lAnkle,
    rHip,
    rKnee,
    rAnkle,
  });
}

/** pose -> old 11 numbers (kept on saved moves for the camera form check and old app versions). */
export function poseToLegacy(pose = {}) {
  const g = (id, key) => pose[id]?.[key] ?? 0;
  const pitch = g('body', 'pitch');
  const r1 = (v) => Math.round(v * 10) / 10;
  return [
    0,
    0,
    pitch + g('spine', 'flex'),
    -g('lShoulder', 'front'),
    -g('lElbow', 'bend'),
    pitch - g('lHip', 'flex'),
    g('lKnee', 'bend'),
    g('lAnkle', 'point'),
    pitch - g('rHip', 'flex'),
    g('rKnee', 'bend'),
    g('rAnkle', 'point'),
  ].map(r1);
}

/** A clip from an old move: recorded frames (video) or a start/end pair. */
export function legacyClip(move) {
  if (move.seq?.frames?.length > 2) {
    return {
      frames: move.seq.frames.map((f) => ({ pose: legacyToPose(f), hold: 0 })),
      linear: true,
      fps: move.seq.fps || 10,
      props: { equipment: move.dumbbells ? 'dumbbells' : 'none' },
    };
  }
  if (Array.isArray(move.pose) && move.pose.length === 2) {
    return {
      frames: move.pose.map((p) => ({ pose: legacyToPose(p), hold: 0.3 })),
      props: { equipment: move.dumbbells ? 'dumbbells' : 'none' },
    };
  }
  return null;
}
