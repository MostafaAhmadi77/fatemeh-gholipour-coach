// "/athlete/bookings" — the athlete's assessment bookings (upcoming + past), cancel, book new.
import { Link } from 'react-router-dom';
import { Button, Card, EmptyState, Icon, Loader, PageHeader } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { BookingRow } from '@/features/booking/BookingRow';
import { useMyBookings, useSetBookingStatus } from '@/hooks/api/useBookings';
import { tehranToday } from '@/utils/slots';

export default function MyBookingsPage() {
  const { data: bookings = [], isLoading } = useMyBookings();
  const setStatus = useSetBookingStatus();
  const toast = useToast();
  const today = tehranToday();
  const upcoming = bookings
    .filter((b) => b.date >= today && b.status !== 'cancelled' && b.status !== 'done')
    .reverse();
  const past = bookings.filter((b) => !upcoming.includes(b));

  async function cancel(booking) {
    if (!window.confirm('این نوبت لغو شود؟')) return;
    await setStatus.mutateAsync({ id: booking.id, status: 'cancelled' });
    toast('نوبت لغو شد');
  }

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="نوبت‌های من"
        subtitle="آنالیز و معاینه‌هایی که رزرو کرده‌ای."
        actions={
          <Link to="/booking">
            <Button size="sm">
              <Icon name="plus" className="h-4 w-4" /> رزرو نوبت جدید
            </Button>
          </Link>
        }
      />
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <Card>
            <h2 className="mb-3 text-lg font-bold">پیش رو</h2>
            {upcoming.length ? (
              <ul className="flex flex-col gap-2">
                {upcoming.map((b) => (
                  <BookingRow key={b.id} booking={b}>
                    <Button size="sm" variant="danger" onClick={() => cancel(b)}>
                      لغو
                    </Button>
                  </BookingRow>
                ))}
              </ul>
            ) : (
              <EmptyState title="نوبت فعالی نداری">
                <Link to="/booking" className="text-sage">
                  رزرو وقت آنالیز
                </Link>
              </EmptyState>
            )}
          </Card>
          {past.length > 0 && (
            <Card>
              <h2 className="mb-3 text-lg font-bold">سابقه</h2>
              <ul className="flex flex-col gap-2 opacity-80">
                {past.map((b) => (
                  <BookingRow key={b.id} booking={b} />
                ))}
              </ul>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
