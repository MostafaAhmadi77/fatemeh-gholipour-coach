// The one place that talks HTTP. Adds the login token and turns errors into readable messages.
import { API_URL } from '@/config/site';
import { getStoredToken, clearStoredSession } from '@/context/sessionStorage';

async function request(method, path, body) {
  const token = getStoredToken();
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      ...(body !== undefined && { 'Content-Type': 'application/json' }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (response.status === 401 && token) {
    clearStoredSession();
    window.dispatchEvent(new Event('fz-session-expired'));
  }
  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.message || 'ارتباط با سرور برقرار نشد؛ دوباره امتحان کن');
  return data;
}

export const http = {
  get: (path) => request('GET', path),
  post: (path, body = {}) => request('POST', path, body),
  put: (path, body = {}) => request('PUT', path, body),
  patch: (path, body = {}) => request('PATCH', path, body),
  delete: (path) => request('DELETE', path),
};
