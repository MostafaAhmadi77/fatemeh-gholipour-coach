// Error screen for any route. A missing page file after a new deploy just reloads the site once.
import { useEffect } from 'react';
import { Link, useRouteError } from 'react-router-dom';
import { isStaleChunkError, reloadForNewBuild } from './staleBuildGuard';

export default function RouteError() {
  const error = useRouteError();
  const stale = isStaleChunkError(error);

  useEffect(() => {
    if (stale) reloadForNewBuild();
  }, [stale]);

  return (
    <div dir="rtl" className="grid min-h-screen place-items-center bg-ink p-6 text-center text-white">
      <div className="max-w-md space-y-4">
        <h1 className="text-2xl font-bold">{stale ? 'نسخه‌ی جدید سایت در حال بارگذاری…' : 'مشکلی پیش آمد'}</h1>
        <p className="text-mute">صفحه را دوباره بارگذاری کنید.</p>
        <div className="flex justify-center gap-3">
          <button onClick={() => window.location.reload()} className="rounded-full bg-sage px-6 py-2 font-bold text-ink">
            بارگذاری مجدد
          </button>
          <Link to="/" className="rounded-full border border-white/40 px-6 py-2">صفحه اصلی</Link>
        </div>
      </div>
    </div>
  );
}
