// Dialog rendered in a portal. Closes on Escape or clicking the backdrop.
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/utils/cn';
import { Icon } from './Icon';

export function Modal({ open, onClose, title, wide = false, className, children }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          'animate-rise border-line bg-surface relative max-h-[94vh] w-full overflow-auto rounded-t-[26px] border p-5 sm:rounded-[26px]',
          wide ? 'sm:max-w-5xl' : 'sm:max-w-lg',
          className,
        )}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          {title ? <h2 className="text-lg font-bold">{title}</h2> : <span />}
          <button
            type="button"
            aria-label="بستن"
            onClick={onClose}
            className="bg-surface-raised hover:bg-line-strong grid h-9 w-9 place-items-center rounded-full"
          >
            <Icon name="x" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}
