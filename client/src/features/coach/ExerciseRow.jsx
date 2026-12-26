// One editable exercise inside a program day: move, sets, reps, rest, delete.
import { Icon, SelectField, TextField } from '@/components/ui';
import { onlyDigits, toPersianDigits } from '@/utils/digits';

export function ExerciseRow({ exercise, moves, onChange, onRemove }) {
  return (
    <div className="bg-ink/60 grid grid-cols-2 items-end gap-2 rounded-2xl p-3 sm:grid-cols-[2fr_1fr_1fr_1fr_auto]">
      <SelectField
        label="حرکت"
        value={exercise.moveId}
        onChange={(event) => onChange({ moveId: event.target.value, name: undefined })}
        className="col-span-2 sm:col-span-1"
      >
        {!moves.some((m) => m.id === exercise.moveId) && (
          <option value={exercise.moveId}>{exercise.name || exercise.moveId}</option>
        )}
        {moves.map((move) => (
          <option key={move.id} value={move.id}>
            {move.name}
          </option>
        ))}
      </SelectField>
      <TextField
        label="ست"
        inputMode="numeric"
        value={toPersianDigits(exercise.sets)}
        onChange={(event) => onChange({ sets: parseInt(onlyDigits(event.target.value), 10) || 1 })}
      />
      <TextField
        label="تکرار"
        value={exercise.reps}
        onChange={(event) => onChange({ reps: event.target.value })}
      />
      <TextField
        label="استراحت (ثانیه)"
        inputMode="numeric"
        value={toPersianDigits(exercise.restSec)}
        onChange={(event) =>
          onChange({ restSec: parseInt(onlyDigits(event.target.value), 10) || 0 })
        }
      />
      <button type="button" aria-label="حذف حرکت" className="text-danger mb-2.5" onClick={onRemove}>
        <Icon name="x" />
      </button>
    </div>
  );
}
