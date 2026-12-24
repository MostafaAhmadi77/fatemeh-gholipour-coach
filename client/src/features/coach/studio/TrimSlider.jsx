// Two sliders to choose the start/end of the useful part of the video.
import { toPersianDigits } from '@/utils/digits';

export function TrimSlider({ duration, range, onChange }) {
  const [start, end] = range;
  return (
    <div className="flex flex-col gap-1">
      <div className="text-soft flex justify-between text-xs">
        <span>برش ویدیو</span>
        <b className="text-gold" dir="ltr">
          {toPersianDigits(start.toFixed(1))}s – {toPersianDigits(end.toFixed(1))}s
        </b>
      </div>
      <input
        type="range"
        aria-label="شروع"
        className="accent-gold"
        min={0}
        max={duration}
        step={0.1}
        value={start}
        onChange={(event) => onChange([Math.min(+event.target.value, end - 0.3), end])}
      />
      <input
        type="range"
        aria-label="پایان"
        className="accent-gold"
        min={0}
        max={duration}
        step={0.1}
        value={end}
        onChange={(event) => onChange([start, Math.max(+event.target.value, start + 0.3)])}
      />
    </div>
  );
}
