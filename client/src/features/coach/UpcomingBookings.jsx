// Dashboard card: the next few pending/confirmed bookings with a link to all bookings.
import { Link } from 'react-router-dom';
import { Card, CardTitle, EmptyState } from '@/components/ui';
import { BookingRow } from '@/features/booking/BookingRow';
import { toPersianDigits } from '@/utils/digits';
import { tehranToday } from '@/utils/slots';

export function UpcomingBookings({ bookings }) {
  const today = tehranToday();
  const upcoming = bookings
    .filter((b) => b.date >= today && ['pending', 'confirmed'].includes(b.status))
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
    .slice(0, 4);

  return (
    <Card>
      <div className="mb-3 flex items-center justify-between">
        <CardTitle>نوبت‌های پیش رو</CardTitle>
        <Link to="/coach/bookings" className="text-gold text-xs">
          همه نوبت‌ها
        </Link>
      </div>
      {upcoming.length ? (
        <ul className="flex flex-col gap-2">
          {upcoming.map((b) => (
            <BookingRow
              key={b.id}
              booking={b}
              subtitle={`${b.name} · ${toPersianDigits(b.phone)}`}
            />
          ))}
        </ul>
      ) : (
        <EmptyState title="نوبت پیش رویی نیست" />
      )}
    </Card>
  );
}
