// "/athlete/form-check" — start a camera form check for today's moves or any move; past reports.
import { Button, Card, CardTitle, PageHeader } from '@/components/ui';
import { useMe } from '@/hooks/api/useAthletes';
import { useFormChecks } from '@/hooks/api/useFormChecks';
import { useMoves } from '@/hooks/api/useMoves';
import { useProgram } from '@/hooks/api/usePrograms';
import { FormReportList } from '@/features/formCheck/FormReportList';
import { useExerciseActions } from '@/features/workout/useExerciseActions';
import { nextWorkout } from '@/utils/schedule';

export default function FormCheckPage() {
  const { athleteId } = useMe();
  const { moves, byId } = useMoves();
  const { data: program } = useProgram(athleteId);
  const reports = useFormChecks(athleteId);
  const actions = useExerciseActions(athleteId);
  const workout = nextWorkout(program);

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="بررسی فرم با دوربین"
        subtitle="گوشی را از بغل بگذار؛ هوش مصنوعی داخل گوشی تکرارها را می‌شمارد و فرمت را نمره می‌دهد."
      />

      {workout && (
        <Card>
          <CardTitle className="mb-3">
            حرکات {workout.isToday ? 'امروز' : `جلسه بعد (${workout.day.day})`}
          </CardTitle>
          <div className="flex flex-wrap gap-2">
            {workout.day.exercises.map((exercise, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => actions.openFormCheck(byId(exercise.moveId), exercise)}
              >
                📷 {byId(exercise.moveId).name}
              </Button>
            ))}
          </div>
        </Card>
      )}

      <Card>
        <CardTitle className="mb-3">همه حرکات</CardTitle>
        <div className="flex flex-wrap gap-2">
          {moves.map((move) => (
            <Button
              key={move.id}
              variant="ghost"
              size="sm"
              onClick={() => actions.openFormCheck(move)}
            >
              {move.name}
            </Button>
          ))}
        </div>
      </Card>

      <Card>
        <CardTitle className="mb-3">گزارش‌های من</CardTitle>
        <FormReportList reports={reports.data ?? []} />
      </Card>

      {actions.modals}
    </div>
  );
}
