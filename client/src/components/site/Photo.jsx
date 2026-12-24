// Rounded photo frame for the public site (object-cover, lazy-loaded) with optional caption.
// Falls back to the decorative <ArtPanel> when there is no image.
//   <Photo image={{ src, alt }} className="aspect-[4/3]" label="…">…overlay…</Photo>
import { cn } from '@/utils/cn';
import { ArtPanel } from './ArtPanel';

export function Photo({ image, label, className, imgClassName, eager = false, children }) {
  if (!image?.src) {
    return (
      <ArtPanel label={label} className={className}>
        {children}
      </ArtPanel>
    );
  }
  return (
    <div
      className={cn('bg-surface-raised relative isolate overflow-hidden rounded-[28px]', className)}
    >
      <img
        src={image.src}
        alt={image.alt ?? ''}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={cn('absolute inset-0 h-full w-full object-cover', imgClassName)}
      />
      {children}
      {label && (
        <span className="bg-ink/70 absolute bottom-3 right-3 rounded-full px-3 py-1 text-[11px] text-white backdrop-blur">
          {label}
        </span>
      )}
    </div>
  );
}
