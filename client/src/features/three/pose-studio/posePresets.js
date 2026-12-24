// Ready-made starting poses (one tap in the studio), whole-body orientations and camera presets.
// The poses themselves are in ../rig/poseLibrary.js.
import * as P from '../rig/poseLibrary';

export const POSE_PRESETS = [
  { id: 'stand', label: 'ایستاده', pose: P.STAND },
  { id: 'squat', label: 'اسکات پایین', pose: P.SQUAT },
  { id: 'lunge', label: 'لانج', pose: P.LUNGE },
  { id: 'plank', label: 'پلانک', pose: P.PLANK },
  { id: 'pushDown', label: 'شنا (پایین)', pose: P.PUSH_UP_LOW, props: { mat: true } },
  { id: 'pushUp', label: 'شنا (بالا)', pose: P.PUSH_UP_TOP, props: { mat: true } },
  { id: 'seated', label: 'نشسته', pose: P.SEATED },
  { id: 'supine', label: 'خوابیده به پشت', pose: P.SUPINE, props: { mat: true } },
  { id: 'bridge', label: 'پل باسن', pose: P.BRIDGE_UP, props: { mat: true } },
  { id: 'armsUp', label: 'دست‌ها بالای سر', pose: P.ARMS_UP },
  { id: 'quad', label: 'چهار دست و پا', pose: P.QUAD, props: { mat: true } },
  { id: 'crunch', label: 'کرانچ', pose: P.CRUNCH_UP, props: { mat: true } },
  { id: 'deadlift', label: 'ددلیفت پایین', pose: P.DL_LOW, props: { equipment: 'barbell' } },
];

/** Whole-body orientation: only the body's tilt changes (+ hips for sitting). */
export const ORIENTATIONS = [
  { id: 'stand', label: 'ایستاده', body: { pitch: 0, roll: 0 } },
  {
    id: 'sit',
    label: 'نشسته',
    body: { pitch: -6, roll: 0 },
    hips: { flex: 84 },
    knees: { bend: 0 },
  },
  { id: 'back', label: 'خوابیده', body: { pitch: -90, roll: 0 } },
  { id: 'front', label: 'دمر', body: { pitch: 90, roll: 0 } },
];

export const CAMERA_PRESETS = [
  { id: 'front', label: 'جلو', az: 0, el: 6 },
  { id: 'side', label: 'بغل', az: 90, el: 4 },
  { id: 'top', label: 'بالا', az: 20, el: 80 },
  { id: 'three', label: 'سه‌رخ', az: 40, el: 14 },
];

export const EQUIPMENT_OPTIONS = [
  { id: 'none', label: 'بدون وسیله' },
  { id: 'dumbbells', label: 'دمبل' },
  { id: 'barbell', label: 'هالتر' },
  { id: 'kettlebell', label: 'کتل‌بل' },
];
