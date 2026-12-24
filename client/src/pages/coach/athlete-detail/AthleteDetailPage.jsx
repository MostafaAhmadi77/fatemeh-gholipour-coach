// "/coach/athletes/:id" — one athlete: profile, weight trend, form checks, current program.
import { Link, useParams } from 'react-router-dom';
import { Avatar, Button, Card, CardTitle, EmptyState, Icon, Loader } from '@/components/ui';
import { useAthlete } from '@/hooks/api/useAthletes';
import { useFormChecks } from '@/hooks/api/useFormChecks';
import { useMoves } from '@/hooks/api/useMoves';
import { useProgram } from '@/hooks/api/usePrograms';
import { FormReportList } from '@/features/formCheck/FormReportList';
import { WeightChart } from '@/features/progress/WeightChart';
import { latestWeight } from '@/utils/athlete';
import { longDate } from '@/utils/dates';
import { toPersianDigits } from '@/utils/digits';

export default function AthleteDetailPage() {
  const { id = '' } = useParams();
  const { data: athlete, isLoading } = useAthlete(id);
  const program = useProgram(id);
  const reports = useFormChecks(id);
  const { byId } = useMoves();

  if (isLoading) return <Loader />;
  if (!athlete) return <EmptyState title="شاگرد پیدا نشد" />;

  const change = latestWeight(athlete) - athlete.startWeight;

  return (
    <div className="flex flex-col gap-5">
      <Link
        to="/coach/athletes"
        className="text-mute flex items-center gap-1 text-sm hover:text-white"
      >
        <Icon name="back" className="h-4 w-4" /> همه شاگردان
      </Link>

      <Card className="flex flex-wrap items-center gap-4">
        <Avatar name={athlete.name} size={56} />
        <div className="flex-1">
          <h1 className="text-2xl font-black">{athlete.name}</h1>
          <p className="text-mute text-sm">
            {athlete.goal || 'بدون هدف'} · <span dir="ltr">{toPersianDigits(athlete.phone)}</span> ·
            عضو از {longDate(athlete.joinedAt)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to={`/coach/chat/${athlete.id}`}>
            <Button variant="ghost" size="sm">
              <Icon name="chat" className="h-4 w-4" /> چت
            </Button>
          </Link>
          <Link to={`/coach/program/${athlete.id}`}>
            <Button size="sm">
              <Icon name="clip" className="h-4 w-4" /> برنامه
            </Button>
          </Link>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <div className="mb-3 flex items-end justify-between">
            <CardTitle>روند وزن</CardTitle>
            <span className="text-mute text-sm">
              شروع {toPersianDigits(athlete.startWeight)} → الان{' '}
              <b className="text-white">{toPersianDigits(latestWeight(athlete))}</b> کیلو{' '}
              <span className={change <= 0 ? 'text-lime' : 'text-warn'}>
                ({change > 0 ? '+' : '−'}
                {toPersianDigits(Math.abs(change).toFixed(1))})
              </span>
            </span>
          </div>
          <WeightChart weights={athlete.weights} />
        </Card>
        <Card>
          <CardTitle className="mb-3">گزارش‌های بررسی فرم</CardTitle>
          {reports.isLoading ? (
            <Loader />
          ) : (
            <FormReportList
              reports={reports.data ?? []}
              empty="شاگرد هنوز بررسی فرم با دوربین انجام نداده."
            />
          )}
        </Card>
      </div>

      <Card>
        <CardTitle className="mb-3">برنامه فعلی</CardTitle>
        {program.data ? (
          <div className="flex flex-col gap-3">
            <p className="font-bold">{program.data.title}</p>
            <div className="grid gap-3 md:grid-cols-3">
              {program.data.days.map((day) => (
                <div key={day.day} className="bg-ink/60 rounded-2xl p-4">
                  <b className="text-lime">{day.day}</b>
                  <ul className="mt-2 space-y-1 text-sm">
                    {day.exercises.map((exercise, index) => (
                      <li key={index} className="flex justify-between">
                        <span>{byId(exercise.moveId).name}</span>
                        <span className="text-mute" dir="ltr">
                          {toPersianDigits(exercise.sets)} × {toPersianDigits(exercise.reps)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <EmptyState title="هنوز برنامه‌ای ارسال نشده">
            <Link to={`/coach/program/${athlete.id}`} className="text-lime">
              نوشتن برنامه
            </Link>
          </EmptyState>
        )}
      </Card>
    </div>
  );
}
