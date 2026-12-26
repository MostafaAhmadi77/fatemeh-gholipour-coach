// "/coach/athletes/:id" — one athlete: profile & quick actions, program type + panel modules,
// height/weight/BMI, password reset, weight trend, program (+ PDF), nutrition, medical tests,
// bookings and form checks.
import { Link, useParams } from 'react-router-dom';
import { Avatar, Button, Card, CardTitle, EmptyState, Icon, Loader } from '@/components/ui';
import { BookingRow } from '@/features/booking/BookingRow';
import { AthleteSettings } from '@/features/coach/AthleteSettings';
import { DeleteAthleteCard } from '@/features/coach/DeleteAthleteCard';
import { ResetPasswordCard } from '@/features/coach/ResetPasswordCard';
import { BodyStatsCard } from '@/features/health/BodyStatsCard';
import { MedicalTestList } from '@/features/medical/MedicalTestList';
import { FormReportList } from '@/features/formCheck/FormReportList';
import { MealList } from '@/features/nutrition/MealList';
import { WeightChart } from '@/features/progress/WeightChart';
import { useAthlete } from '@/hooks/api/useAthletes';
import { useBookings } from '@/hooks/api/useBookings';
import { useCatalog } from '@/hooks/api/useCatalog';
import { useFormChecks } from '@/hooks/api/useFormChecks';
import { useMoves } from '@/hooks/api/useMoves';
import { useNutrition } from '@/hooks/api/useNutrition';
import { useProgram } from '@/hooks/api/usePrograms';
import { longDate } from '@/utils/dates';
import { toPersianDigits } from '@/utils/digits';

const ACTIONS = [
  { to: 'chat', icon: 'chat', label: 'چت' },
  { to: 'program', icon: 'clip', label: 'برنامه تمرین' },
  { to: 'nutrition', icon: 'leaf', label: 'برنامه غذایی' },
];

export default function AthleteDetailPage() {
  const { id = '' } = useParams();
  const { data: athlete, isLoading } = useAthlete(id);
  const program = useProgram(id);
  const nutrition = useNutrition(id);
  const reports = useFormChecks(id);
  const bookings = useBookings();
  const { programTypes } = useCatalog();
  const { byId } = useMoves();

  if (isLoading) return <Loader />;
  if (!athlete) return <EmptyState title="شاگرد پیدا نشد" />;

  const programType = programTypes.find((p) => p.id === athlete.programTypeId);
  const athleteBookings = (bookings.data ?? []).filter((b) => b.athleteId === athlete.id);

  return (
    <div className="flex flex-col gap-5">
      <Link
        to="/coach/athletes"
        className="text-mute flex items-center gap-1 text-sm hover:text-white"
      >
        <Icon name="back" className="h-4 w-4" /> همه شاگردان
      </Link>

      <Card className="flex flex-wrap items-center gap-4">
        <Avatar name={athlete.name} size={60} />
        <div className="flex-1">
          <h1 className="text-2xl font-black">{athlete.name}</h1>
          <p className="text-mute text-sm">
            {programType?.title ?? 'بدون برنامه'} ·{' '}
            <span dir="ltr">{toPersianDigits(athlete.phone)}</span> · عضو از{' '}
            {longDate(athlete.joinedAt)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {ACTIONS.map((action) => (
            <Link key={action.to} to={`/coach/${action.to}/${athlete.id}`}>
              <Button variant={action.to === 'program' ? 'primary' : 'ghost'} size="sm">
                <Icon name={action.icon} className="h-4 w-4" /> {action.label}
              </Button>
            </Link>
          ))}
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <AthleteSettings athlete={athlete} />
        <div className="flex flex-col gap-5">
          <ResetPasswordCard athlete={athlete} />
          <DeleteAthleteCard athlete={athlete} />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
        <BodyStatsCard athlete={athlete} />
        <Card>
          <CardTitle className="mb-3">آزمایش‌های پزشکی</CardTitle>
          <MedicalTestList
            athleteId={athlete.id}
            empty="شاگرد هنوز آزمایشی ارسال نکرده (از بخش «آزمایش‌ها» در پنل خودش)."
          />
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardTitle className="mb-3">روند وزن</CardTitle>
          <WeightChart weights={athlete.weights} />
        </Card>
        <Card>
          <CardTitle className="mb-3">نوبت‌های آنالیز</CardTitle>
          {athleteBookings.length ? (
            <ul className="flex flex-col gap-2">
              {athleteBookings.slice(0, 4).map((b) => (
                <BookingRow key={b.id} booking={b} />
              ))}
            </ul>
          ) : (
            <EmptyState title="نوبتی ثبت نشده" />
          )}
        </Card>
      </div>

      <Card>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <CardTitle>برنامه تمرین فعلی</CardTitle>
          {program.data && (
            <Link to={`/coach/athletes/${athlete.id}/print`}>
              <Button size="sm" variant="ghost">
                <Icon name="download" className="h-4 w-4" /> دانلود PDF
              </Button>
            </Link>
          )}
        </div>
        {program.data ? (
          <div className="flex flex-col gap-3">
            <p className="font-bold">{program.data.title}</p>
            <div className="grid gap-3 md:grid-cols-3">
              {program.data.days.map((day) => (
                <div key={day.day} className="bg-ink/60 rounded-2xl p-4">
                  <b className="text-sage">{day.day}</b>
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
            <Link to={`/coach/program/${athlete.id}`} className="text-sage">
              نوشتن برنامه
            </Link>
          </EmptyState>
        )}
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardTitle className="mb-3">برنامه غذایی</CardTitle>
          {nutrition.data ? (
            <>
              <p className="text-mute mb-3 text-sm">
                {nutrition.data.title} · {toPersianDigits(nutrition.data.calories ?? '—')} کالری
              </p>
              <MealList meals={nutrition.data.meals} />
            </>
          ) : (
            <EmptyState title="برنامه غذایی ارسال نشده">
              <Link to={`/coach/nutrition/${athlete.id}`} className="text-sage">
                نوشتن برنامه غذایی
              </Link>
            </EmptyState>
          )}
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
    </div>
  );
}
