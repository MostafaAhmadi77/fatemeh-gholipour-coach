// Reads/writes the logged-in session ({ token, session }) in localStorage.
import { storage } from '@/utils/storage';

const KEY = 'fz_session';

export const getStoredAuth = () => storage.get(KEY, null);
export const getStoredToken = () => getStoredAuth()?.token ?? null;
export const storeAuth = (auth) => storage.set(KEY, auth);
export const clearStoredSession = () => storage.remove(KEY);
