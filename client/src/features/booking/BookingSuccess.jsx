// Shown after a booking is sent: summary + next steps.
import { LinkButton } from '@/components/site';
import { Icon } from '@/components/ui';
import { slotDayLabel, slotTimeLabel } from '@/utils/slots';

export function BookingSuccess({ booking, isAthlete, onAnother }) {
  return (
    <div className="animate-rise bg-espresso text-ivory rounded-[28px] p-8 text-center sm:p-12">
      <span className="bg-gold text-espresso mx-auto grid h-16 w-16 place-items-center rounded-full">
        <Icon name="check" className="h-8 w-8" />
      </span>
      <h2 className="mt-5 text-2xl font-black">درخواست نوبت ثبت شد</h2>
      <p className="text-soft/80 mt-3">
        {booking.assessmentTitle} · {slotDayLabel(booking.date)} · ساعت{' '}
        {slotTimeLabel(booking.time)}
      </p>
      <p className="text-mute mt-2 text-sm">بعد از تأیید مربی، با شماره شما تماس گرفته می‌شود.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {isAthlete ? (
          <LinkButton to="/athlete/bookings" variant="gold">
            نوبت‌های من
          </LinkButton>
        ) : (
          <LinkButton to="/signup" variant="gold">
            ساخت حساب شاگرد
          </LinkButton>
        )}
        <button
          type="button"
          onClick={onAnother}
          className="text-ivory ring-ivory/30 h-12 rounded-full px-6 text-sm ring-1"
        >
          رزرو نوبت دیگر
        </button>
      </div>
    </div>
  );
}
