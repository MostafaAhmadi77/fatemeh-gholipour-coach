// One exercise row: 3D button, name, muscle, "personalised" badge, form-check button, sets × reps
// (+ tempo and coaching note when the program has them, e.g. programs from the AI assistant).
import { Badge, Icon } from '@/components/ui';
import { toPersianDigits } from '@/utils/digits';

export function ExerciseCard({ exercise, move, personalized, on3D, onFormCheck }) {
  return (
    <li className="bg-ink/60 flex flex-wrap items-center gap-3 rounded-2xl p-4">
      <button
        type="button"
        onClick={on3D}
        className="bg-surface-raised text-sage hover:ring-sage grid h-16 w-16 shrink-0 place-items-center rounded-2xl transition hover:ring-1"
        aria-label={`نمایش سه‌بعدی ${move.name}`}
      >
        <Icon name="cube" className="h-7 w-7" />
        <span className="text-[10px] font-bold">سه‌بعدی</span>
      </button>

      <div className="min-w-0 flex-1">
        <b className="text-[15px]">{exercise.name || move.name}</b>
        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          {move.muscle && <Badge>{move.muscle}</Badge>}
          {personalized && <Badge tone="mute">تنظیم‌شده برای تو</Badge>}
          {exercise.tempo && (
            <Badge tone="mute">
              تمپو <span dir="ltr">{toPersianDigits(exercise.tempo)}</span>
            </Badge>
          )}
        </div>
        {exercise.note && <p className="text-mute mt-1.5 text-xs leading-6">{exercise.note}</p>}
        {onFormCheck && (
          <button
            type="button"
            onClick={onFormCheck}
            className="border-line hover:border-sage mt-2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-bold"
          >
            <Icon name="camera" className="h-4 w-4" /> بررسی فرم با دوربین
          </button>
        )}
      </div>

      <div className="text-left">
        <b className="text-lg" dir="ltr">
          {toPersianDigits(exercise.sets)} × {toPersianDigits(exercise.reps)}
        </b>
        <p className="text-mute text-xs">استراحت {toPersianDigits(exercise.restSec)} ثانیه</p>
      </div>
    </li>
  );
}
