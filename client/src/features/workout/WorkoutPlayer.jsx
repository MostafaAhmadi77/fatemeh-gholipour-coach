// Full-screen guided workout: one set at a time → automatic rest timer (beep + vibration) → done screen.
import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Button, Icon } from '@/components/ui';
import { toPersianDigits } from '@/utils/digits';
import { beep, vibrate } from '@/utils/feedback';
import { RestTimerRing } from './RestTimerRing';
import { useCountdown } from './useCountdown';

export function WorkoutPlayer({ day, moveById, onClose }) {
  const exercises = day.exercises;
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [setIndex, setSetIndex] = useState(0);
  const [stage, setStage] = useState('move'); // 'move' | 'rest' | 'done'

  const timer = useCountdown({
    onTick: (left) => left > 0 && left <= 3 && beep(660, 0.12),
    onDone: () => {
      beep(990, 0.45);
      vibrate([250, 120, 250]);
      setStage('move');
    },
  });

  const totalSets = exercises.reduce((sum, ex) => sum + (ex.sets || 1), 0);
  const doneSets =
    exercises.slice(0, exerciseIndex).reduce((sum, ex) => sum + (ex.sets || 1), 0) + setIndex;
  const progress = stage === 'done' ? 100 : (doneSets / totalSets) * 100;

  // lock page scroll while the player is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const completeSet = useCallback(() => {
    const exercise = exercises[exerciseIndex];
    beep(520, 0.08);
    let nextSet = setIndex + 1;
    let nextExercise = exerciseIndex;
    if (nextSet >= (exercise.sets || 1)) {
      nextExercise += 1;
      nextSet = 0;
    }
    if (nextExercise >= exercises.length) {
      setStage('done');
      return;
    }
    setExerciseIndex(nextExercise);
    setSetIndex(nextSet);
    if (exercise.restSec > 0) {
      timer.start(exercise.restSec);
      setStage('rest');
    }
  }, [exerciseIndex, exercises, setIndex, timer]);

  function close() {
    if (stage === 'done' || window.confirm('تمرین نیمه‌کاره بسته شود؟')) {
      timer.stop();
      onClose();
    }
  }

  const current = exercises[Math.min(exerciseIndex, exercises.length - 1)];
  const move = moveById(current.moveId);

  return createPortal(
    <div
      className="bg-ink fixed inset-0 z-50 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="حالت تمرین"
    >
      {/* top bar: close + progress */}
      <div className="flex items-center gap-3 p-4">
        <button
          type="button"
          onClick={close}
          aria-label="بستن تمرین"
          className="bg-surface-raised grid h-10 w-10 place-items-center rounded-full"
        >
          <Icon name="x" />
        </button>
        <div
          className="bg-surface-raised h-2 flex-1 overflow-hidden rounded-full"
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span
            className="bg-lime block h-full rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-mute text-sm">
          {toPersianDigits(Math.min(exerciseIndex + 1, exercises.length))} از{' '}
          {toPersianDigits(exercises.length)}
        </span>
      </div>

      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
        {stage === 'move' && (
          <>
            <p className="text-mute">
              {day.day} · حرکت {toPersianDigits(exerciseIndex + 1)}
            </p>
            <h2 className="text-3xl font-black">{move.name}</h2>
            <p className="text-lg">
              ست {toPersianDigits(setIndex + 1)} از {toPersianDigits(current.sets)} ·{' '}
              {toPersianDigits(current.reps)} تکرار
            </p>
            <div className="flex gap-1.5" aria-hidden="true">
              {Array.from({ length: current.sets }, (_, i) => (
                <i
                  key={i}
                  className={`h-2.5 w-2.5 rounded-full ${i < setIndex ? 'bg-lime' : 'bg-surface-raised'}`}
                />
              ))}
            </div>
            {move.cue && <p className="text-mute text-sm leading-7">{move.cue}</p>}
            <Button size="lg" onClick={completeSet} autoFocus>
              <Icon name="check" /> ست انجام شد
            </Button>
          </>
        )}

        {stage === 'rest' && (
          <>
            <p className="text-mute">استراحت</p>
            <RestTimerRing secondsLeft={timer.secondsLeft} total={timer.total} />
            <p className="text-mute">
              بعدی: <b className="text-white">{move.name}</b> · ست {toPersianDigits(setIndex + 1)}{' '}
              از {toPersianDigits(current.sets)}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Button variant="ghost" onClick={() => timer.add(15)}>
                <Icon name="plus" className="h-4 w-4" /> ۱۵ ثانیه
              </Button>
              <Button
                onClick={() => {
                  timer.stop();
                  setStage('move');
                }}
              >
                رد کردن استراحت
              </Button>
            </div>
          </>
        )}

        {stage === 'done' && (
          <>
            <div className="bg-lime text-ink grid h-24 w-24 place-items-center rounded-full">
              <Icon name="check" className="h-12 w-12" />
            </div>
            <h2 className="text-2xl font-black">آفرین! تمرین امروز تموم شد</h2>
            <p className="text-mute">
              {toPersianDigits(exercises.length)} حرکت و {toPersianDigits(totalSets)} ست انجام دادی
              💪
            </p>
            <Button onClick={onClose}>بازگشت</Button>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
