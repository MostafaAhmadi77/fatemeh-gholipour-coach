// Password input with a show/hide toggle.
import { useState } from 'react';
import { Icon, TextField } from '@/components/ui';

export function PasswordField({
  label = 'رمز عبور',
  value,
  onChange,
  error,
  autoComplete = 'current-password',
  hint,
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <TextField
        label={label}
        type={visible ? 'text' : 'password'}
        dir="ltr"
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        error={error}
        hint={hint}
        className="pe-11"
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'پنهان کردن رمز' : 'نمایش رمز'}
        className="text-mute hover:text-gold absolute left-3 top-[34px]"
      >
        <Icon name={visible ? 'x' : 'eye'} className="h-4 w-4" />
      </button>
    </div>
  );
}
