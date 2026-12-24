// Viewer preferences shared by every 3D stage and saved in localStorage.
//   const { prefs, updatePrefs } = useModelPrefs();
import { useSyncExternalStore } from 'react';
import { storage } from '@/utils/storage';

const KEY = 'fz_model_prefs';
const DEFAULT_PREFS = { mode: 'real', body: 'avg', sex: 'f', muscles: true };

let prefs = { ...DEFAULT_PREFS, ...storage.get(KEY, {}) };
const listeners = new Set();

function updatePrefs(patch) {
  prefs = { ...prefs, ...patch };
  storage.set(KEY, prefs);
  listeners.forEach((listener) => listener());
}

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function useModelPrefs() {
  const current = useSyncExternalStore(subscribe, () => prefs);
  return { prefs: current, updatePrefs };
}
