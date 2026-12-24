// "/athlete/program" — the full program, day by day.
import { Card, EmptyState, Loader, PageHeader } from '@/components/ui';
import { useMe } from '@/hooks/api/useAthletes';
import { useMoves } from '@/hooks/api/useMoves';
import { useProgram } from '@/hooks/api/usePrograms';
import { ExerciseCard } from '@/features/workout/ExerciseCard';
import { useExerciseActions } from '@/features/workout/useExerciseActions';
import { useMyModules } from '@/features/athlete/useMyModules';
import { longDate } from '@/utils/dates';

export default function AthleteProgramPage() {
  const { athleteId } = useMe();
  const { data: program, isLoading } = useProgram(athleteId);
  const { byId } = useMoves();
  const actions = useExerciseActions(athleteId);
  const { has } = useMyModules();

  if (isLoading) return <Loader />;
  if (!program) {
    return (
      <EmptyState title="هنوز برنامه‌ای دریافت نکرده‌ای">
        مربی به‌زودی برنامه‌ات را می‌فرستد.
      </EmptyState>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title={program.title}
        subtitle={program.sentAt ? `ارسال‌شده در ${longDate(program.sentAt)}` : undefined}
      />
      {program.note && <Card className="text-soft text-sm leading-7">📝 {program.note}</Card>}
      {program.days.map((day) => (
        <Card key={day.day}>
          <h2 className="text-gold mb-3 text-lg font-bold">{day.day}</h2>
          <ul className="flex flex-col gap-2">
            {day.exercises.map((exercise, index) => {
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
      ))}
      {actions.modals}
    </div>
  );
}
