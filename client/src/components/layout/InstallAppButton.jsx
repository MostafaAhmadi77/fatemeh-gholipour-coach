// Floating "نصب اپ" (install PWA) pill. Uses the browser install prompt, or shows
// "Add to Home Screen" instructions on iPhone. Hidden once installed or dismissed.
import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui';
import { storage } from '@/utils/storage';

const DISMISS_KEY = 'fg_install_dismissed';
const DISMISS_DAYS = 14;

const isStandalone = () =>
  window.matchMedia?.('(display-mode: standalone)').matches === true ||
  navigator.standalone === true;
const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
const wasDismissedRecently = () => {
  const at = storage.get(DISMISS_KEY, null);
  return at && Date.now() - at < DISMISS_DAYS * 86_400_000;
};

export function InstallAppButton() {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [installed, setInstalled] = useState(isStandalone);
  const [dismissed, setDismissed] = useState(wasDismissedRecently);
  const [showIosTip, setShowIosTip] = useState(false);

  useEffect(() => {
    const onPrompt = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    const onInstalled = () => {
      setInstallPrompt(null);
      setInstalled(true);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (installed || dismissed || (!installPrompt && !isIos())) return null;

  async function install() {
    if (installPrompt) {
      await installPrompt.prompt();
      await installPrompt.userChoice.catch(() => {});
      setInstallPrompt(null);
      return;
    }
    setShowIosTip((open) => !open);
  }

  function dismiss() {
    storage.set(DISMISS_KEY, Date.now());
    setDismissed(true);
  }

  return (
    <div
      className="fixed bottom-24 left-4 z-[70] flex flex-col items-start gap-2 md:bottom-4"
      dir="rtl"
    >
      {showIosTip && (
        <div
          role="note"
          className="border-line bg-surface-card max-w-[300px] rounded-2xl border p-3 text-[13px] leading-7 shadow-xl"
        >
          در Safari دکمه <b className="text-sage">Share</b> (مربع با فلش) را بزن و{' '}
          <b className="text-sage">Add to Home Screen</b> را انتخاب کن تا پنل فاطمه قلی‌پور مثل اپ
          روی گوشی نصب شود.
        </div>
      )}
      <div className="bg-sage text-ink flex items-center gap-1 rounded-full py-1 pe-1 ps-4 shadow-xl">
        <button
          type="button"
          onClick={install}
          className="flex items-center gap-2 text-[13.5px] font-bold"
        >
          <Icon name="upload" className="h-4 w-4 rotate-180" /> نصب اپ
        </button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="بستن"
          className="grid h-7 w-7 place-items-center rounded-full opacity-60 hover:opacity-100"
        >
          <Icon name="x" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
