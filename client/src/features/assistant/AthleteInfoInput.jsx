// Request form step: structured athlete info (age, level, days, goal, injuries, posture…, plus a
// collapsible «اطلاعات بیشتر») and free notes. Prefilled from athlete.profile; saved back on generate.
import { useEffect, useState } from 'react';
import { Icon, SelectField, TextAreaField, TextField } from '@/components/ui';
import { useAthlete } from '@/hooks/api/useAthletes';
import { cn } from '@/utils/cn';
import { toPersianDigits } from '@/utils/digits';
import { ALL_FIELDS, MAIN_FIELDS, MORE_FIELDS } from './profileFields';

function Field({ field, value, onChange }) {
  const common = {
    label: field.label,
    value: value ?? '',
    onChange: (e) => onChange(e.target.value),
  };
  if (field.options)
    return (
      <SelectField {...common}>
        {field.options.map((o) => (
          <option key={o} value={o}>
            {o || '—'}
          </option>
        ))}
      </SelectField>
    );
  return (
    <TextField
      {...common}
      placeholder={field.placeholder}
      inputMode={field.numeric ? 'numeric' : undefined}
      dir={field.numeric ? 'ltr' : undefined}
    />
  );
}

export function AthleteInfoInput({ athleteId, value, onChange }) {
  const { data: athlete } = useAthlete(athleteId);
  const [more, setMore] = useState(false);
  const setProfile = (key, v) => onChange({ ...value, profile: { ...value.profile, [key]: v } });

  // Prefill once from the saved athlete profile (only fields still empty).
  useEffect(() => {
    const saved = athlete?.profile;
    if (!saved) return;
    onChange((current) => {
      const profile = { ...current.profile };
      for (const { key, numeric } of ALL_FIELDS)
        if (saved[key] != null && (!profile[key] || key === 'level'))
          profile[key] = numeric ? toPersianDigits(saved[key]) : String(saved[key]);
      return { ...current, profile };
    });
    if (MORE_FIELDS.some((f) => saved[f.key])) setMore(true);
  }, [athlete, onChange]);

  const grid = (fields) => (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {fields.map((field) => (
        <div key={field.key} className={cn(field.wide && 'col-span-2')}>
          <Field
            field={field}
            value={value.profile[field.key]}
            onChange={(v) => setProfile(field.key, v)}
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col gap-3">
      {grid(MAIN_FIELDS)}
      <button
        type="button"
        onClick={() => setMore((m) => !m)}
        className="text-sage flex items-center gap-1 self-start text-xs font-bold"
        aria-expanded={more}
      >
        <Icon name="plus" className={cn('h-4 w-4 transition', more && 'rotate-45')} />
        اطلاعات بیشتر (سابقه، تجهیزات، سبک زندگی، بیماری/دارو، خواب، استرس، تغذیه)
      </button>
      {more && grid(MORE_FIELDS)}
      <TextAreaField
        label="نکات آزاد"
        value={value.notes}
        onChange={(e) => onChange({ ...value, notes: e.target.value })}
        placeholder="هر چیز دیگری که دستیار باید بداند"
        className="min-h-[70px] leading-7"
      />
    </div>
  );
}
