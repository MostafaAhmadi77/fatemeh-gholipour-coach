// Name, worked muscles, coaching cue, then save to the library and send to athletes.
import { Button, Chip, TextAreaField, TextField } from '@/components/ui';
import { MUSCLE_KEYS, MUSCLE_LABELS } from '../muscles';

export function MoveDetailsForm({
  details,
  onChange,
  athletes,
  sendTo,
  onToggleAthlete,
  onSave,
  saving,
  editing,
}) {
  const toggleMuscle = (key) => {
    const muscles = { ...details.muscles };
    if (muscles[key]) delete muscles[key];
    else muscles[key] = 1;
    onChange({ muscles });
  };
  return (
    <div className="flex flex-col gap-3">
      <TextField
        label="نام حرکت"
        value={details.name}
        onChange={(e) => onChange({ name: e.target.value })}
        placeholder="مثلاً اسکات سومو با دمبل"
      />
      <div>
        <p className="text-soft mb-1.5 text-[13px] font-medium">
          عضلات درگیر (روی آدمک قرمز می‌شوند)
        </p>
        <div className="flex flex-wrap gap-1.5">
          {MUSCLE_KEYS.map((key) => (
            <Chip key={key} on={!!details.muscles[key]} onClick={() => toggleMuscle(key)}>
              {MUSCLE_LABELS[key]}
            </Chip>
          ))}
        </div>
      </div>
      <TextAreaField
        label="نکته‌های اجرا"
        value={details.cue}
        onChange={(e) => onChange({ cue: e.target.value })}
        placeholder="مثلاً: زانو هم‌جهت پنجه، کمر صاف"
      />
      {athletes.length > 0 && (
        <div>
          <p className="text-soft mb-1.5 text-[13px] font-medium">ارسال برای شاگرد (اختیاری)</p>
          <div className="flex flex-wrap gap-1.5">
            {athletes.map((a) => (
              <Chip key={a.id} on={sendTo.includes(a.id)} onClick={() => onToggleAthlete(a.id)}>
                {a.name}
              </Chip>
            ))}
          </div>
        </div>
      )}
      <Button onClick={onSave} disabled={saving}>
        {sendTo.length
          ? 'ذخیره در کتابخانه و ارسال برای شاگرد'
          : editing
            ? 'ذخیره تغییرات حرکت'
            : 'ذخیره در کتابخانه حرکات'}
      </Button>
    </div>
  );
}
