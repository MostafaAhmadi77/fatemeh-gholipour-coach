// Last middleware: turns any thrown error into a JSON response { message }.
import { env } from '../config/env.js';

export function notFoundRoute(req, res) {
  res.status(404).json({ message: `مسیر ${req.method} ${req.originalUrl} وجود ندارد.` });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(error, _req, res, _next) {
  const status = error.status || 500;
  if (status === 413)
    return res.status(413).json({ message: 'حجم ارسال زیاد است؛ عکس‌های کمتر یا کوچک‌تر بفرست.' });
  if (status >= 500) console.error(error);
  res.status(status).json({
    message: status >= 500 && env.isProduction ? 'خطای سرور' : error.message,
  });
}
