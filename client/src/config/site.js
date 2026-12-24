// Site-wide settings: coach name, contact info, demo phones and external URLs.
export const site = {
  coachFirstName: 'سارا',
  coachLastName: 'احمدی',
  coachFullName: 'سارا احمدی',
  title: 'مربی بدنسازی و فیتنس بانوان',
  city: 'اصفهان',
  phoneDisplay: '0912 000 0000',
  phonePersian: '۰۹۱۲۰۰۰۰۰۰۰',
  phoneHref: 'tel:09120000000',
  instagram: '@coach.sara',
  address: 'اصفهان، باشگاه بانوان (آدرس نمونه)',
  panelName: 'FitZone',
  heroImage: '/images/hero.webp',
};

// Demo accounts shown on the login page (the server seeds these).
export const demoAccounts = {
  coachPhone: '۰۹۱۲۰۰۰۰۰۰۰',
  athletePhone: '۰۹۱۲۱۲۳۴۵۶۷',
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
