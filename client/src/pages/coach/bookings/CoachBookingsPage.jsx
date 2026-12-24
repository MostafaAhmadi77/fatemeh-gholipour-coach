// "/coach/bookings" — every assessment booking, filtered by status; confirm / done / cancel.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, EmptyState, Icon, Loader, PageHeader, Tabs } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { BookingRow } from '@/features/booking/BookingRow';
import { useBookings, useSetBookingStatus } from '@/hooks/api/useBookings';
import { toPersianDigits } from '@/utils/digits';
import { BOOKING_STATUS } from '@/utils/slots';

const FILTERS = ['pending', 'confirmed', 'done', 'cancelled', 'all'];

// Which buttons each status offers: [nextStatus, label, variant]
const NEXT_ACTIONS = {
  pending: [
    ['confirmed', 'تأیید', 'primary'],
    ['cancelled', 'رد / لغو', 'danger'],
  ],
  confirmed: [
    ['done', 'انجام شد', 'outline'],
    ['cancelled', 'لغو', 'danger'],
  ],
  done: [],
  cancelled: [],
};

export default function CoachBookingsPage() {
  const { data: bookings = [], isLoading } = useBookings();
  const setStatus = useSetBookingStatus();
  const toast = useToast();
  const [filter, setFilter] = useState('pending');

  const count = (status) => bookings.filter((b) => b.status === status).length;
  const tabs = FILTERS.map((id) => ({
    id,
    label:
      id === 'all'
        ? `همه (${toPersianDigits(bookings.length)})`
        : `${BOOKING_STATUS[id].label} (${toPersianDigits(count(id))})`,
  }));
  const shown = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  async function change(booking, status) {
    await setStatus.mutateAsync({ id: booking.id, status });
    toast(`نوبت ${booking.name}: ${BOOKING_STATUS[status].label}`);
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="نوبت‌ها"
        subtitle="درخواست‌های رزرو آنالیز و معاینه."
        actions={
          <Link to="/coach/schedule">
            <Button size="sm" variant="ghost">
              <Icon name="clock" className="h-4 w-4" /> مدیریت زمان‌های آزاد
            </Button>
          </Link>
        }
      />
      <Tabs items={tabs} value={filter} onChange={setFilter} />
      <Card>
        {isLoading ? (
          <Loader />
        ) : shown.length ? (
          <ul className="flex flex-col gap-2">
            {shown.map((booking) => (
              <BookingRow
                key={booking.id}
                booking={booking}
                subtitle={`${booking.name} · ${toPersianDigits(booking.phone)}${booking.athleteId ? ' · شاگرد' : ''}`}
              >
                {NEXT_ACTIONS[booking.status].map(([status, label, variant]) => (
                  <Button
                    key={status}
                    size="sm"
                    variant={variant}
                    onClick={() => change(booking, status)}
                  >
                    {label}
                  </Button>
                ))}
                {booking.athleteId && (
                  <Link to={`/coach/athletes/${booking.athleteId}`}>
                    <Button size="sm" variant="subtle">
                      پرونده
                    </Button>
                  </Link>
                )}
              </BookingRow>
            ))}
          </ul>
        ) : (
          <EmptyState title="نوبتی در این وضعیت نیست" />
        )}
      </Card>
    </div>
  );
}
