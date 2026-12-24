// Big circular rest countdown.
import { toPersianDigits } from '@/utils/digits';
import { palette } from '@/theme/palette';

const RADIUS = 52;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function RestTimerRing({ secondsLeft, total }) {
  const remaining = secondsLeft / Math.max(1, total);
  return (
    <div className="relative h-56 w-56">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={RADIUS} fill="none" stroke={palette.raised} strokeWidth="8" />
        <circle
          cx="60"
          cy="60"
          r={RADIUS}
          fill="none"
          stroke={palette.sage}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - remaining)}
          className="transition-[stroke-dashoffset] duration-1000 ease-linear"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div>
          <b className="block text-6xl font-black">{toPersianDigits(Math.max(0, secondsLeft))}</b>
          <span className="text-mute text-sm">ثانیه</span>
        </div>
      </div>
    </div>
  );
}
