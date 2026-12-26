// One editable exercise of the assistant program: name, sets, reps, rest, tempo, note.
import { Icon, TextField } from '@/components/ui';
import { onlyDigits, toPersianDigits } from '@/utils/digits';

export function AiExerciseRow({ exercise, onChange, onRemove }) {
  const number = (key, fallback) => (e) =>
    onChange({ [key]: parseInt(onlyDigits(e.target.value), 10) || fallback });
  return (
    <div className="bg-ink/60 grid grid-cols-3 items-end gap-2 rounded-2xl p-3 sm:grid-cols-[2fr_70px_90px_90px_100px_auto]">
      <TextField
        label="حرکت"
        value={exercise.name}
        onChange={(e) => onChange({ name: e.target.value, moveId: null })}
        className="col-span-3 sm:col-span-1"
        hint={exercise.moveId ? 'در کتابخانه حرکات (سه‌بعدی دارد)' : undefined}
      />
      <TextField
        label="ست"
        inputMode="numeric"
        value={toPersianDigits(exercise.sets)}
        onChange={number('sets', 1)}
      />
      <TextField
        label="تکرار"
        value={exercise.reps}
        onChange={(e) => onChange({ reps: e.target.value })}
      />
      <TextField
        label="استراحت (ث)"
        inputMode="numeric"
        value={toPersianDigits(exercise.restSec)}
        onChange={number('restSec', 0)}
      />
      <TextField
        label="تمپو"
        dir="ltr"
        value={exercise.tempo}
        onChange={(e) => onChange({ tempo: e.target.value })}
      />
      <button
        type="button"
        aria-label="حذف حرکت"
        className="text-danger mb-2.5 justify-self-end"
        onClick={onRemove}
      >
        <Icon name="trash" />
      </button>
      <div className="col-span-3 sm:col-span-6">
        <TextField
          aria-label="نکته اجرا"
          placeholder="نکته اجرا"
          value={exercise.note}
          onChange={(e) => onChange({ note: e.target.value })}
        />
      </div>
    </div>
  );
}
