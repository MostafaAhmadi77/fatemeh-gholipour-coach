// Optional remote copy of the JSON database in Upstash Redis (REST API), used on Vercel where /tmp is
// per-instance and wiped on cold starts. Enabled when the Upstash/Vercel KV env vars are present.
const url = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').replace(
  /\/+$/,
  '',
);
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const KEY = process.env.DB_REDIS_KEY || 'fatemeh-coach:db';

export const isRemoteEnabled = () => Boolean(url && token);

async function command(args) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || data?.error) throw new Error(`Redis: ${data?.error || response.status}`);
  return data.result;
}

/** Returns the saved database object, or null when nothing is saved yet. */
export async function loadRemote() {
  const raw = await command(['GET', KEY]);
  return raw ? JSON.parse(raw) : null;
}

export async function saveRemote(db) {
  await command(['SET', KEY, JSON.stringify(db)]);
}
