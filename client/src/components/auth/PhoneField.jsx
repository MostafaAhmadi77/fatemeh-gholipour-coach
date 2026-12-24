// Mobile number input (Persian digits, max 11) used by both login pages.
import { TextField } from '@/components/ui';
import { onlyDigits, toPersianDigits } from '@/utils/digits';

export function PhoneField({ value, onChange, error }) {
  return (
    <TextField
      label="شماره موبایل"
      dir="ltr"
      inputMode="tel"
      placeholder="09xxxxxxxxx"
      value={value}
      onChange={(e) => onChange(toPersianDigits(onlyDigits(e.target.value)).slice(0, 11))}
      error={error}
    />
  );
}
