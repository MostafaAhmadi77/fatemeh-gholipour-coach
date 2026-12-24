// One joint setting: a slider plus a number box, so the coach can drag OR type an exact value
// (an angle in degrees, or centimetres for «جابه‌جایی روی زمین»).
// Typed values are clamped to the joint's anatomical range when the box loses focus / Enter.
import { useEffect, useId, useState } from 'react';
import { parseNumber, toPersianDigits } from '@/utils/digits';

const UNIT_LABEL = { deg: '°', cm: 'سانت' };

export function JointControl({ label, value, min, max, unit = 'deg', onChange }) {
  const u = UNIT_LABEL[unit] ?? '°';
  const id = useId();
  const rounded = Math.round(value);
  const [text, setText] = useState(String(rounded));

  useEffect(() => setText(String(rounded)), [rounded]); // follow slider / undo / presets

  function commit() {
    const typed = parseNumber(text);
    if (!Number.isFinite(typed)) return setText(String(rounded));
    const clamped = Math.min(max, Math.max(min, Math.round(typed)));
    setText(String(clamped));
    if (clamped !== rounded) onChange(clamped);
  }

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-soft text-[12.5px]">
          {label}
        </label>
        <span className="flex items-center gap-1" dir="ltr">
          <input
            type="text"
            inputMode="numeric"
            aria-label={`${label} (${unit === 'cm' ? 'سانتی‌متر' : 'درجه'})`}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
            className="border-line bg-surface text-sage w-16 rounded-lg border px-2 py-1 text-center text-sm font-bold outline-none focus:border-sage"
          />
          <span className="text-mute text-xs">{u}</span>
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="accent-sage w-full"
      />
      <div className="text-mute flex justify-between text-[10.5px]" dir="ltr">
        <span>
          {toPersianDigits(min)}
          {u}
        </span>
        <span>
          {toPersianDigits(max)}
          {u}
        </span>
      </div>
    </div>
  );
}
