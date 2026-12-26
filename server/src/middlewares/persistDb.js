// Keeps the in-memory database in sync with Redis on serverless hosts:
// pull before each API request, push before the response is sent if anything changed.
import { isRemoteEnabled } from '../data/remoteStore.js';
import { pullRemote, pushRemote } from '../data/store.js';

export async function persistDb(req, res, next) {
  if (!isRemoteEnabled()) return next();
  try {
    await pullRemote();
  } catch (error) {
    console.error('db pull failed', error);
  }
  for (const method of ['json', 'send', 'end']) {
    const original = res[method].bind(res);
    res[method] = (...args) => {
      if (res.locals.dbFlushed) return original(...args);
      res.locals.dbFlushed = true;
      pushRemote()
        .catch((error) => console.error('db push failed', error))
        .finally(() => original(...args));
      return res;
    };
  }
  next();
}
