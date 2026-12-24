// Site-wide settings: coach name, contact info, demo logins and external URLs.
export const site = {
  coachName: 'فاطمه قلی‌پور',
  coachFirstName: 'فاطمه',
  coachNameLatin: 'Fatemeh Gholipour',
  title: 'مربی بدنسازی و فیتنس بانوان',
  city: 'تهران',
  phoneDisplay: '0912 000 0000',
  phoneHref: 'tel:09120000000',
  instagram: '@fatemeh.gholipour.fit',
  instagramUrl: 'https://instagram.com/fatemeh.gholipour.fit',
  address: 'تهران، استودیو بانوان (آدرس نمونه)',
  hours: 'شنبه تا پنجشنبه · ۹ تا ۲۰',
};

// Demo accounts shown on the login pages (the server seeds these).
export const demoAccounts = {
  coach: { phone: '۰۹۱۲۰۰۰۰۰۰۰', password: 'coach1234' },
  athlete: { phone: '۰۹۱۲۱۲۳۴۵۶۷', password: 'athlete1234' },
};

// API base URL — empty means "same origin" (/api is proxied to the server in dev).
export const API_URL = import.meta.env.VITE_API_URL || '/api';

// In-browser AI pose model used by camera form check and "move from video".
export const MEDIAPIPE = {
  wasmUrl:
    import.meta.env.VITE_MEDIAPIPE_WASM_URL ||
    'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.20/wasm',
  modelUrl:
    import.meta.env.VITE_MEDIAPIPE_MODEL_URL ||
    'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/1/pose_landmarker_full.task',
};

// Realistic 3D humanoid model (three.js "Xbot", MIT license) in /public/models.
export const HUMANOID_MODEL_URL = '/models/Xbot.glb';
