// Turns a side-view video of the coach into a 3D move:
// 1) sample frames at 10 fps and run MediaPipe pose detection on each
// 2) smooth landmarks (One-Euro filter)  3) convert to the 11-number poses  4) trim + pick key poses.
import { clampPose } from '@/features/three/poseMath';
import { detectPose, getPoseDetector } from '@/features/formCheck/poseDetector';

const SAMPLE_FPS = 10;
const MAX_SECONDS = 30;
const RAD_TO_DEG = 180 / Math.PI;

// MediaPipe landmark indexes [left, right]
const SHOULDER = [11, 12];
const ELBOW = [13, 14];
const WRIST = [15, 16];
const HIP = [23, 24];
const KNEE = [25, 26];
const ANKLE = [27, 28];
const HEEL = [29, 30];
const TOE = [31, 32];

/** One-Euro filter: removes jitter but keeps fast movements responsive. */
class OneEuroFilter {
  value = null;
  derivative = 0;
  time = 0;
  constructor(minCutoff = 1.4, beta = 0.35, derivativeCutoff = 1) {
    this.minCutoff = minCutoff;
    this.beta = beta;
    this.derivativeCutoff = derivativeCutoff;
  }
  filter(x, t) {
    if (this.value === null) {
      this.value = x;
      this.time = t;
      return x;
    }
    const dt = Math.max(0.001, t - this.time);
    const alpha = (cutoff) => 1 / (1 + 1 / (2 * Math.PI * cutoff * dt));
    this.derivative += alpha(this.derivativeCutoff) * ((x - this.value) / dt - this.derivative);
    const cutoff = this.minCutoff + this.beta * Math.abs(this.derivative);
    this.value += alpha(cutoff) * (x - this.value);
    this.time = t;
    return this.value;
  }
}

function smoothFrames(frames) {
  const filters = new Map();
  const smooth = (key, value, t) => {
    if (!filters.has(key)) filters.set(key, new OneEuroFilter());
    return filters.get(key).filter(value, t);
  };
  return frames.map(({ t, world, image }) => ({
    t,
    world: world.map((p, i) => ({
      x: smooth(`wx${i}`, p.x, t),
      y: smooth(`wy${i}`, p.y, t),
      z: smooth(`wz${i}`, p.z, t),
      visibility: p.visibility,
    })),
    image: image.map((p, i) => ({
      x: smooth(`ix${i}`, p.x, t),
      y: smooth(`iy${i}`, p.y, t),
      z: p.z,
      visibility: p.visibility,
    })),
  }));
}

const wrapAngle = (angle) => {
  let a = angle;
  while (a > 180) a -= 360;
  while (a <= -180) a += 360;
  return a;
};

/** Landmark frames -> list of 11-number poses. */
function framesToPoses(frames, aspect = 16 / 9) {
  if (!frames.length) return [];

  // which way is the person facing, and which side is closer to the camera?
  let facingSum = 0;
  let leftVisible = 0;
  let rightVisible = 0;
  for (const { world } of frames) {
    facingSum += world[31].x - world[29].x + (world[32].x - world[30].x);
    for (const i of [11, 13, 15, 23, 25, 27]) {
      leftVisible += world[i].visibility ?? 0;
      rightVisible += world[i + 1].visibility ?? 0;
    }
  }
  const facing = facingSum >= 0 ? 1 : -1;
  const near = leftVisible >= rightVisible ? 0 : 1;

  const vector = (a, b) => ({ dx: facing * (b.x - a.x), dy: b.y - a.y });
  const limbAngle = (v) => Math.atan2(-v.dx, v.dy) * RAD_TO_DEG; // 0 = pointing down
  const torsoAngle = (v) => Math.atan2(v.dx, -v.dy) * RAD_TO_DEG; // 0 = pointing up
  const midpoint = (points, a, b) => ({
    x: (points[a].x + points[b].x) / 2,
    y: (points[a].y + points[b].y) / 2,
    z: 0,
  });

  const firstImage = frames[0].image;
  const startHip = midpoint(firstImage, 23, 24);
  const legLength =
    Math.hypot(
      (firstImage[HIP[near]].x - firstImage[ANKLE[near]].x) * aspect,
      firstImage[HIP[near]].y - firstImage[ANKLE[near]].y,
    ) || 0.4;

  let poses = frames.map(({ world, image }) => {
    const torso = torsoAngle(vector(midpoint(world, 23, 24), midpoint(world, 11, 12)));
    const upperArm = limbAngle(vector(world[SHOULDER[near]], world[ELBOW[near]]));
    const forearm = limbAngle(vector(world[ELBOW[near]], world[WRIST[near]]));
    const leg = (side) => {
      const thigh = limbAngle(vector(world[HIP[side]], world[KNEE[side]]));
      const shin = limbAngle(vector(world[KNEE[side]], world[ANKLE[side]]));
      const footVector = vector(world[HEEL[side]], world[TOE[side]]);
      const foot = Math.atan2(footVector.dy, footVector.dx) * RAD_TO_DEG;
      return [thigh, wrapAngle(shin - thigh), wrapAngle(foot - shin)];
    };
    const hip = midpoint(image, 23, 24);
    return [
      ((facing * (hip.x - startHip.x) * aspect) / legLength) * 40,
      ((hip.y - startHip.y) / legLength) * 40,
      torso,
      wrapAngle(upperArm - torso),
      wrapAngle(forearm - upperArm),
      ...leg(near),
      ...leg(1 - near),
    ];
  });

  // unwrap angles so they don't jump by 360°
  for (let j = 2; j < 11; j++) {
    for (let f = 1; f < poses.length; f++) {
      let delta = poses[f][j] - poses[f - 1][j];
      while (delta > 180) {
        poses[f][j] -= 360;
        delta -= 360;
      }
      while (delta < -180) {
        poses[f][j] += 360;
        delta += 360;
      }
    }
  }

  // 3-frame moving average
  poses = poses.map((pose, f) =>
    pose.map((_, j) => {
      let sum = 0;
      let count = 0;
      for (let k = Math.max(0, f - 1); k <= Math.min(poses.length - 1, f + 1); k++) {
        sum += poses[k][j];
        count++;
      }
      return +(sum / count).toFixed(1);
    }),
  );
  return poses;
}

/** Trimmed frames -> { pose: [start, farthest], frames } relative to the first frame. */
export function buildMoveFromFrames(poses) {
  if (!poses.length) throw new Error('empty sequence');
  const [x0, y0] = poses[0];
  const frames = poses.map((pose) => {
    const copy = [...pose];
    copy[0] = +(copy[0] - x0).toFixed(1);
    copy[1] = +(copy[1] - y0).toFixed(1);
    return copy;
  });
  const first = frames[0];
  let farthest = 0;
  let farthestDistance = -1;
  frames.forEach((frame, index) => {
    let distance = Math.abs(frame[1] - first[1]) * 2;
    for (let j = 2; j < 11; j++) distance += Math.abs(frame[j] - first[j]);
    if (distance > farthestDistance) {
      farthestDistance = distance;
      farthest = index;
    }
  });
  return { pose: [clampPose(first), clampPose(frames[farthest])], frames };
}

/** Frame index range [from, to] inside the trim window (seconds). */
export function trimRange(times, startSec, endSec) {
  let from = times.findIndex((t) => t >= startSec);
  if (from < 0) from = 0;
  let to = times.length - 1;
  while (to > from && times[to] > endSec) to--;
  return [from, Math.max(from + 1, to)];
}

function seekTo(video, time) {
  return new Promise((resolve) => {
    const done = () => {
      video.removeEventListener('seeked', done);
      resolve();
    };
    video.addEventListener('seeked', done);
    video.currentTime = time;
    setTimeout(done, 1500);
  });
}

/**
 * Analyses a video Blob. onProgress(0..1), onStatus(text).
 * Returns { poses, times, fps, duration }.
 */
export async function analyzeVideo(blob, onProgress, onStatus, knownSeconds) {
  const detector = await getPoseDetector(onStatus);
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.src = URL.createObjectURL(blob);

  try {
    await new Promise((resolve, reject) => {
      video.onloadeddata = () => resolve();
      video.onerror = () => reject(new Error('ویدیو باز نشد'));
    });
    // recorded webm files often report Infinity duration until we seek to the end
    if (!Number.isFinite(video.duration)) {
      await new Promise((resolve) => {
        const onChange = () => {
          if (!Number.isFinite(video.duration)) return;
          video.removeEventListener('durationchange', onChange);
          resolve();
        };
        video.addEventListener('durationchange', onChange);
        video.currentTime = 1e6;
        setTimeout(resolve, 2500);
      });
    }
    const duration =
      Number.isFinite(video.duration) && video.duration > 0 ? video.duration : (knownSeconds ?? 5);
    const usable = Math.min(duration, MAX_SECONDS);
    const frameCount = Math.max(2, Math.floor(usable * SAMPLE_FPS));
    const aspect = (video.videoWidth || 16) / (video.videoHeight || 9);

    onStatus('در حال تحلیل حرکت در ویدیو…');
    const detected = [];
    for (let i = 0; i < frameCount; i++) {
      const t = i / SAMPLE_FPS;
      await seekTo(video, Math.min(t, Math.max(0, duration - 0.01)));
      try {
        const result = detectPose(detector, video);
        if (result.worldLandmarks?.[0] && result.landmarks?.[0]) {
          detected.push({ t, world: result.worldLandmarks[0], image: result.landmarks[0] });
        }
      } catch {
        // skip unreadable frame
      }
      onProgress((i + 1) / frameCount);
    }
    if (detected.length < 3)
      throw new Error('بدن در ویدیو تشخیص داده نشد. ویدیو را از بغل و تمام‌قد بگیرید.');

    const smoothed = smoothFrames(detected);
    return {
      poses: framesToPoses(smoothed, aspect),
      times: smoothed.map((f) => f.t),
      fps: SAMPLE_FPS,
      duration: usable,
    };
  } finally {
    URL.revokeObjectURL(video.src);
  }
}
