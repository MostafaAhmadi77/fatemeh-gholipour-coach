// Small bottom toast messages: const toast = useToast(); toast('ذخیره شد ✅')
import { createContext, useCallback, useContext, useRef, useState } from 'react';

const ToastContext = createContext(() => {});
const TOAST_DURATION_MS = 2600;

export function ToastProvider({ children }) {
  const [text, setText] = useState(null);
  const timer = useRef(null);

  const showToast = useCallback((message) => {
    setText(message);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setText(null), TOAST_DURATION_MS);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {text && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 md:bottom-8"
        >
          <p className="animate-rise border-line bg-surface-raised shadow-deep rounded-full border px-5 py-2.5 text-sm">
            {text}
          </p>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
