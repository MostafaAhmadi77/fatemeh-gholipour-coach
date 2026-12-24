// Decorative placeholder "photo": layered gradients, soft light and the FG mark.
// Swap for a real <img> later. tone: espresso | gold | blush | sand
import { BrandMark } from '@/components/brand/BrandMark';
import { cn } from '@/utils/cn';

const TONES = {
  espresso: 'from-[#2B1F18] via-[#3B2A20] to-[#15100D] text-gold/40',
  gold: 'from-[#E9D3AA] via-[#D6B985] to-[#A8834F] text-ivory/50',
  blush: 'from-[#F3DED4] via-[#E5C2B4] to-[#C99A8A] text-ivory/60',
  sand: 'from-[#F1E7DA] via-[#E2D3C0] to-[#CBB79E] text-espresso/20',
};

export function ArtPanel({ tone = 'espresso', label, className, children }) {
  return (
    <div
      className={cn(
        'relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br',
        TONES[tone],
        className,
      )}
    >
      <div className="absolute -right-10 -top-10 h-2/3 w-2/3 rounded-full bg-white/15 blur-2xl" />
      <div className="absolute -bottom-16 -left-10 h-1/2 w-3/4 rounded-full bg-black/10 blur-2xl" />
      <svg className="absolute inset-0 h-full w-full opacity-[.07]" aria-hidden="true">
        <defs>
          <pattern
            id="art-lines"
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(35)"
          >
            <line x1="0" y1="0" x2="0" y2="14" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#art-lines)" />
      </svg>
      <BrandMark
        className="absolute bottom-[18%] left-1/2 h-auto w-1/2 -translate-x-1/2"
        strokeWidth={12}
      />
      {children}
      {label && (
        <span className="absolute bottom-3 right-3 rounded-full bg-black/25 px-3 py-1 text-[11px] text-white backdrop-blur">
          {label}
        </span>
      )}
    </div>
  );
}
