// "/athlete" — greeting, today's workout (or next one), start workout, stats, exercise list, reminder.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, EmptyState, Icon, Loader, StatCard } from '@/components/ui';
import { useMe } from '@/hooks/api/useAthletes';
import { useMoves } from '@/hooks/api/useMoves';
import { useTodayWorkout } from '@/hooks/api/usePrograms';
import { ExerciseCard } from '@/features/workout/ExerciseCard';
import { ReminderCard } from '@/features/workout/ReminderCard';
import { useExerciseActions } from '@/features/workout/useExerciseActions';
import { WorkoutPlayer } from '@/features/workout/WorkoutPlayer';
import { latestWeight } from '@/utils/athlete';
import { longDate, weekDayName } from '@/utils/dates';
import { toPersianDigits } from '@/utils/digits';
import { totalSets } from '@/utils/schedule';

export default function TodayPage() {
  const { athleteId, data: athlete, isLoading } = useMe();
  const today = useTodayWorkout(athleteId);
  const { byId } = useMoves();
  const actions = useExerciseActions(athleteId);
  const [playing, setPlaying] = useState(false);

  if (isLoading || today.isLoading) return <Loader />;
  if (!athlete) return <EmptyState title="اطلاعات شاگرد پیدا نشد" />;

  const workout = today.data?.workout ?? null;

  return (
    <div className="flex flex-col gap-5">
      <section className="border-line/60 bg-surface-card relative overflow-hidden rounded-[22px] border p-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-[repeating-linear-gradient(135deg,rgba(198,240,34,.10)_0_1px,transparent_1px_14px)]" />
        <p className="text-mute text-sm">
          {weekDayName()} · {longDate()}
        </p>
        <h1 className="mt-1 text-3xl font-black">سلام {athlete.name} 👋</h1>
        <p className="text-soft mt-2">
          {workout ? (
            workout.isToday ? (
              `امروز ${workout.day.day} است و روز تمرینت.`
            ) : (
              <>
                امروز استراحت داری. جلسه بعدی: <b className="text-white">{workout.day.day}</b>
              </>
            )
          ) : (
            'مربی هنوز برنامه‌ای برایت نفرستاده.'
          )}
        </p>
        {workout?.day.exercises.length > 0 && (
          <Button size="lg" className="mt-5" onClick={() => setPlaying(true)}>
            <Icon name="play" /> شروع تمرین
          </Button>
        )}
      </section>

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <StatCard
          highlight
          value={toPersianDigits(workout?.day.exercises.length ?? 0)}
          label="حرکت"
          icon={<Icon name="dumbbell" />}
        />
        <StatCard
          value={toPersianDigits(workout ? totalSets(workout.day) : 0)}
          label="ست"
          icon={<Icon name="bolt" />}
        />
        <StatCard
          value={toPersianDigits(latestWeight(athlete))}
          label="آخرین وزن (کیلو)"
          icon={<Icon name="scale" />}
        />
      </div>

      {workout && (
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold">
              {workout.isToday ? 'تمرین امروز' : 'جلسه بعد'} · {workout.day.day}
            </h2>
            <Link to="/athlete/program">
              <Button size="sm" variant="ghost">
                کل برنامه
              </Button>
            </Link>
          </div>
          <ul className="flex flex-col gap-2">
            {workout.day.exercises.map((exercise, index) => {
              const move = byId(exercise.moveId);
              return (
                <ExerciseCard
                  key={index}
                  exercise={exercise}
                  move={move}
                  personalized={!!actions.variants[move.id]}
                  on3D={() => actions.open3D(move)}
                  onFormCheck={() => actions.openFormCheck(move, exercise)}
                />
              );
            })}
          </ul>
        </Card>
      )}

      <ReminderCard athleteId={athleteId} />

      {playing && workout && (
        <WorkoutPlayer day={workout.day} moveById={byId} onClose={() => setPlaying(false)} />
      )}
      {actions.modals}
    </div>
  );
}
