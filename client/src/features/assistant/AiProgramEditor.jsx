// The assistant's program, fully editable by the coach before approval
// (title, summary, warm-up, days & exercises, correctives, weekly progression, cool-down).
import {
  Button,
  Card,
  CardTitle,
  Icon,
  SelectField,
  TextAreaField,
  TextField,
} from '@/components/ui';
import { WEEK_DAYS } from '@/utils/dates';
import { AiExerciseRow } from './AiExerciseRow';
import { AiItemList } from './AiItemList';

const newExercise = () => ({
  name: '',
  moveId: null,
  sets: 3,
  reps: '12',
  restSec: 60,
  tempo: '',
  note: '',
});

export function AiProgramEditor({ program, onChange }) {
  const set = (patch) => onChange({ ...program, ...patch });
  const setDay = (index, patch) =>
    set({ days: program.days.map((d, i) => (i === index ? { ...d, ...patch } : d)) });
  const setExercise = (dayIndex, exIndex, patch) =>
    setDay(dayIndex, {
      exercises: program.days[dayIndex].exercises.map((ex, i) =>
        i === exIndex ? { ...ex, ...patch } : ex,
      ),
    });
  function addDay() {
    const used = new Set(program.days.map((d) => d.day));
    const day = WEEK_DAYS.find((name) => !used.has(name)) ?? 'شنبه';
    set({ days: [...program.days, { day, focus: '', exercises: [newExercise()] }] });
  }

  return (
    <div className="flex flex-col gap-4">
      <Card className="flex flex-col gap-3">
        <CardTitle>برنامه پیشنهادی (قابل ویرایش)</CardTitle>
        <TextField
          label="عنوان برنامه"
          value={program.title}
          onChange={(e) => set({ title: e.target.value })}
        />
        <TextAreaField
          label="خلاصه برای شاگرد"
          value={program.summary}
          onChange={(e) => set({ summary: e.target.value })}
        />
        <TextField
          label="تقسیم‌بندی هفتگی"
          value={program.split}
          onChange={(e) => set({ split: e.target.value })}
        />
        <AiItemList
          title="گرم کردن"
          items={program.warmup}
          onChange={(warmup) => set({ warmup })}
        />
      </Card>

      {program.days.map((day, dayIndex) => (
        <Card key={dayIndex} className="flex flex-col gap-3">
          <div className="flex flex-wrap items-end gap-2">
            <SelectField
              aria-label="روز"
              value={day.day}
              onChange={(e) => setDay(dayIndex, { day: e.target.value })}
              className="w-36"
            >
              {WEEK_DAYS.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </SelectField>
            <div className="min-w-[140px] flex-1">
              <TextField
                aria-label="تمرکز روز"
                placeholder="تمرکز روز"
                value={day.focus}
                onChange={(e) => setDay(dayIndex, { focus: e.target.value })}
              />
            </div>
            <button
              type="button"
              aria-label="حذف روز"
              className="text-danger mb-2.5"
              onClick={() => set({ days: program.days.filter((_, i) => i !== dayIndex) })}
            >
              <Icon name="trash" />
            </button>
          </div>
          {day.exercises.map((exercise, exIndex) => (
            <AiExerciseRow
              key={exIndex}
              exercise={exercise}
              onChange={(patch) => setExercise(dayIndex, exIndex, patch)}
              onRemove={() =>
                setDay(dayIndex, { exercises: day.exercises.filter((_, i) => i !== exIndex) })
              }
            />
          ))}
          <Button
            size="sm"
            variant="ghost"
            className="self-start"
            onClick={() => setDay(dayIndex, { exercises: [...day.exercises, newExercise()] })}
          >
            <Icon name="plus" className="h-4 w-4" /> افزودن حرکت
          </Button>
        </Card>
      ))}
      <Button variant="ghost" className="self-start" onClick={addDay}>
        <Icon name="plus" className="h-4 w-4" /> افزودن روز
      </Button>

      <Card className="flex flex-col gap-4">
        <AiItemList
          title="حرکات اصلاحی"
          items={program.correctives}
          onChange={(correctives) => set({ correctives })}
        />
        <div className="flex flex-col gap-2">
          <p className="text-sage text-sm font-bold">پیشرفت هفته‌به‌هفته</p>
          {program.progression.map((step, i) => (
            <div key={i} className="grid grid-cols-[70px_1fr] gap-2">
              <TextField
                aria-label="هفته"
                value={step.week}
                onChange={(e) =>
                  set({
                    progression: program.progression.map((p, j) =>
                      j === i ? { ...p, week: e.target.value } : p,
                    ),
                  })
                }
              />
              <TextField
                aria-label="برنامه پیشرفت"
                value={step.text}
                onChange={(e) =>
                  set({
                    progression: program.progression.map((p, j) =>
                      j === i ? { ...p, text: e.target.value } : p,
                    ),
                  })
                }
              />
            </div>
          ))}
        </div>
        <TextField
          label="سرد کردن"
          value={program.cooldown}
          onChange={(e) => set({ cooldown: e.target.value })}
        />
      </Card>
    </div>
  );
}
