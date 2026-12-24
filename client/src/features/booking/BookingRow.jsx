// One booking line in the dark dashboards: date tile, assessment, status badge, optional actions.
import { Badge } from '@/components/ui';
import { BOOKING_STATUS, slotDayParts, slotTimeLabel } from '@/utils/slots';

export function BookingRow({ booking, subtitle, children }) {
  const day = slotDayParts(booking.date);
  const status = BOOKING_STATUS[booking.status];
  return (
    <li className="bg-ink/60 flex flex-wrap items-center gap-3 rounded-2xl p-3">
      <div className="bg-surface-raised flex w-16 shrink-0 flex-col items-center rounded-xl py-2">
        <span className="text-mute text-[10px]">{day.weekday}</span>
        <b className="text-lg leading-tight">{day.day}</b>
        <span className="text-mute text-[10px]">{day.month}</span>
      </div>
      <div className="min-w-0 flex-1">
        <b className="block">{booking.assessmentTitle}</b>
        <span className="text-mute text-xs">
          ساعت {slotTimeLabel(booking.time)}
          {subtitle ? ` · ${subtitle}` : ''}
        </span>
        {booking.note && <p className="text-soft/70 mt-1 truncate text-xs">{booking.note}</p>}
      </div>
      <Badge tone={status?.tone}>{status?.label}</Badge>
      {children && <div className="flex w-full flex-wrap gap-2 sm:w-auto">{children}</div>}
    </li>
  );
}
