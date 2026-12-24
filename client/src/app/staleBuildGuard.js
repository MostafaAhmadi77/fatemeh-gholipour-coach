// After a new deploy, an open tab (or an old cached app) may ask for page files that no longer exist.
// When that happens, reload once to pick up the new build instead of showing an error screen.
const FLAG = 'reloaded-for-new-build';

export function isStaleChunkError(error) {
  const msg = String(error?.message || error || '');
  return /dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(msg);
}

export function reloadForNewBuild() {
  if (sessionStorage.getItem(FLAG)) return false; // already tried once this session
  sessionStorage.setItem(FLAG, '1');
  window.location.reload();
  return true;
}

export function installStaleBuildGuard() {
  window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault();
    reloadForNewBuild();
  });
  window.addEventListener('unhandledrejection', (event) => {
    if (isStaleChunkError(event.reason)) reloadForNewBuild();
  });
  // A successful load clears the flag so the next deploy can reload again.
  window.addEventListener('load', () => setTimeout(() => sessionStorage.removeItem(FLAG), 5000));
}
