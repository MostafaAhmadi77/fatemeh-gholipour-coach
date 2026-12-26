// One photo tile: empty = "add" button (opens camera/gallery), filled = preview + remove.
import { useRef } from 'react';
import { Icon } from '@/components/ui';

export function PhotoSlot({ label, dataUrl, onPick, onRemove, busy }) {
  const input = useRef(null);
  return (
    <div className="flex flex-col gap-1.5">
      <div className="border-line bg-ink relative aspect-[3/4] overflow-hidden rounded-2xl border border-dashed">
        {dataUrl ? (
          <>
            <img src={dataUrl} alt={`عکس ${label}`} className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={onRemove}
              aria-label={`حذف عکس ${label}`}
              className="bg-ink/80 text-danger absolute left-2 top-2 grid h-8 w-8 place-items-center rounded-full"
            >
              <Icon name="x" className="h-4 w-4" />
            </button>
          </>
        ) : (
          <button
            type="button"
            disabled={busy}
            onClick={() => input.current?.click()}
            className="text-mute hover:text-sage flex h-full w-full flex-col items-center justify-center gap-2 text-xs"
          >
            <Icon name={busy ? 'clock' : 'camera'} className="h-7 w-7" />
            {busy ? 'در حال آماده‌سازی…' : 'افزودن عکس'}
          </button>
        )}
      </div>
      <span className="text-soft text-center text-[13px] font-bold">{label}</span>
      <input
        ref={input}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = '';
          if (file) onPick(file);
        }}
      />
    </div>
  );
}
