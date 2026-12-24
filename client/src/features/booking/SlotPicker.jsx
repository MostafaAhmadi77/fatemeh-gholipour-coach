// Step 2 of booking: choose a day (horizontal strip) and one of its open times.
import { cn } from '@/utils/cn';
import { groupSlotsByDay, slotDayParts, slotTimeLabel } from '@/utils/slots';

export function SlotPicker({ slots, day, onDayChange, slotId, onSlotChange }) {
  const days = groupSlotsByDay(slots);
  const selectedDay = days.find((d) => d.date === day) ?? days[0];

  if (!days.length) {
    return (
      <p className="bg-cream text-cocoa rounded-2xl p-6 text-center">
        فعلاً زمان آزادی نیست؛ به‌زودی زمان‌های جدید اضافه می‌شود.
      </p>
    );
  }

  return (
    <div>
      <div
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none]"
        role="radiogroup"
        aria-label="روز"
      >
        {days.map(({ date, slots: daySlots }) => {
          const parts = slotDayParts(date);
          const active = date === selectedDay.date;
          return (
            <button
              key={date}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onDayChange(date)}
              className={cn(
                'flex w-20 shrink-0 flex-col items-center rounded-2xl py-3 transition',
                active
                  ? 'bg-espresso text-ivory shadow-soft'
                  : 'text-cocoa ring-sand hover:ring-gold bg-white/70 ring-1',
              )}
            >
              <span className="text-[11px] opacity-80">{parts.weekday}</span>
              <span className="text-2xl font-black">{parts.day}</span>
              <span className="text-[11px] opacity-80">{parts.month}</span>
              <span
                className={cn(
                  'mt-1 h-1.5 w-1.5 rounded-full',
                  daySlots.length > 2 ? 'bg-gold' : 'bg-rose',
                )}
              />
            </button>
          );
        })}
      </div>

      <div
        className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4"
        role="radiogroup"
        aria-label="ساعت"
      >
        {selectedDay.slots.map((slot) => (
          <button
            key={slot.id}
            type="button"
            role="radio"
            aria-checked={slot.id === slotId}
            onClick={() => onSlotChange(slot.id)}
            className={cn(
              'h-12 rounded-xl text-sm font-bold transition',
              slot.id === slotId
                ? 'bg-gold text-espresso shadow-glow'
                : 'text-espresso ring-sand hover:ring-gold bg-white/70 ring-1',
            )}
          >
            {slotTimeLabel(slot.time)}
          </button>
        ))}
      </div>
    </div>
  );
}
