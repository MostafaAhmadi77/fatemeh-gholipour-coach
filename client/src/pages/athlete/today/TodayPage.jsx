// "/athlete" — personalized home: greeting + program type, today's workout (if the program has
// workouts), stats, nutrition and next-booking cards (if enabled), workout reminder.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, EmptyState, Icon, Loader, StatCard } from '@/components/ui';
import { NextBooking, NutritionSummary } from '@/features/athlete/SummaryCards';
import { TodayHero } from '@/features/athlete/TodayHero';
import { useMyModules } from '@/features/athlete/useMyModules';
import { ExerciseCard } from '@/features/workout/ExerciseCard';
import { ReminderCard } from '@/features/workout/ReminderCard';
import { useExerciseActions } from '@/features/workout/useExerciseActions';
import { WorkoutPlayer } from '@/features/workout/WorkoutPlayer';
import { useMe } from '@/hooks/api/useAthletes';
import { useMoves } from '@/hooks/api/useMoves';
import { useTodayWorkout } from '@/hooks/api/usePrograms';
import { latestWeight } from '@/utils/athlete';
import { toPersianDigits } from '@/utils/digits';
import { totalSets } from '@/utils/schedule';

export default function TodayPage() {
  const { athleteId, data: athlete, isLoading } = useMe();
  const { has, programType } = useMyModules();
  const today = useTodayWorkout(has('workout') ? athleteId : null);
  const { byId } = useMoves();
  const actions = useExerciseActions(athleteId);
  const [playing, setPlaying] = useState(false);

  if (isLoading || today.isLoading) return <Loader />;
  if (!athlete) return <EmptyState title="اطلاعات شاگرد پیدا نشد" />;

  const workout = has('workout') ? (today.data?.workout ?? null) : undefined;
  const weight = latestWeight(athlete);

  return (
    <div className="flex flex-col gap-5">
      <TodayHero
        athlete={athlete}
        programType={programType}
        workout={workout}
        onStart={() => setPlaying(true)}
      />

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {has('workout') && (
          <>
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
          </>
        )}
        <StatCard
          highlight={!has('workout')}
          value={weight ? toPersianDigits(weight) : '—'}
          label="آخرین وزن (کیلو)"
          icon={<Icon name="scale" />}
        />
      </div>

      {(has('nutrition') || has('bookings')) && (
        <div className="grid gap-3 sm:grid-cols-2">
          {has('nutrition') && <NutritionSummary athleteId={athleteId} />}
          {has('bookings') && <NextBooking />}
        </div>
      )}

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
                  onFormCheck={
                    has('formCheck') ? () => actions.openFormCheck(move, exercise) : undefined
                  }
                />
              );
            })}
          </ul>
        </Card>
      )}

      {has('workout') && <ReminderCard athleteId={athleteId} />}

      {playing && workout && (
        <WorkoutPlayer day={workout.day} moveById={byId} onClose={() => setPlaying(false)} />
      )}
      {actions.modals}
    </div>
  );
}
