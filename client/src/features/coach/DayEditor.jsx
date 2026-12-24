// One training day in the program editor: day picker, exercises, add exercise, delete day.
import { Button, Card, Icon, SelectField } from '@/components/ui';
import { newExercise } from '@/data/programTemplates';
import { WEEK_DAYS } from '@/utils/dates';
import { ExerciseRow } from './ExerciseRow';

export function DayEditor({ day, moves, onChange, onRemove }) {
  const updateExercise = (index, patch) =>
    onChange({ exercises: day.exercises.map((ex, i) => (i === index ? { ...ex, ...patch } : ex)) });
  const removeExercise = (index) =>
    onChange({ exercises: day.exercises.filter((_, i) => i !== index) });

  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <SelectField
          aria-label="روز"
          value={day.day}
          onChange={(event) => onChange({ day: event.target.value })}
          className="w-40"
        >
          {WEEK_DAYS.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </SelectField>
        <span className="flex-1" />
        <button type="button" aria-label="حذف روز" className="text-danger" onClick={onRemove}>
          <Icon name="trash" />
        </button>
      </div>

      {day.exercises.map((exercise, index) => (
        <ExerciseRow
          key={index}
          exercise={exercise}
          moves={moves}
          onChange={(patch) => updateExercise(index, patch)}
          onRemove={() => removeExercise(index)}
        />
      ))}

      <Button
        size="sm"
        variant="ghost"
        className="self-start"
        onClick={() => onChange({ exercises: [...day.exercises, newExercise()] })}
      >
        <Icon name="plus" className="h-4 w-4" /> افزودن حرکت
      </Button>
    </Card>
  );
}
