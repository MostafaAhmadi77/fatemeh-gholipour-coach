// Labeled range input showing the current value (used in the 3D studio).
import { useId } from 'react';

export function RangeSlider({ label, value, min, max, step = 1, format = String, onChange }) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-soft flex justify-between text-[12.5px]">
        <span>{label}</span>
        <b className="text-sage font-bold" dir="ltr">
          {format(value)}
        </b>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="accent-sage w-full"
      />
    </div>
  );
}
