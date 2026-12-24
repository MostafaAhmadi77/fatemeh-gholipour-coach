// Small cards on the athlete dashboard for modules other than the workout:
// nutrition summary and the next booking. Each renders only when its module is enabled.
import { Link } from 'react-router-dom';
import { Card, Icon } from '@/components/ui';
import { useMyBookings } from '@/hooks/api/useBookings';
import { useNutrition } from '@/hooks/api/useNutrition';
import { toPersianDigits } from '@/utils/digits';
import { slotDayLabel, slotTimeLabel, tehranToday } from '@/utils/slots';

function SummaryCard({ to, icon, title, children }) {
  return (
    <Link to={to} className="block transition hover:-translate-y-0.5">
      <Card className="hover:border-sage/40 h-full">
        <div className="text-sage mb-2 flex items-center gap-2">
          <Icon name={icon} className="h-5 w-5" />
          <b className="text-white">{title}</b>
        </div>
        <div className="text-soft text-sm leading-7">{children}</div>
      </Card>
    </Link>
  );
}

export function NutritionSummary({ athleteId }) {
  const { data: plan } = useNutrition(athleteId);
  return (
    <SummaryCard to="/athlete/nutrition" icon="leaf" title="تغذیه امروز">
      {plan ? (
        <>
          {plan.title} · {toPersianDigits(plan.calories ?? '—')} کالری
          <br />
          <span className="text-mute">وعده بعدی: {plan.meals[0]?.name}</span>
        </>
      ) : (
        'برنامه غذایی هنوز ارسال نشده.'
      )}
    </SummaryCard>
  );
}

export function NextBooking() {
  const { data: bookings = [] } = useMyBookings();
  const today = tehranToday();
  const next = bookings
    .filter((b) => b.date >= today && ['pending', 'confirmed'].includes(b.status))
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))[0];
  return (
    <SummaryCard to="/athlete/bookings" icon="calendar" title="نوبت بعدی">
      {next ? (
        <>
          {next.assessmentTitle}
          <br />
          <span className="text-mute">
            {slotDayLabel(next.date)} · {slotTimeLabel(next.time)}
          </span>
        </>
      ) : (
        'نوبتی نداری؛ برای رزرو بزن.'
      )}
    </SummaryCard>
  );
}
