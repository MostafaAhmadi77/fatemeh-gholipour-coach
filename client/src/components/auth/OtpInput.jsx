// Five boxes for the one-time code. Supports paste and backspace to previous box.
import { useRef } from 'react';
import { onlyDigits, toPersianDigits } from '@/utils/digits';

export function OtpInput({ value, onChange, length = 5 }) {
  const inputs = useRef([]);
  const boxes = value.padEnd(length, ' ').slice(0, length).split('');

  function handleChange(index, raw) {
    const digits = onlyDigits(raw);
    if (digits.length > 1) {
      // pasted the whole code
      const next = (value.slice(0, index) + digits).slice(0, length);
      onChange(next);
      inputs.current[Math.min(next.length, length - 1)]?.focus();
      return;
    }
    const chars = value.padEnd(length, ' ').split('');
    chars[index] = digits || ' ';
    onChange(chars.join('').trimEnd());
    if (digits && index < length - 1) inputs.current[index + 1]?.focus();
  }

  return (
    <div className="flex justify-center gap-2" dir="ltr">
      {boxes.map((char, index) => (
        <input
          key={index}
          ref={(el) => (inputs.current[index] = el)}
          inputMode="numeric"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          aria-label={`رقم ${index + 1}`}
          value={char.trim() ? toPersianDigits(char) : ''}
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Backspace' && !char.trim() && index > 0)
              inputs.current[index - 1]?.focus();
          }}
          className="border-line bg-ink focus:border-lime h-14 w-12 rounded-xl border text-center text-xl font-bold outline-none"
        />
      ))}
    </div>
  );
}
