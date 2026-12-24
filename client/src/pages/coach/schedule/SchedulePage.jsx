// "/coach/schedule" — the coach's open assessment times: add new ones, remove free ones.
import { Card, CardTitle, EmptyState, Icon, Loader, PageHeader } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { SlotAdder } from '@/features/coach/SlotAdder';
import { useAllSlots, useRemoveSlot } from '@/hooks/api/useBookings';
import { cn } from '@/utils/cn';
import { groupSlotsByDay, slotDayLabel, slotTimeLabel } from '@/utils/slots';

export default function SchedulePage() {
  const { data: slots = [], isLoading } = useAllSlots();
  const removeSlot = useRemoveSlot();
  const toast = useToast();

  async function remove(slot) {
    try {
      await removeSlot.mutateAsync(slot.id);
    } catch (error) {
      toast(error.message);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="زمان‌های آزاد"
        subtitle="این زمان‌ها در صفحه «نوبت‌دهی» سایت به مراجعان نشان داده می‌شود."
      />
      <SlotAdder />
      <Card>
        <CardTitle className="mb-1">زمان‌های پیش رو</CardTitle>
        <p className="text-mute mb-4 text-xs">
          زمان طلایی = رزرو شده (برای حذف، اول نوبت را لغو کنید). روی × بزنید تا زمان آزاد حذف شود.
        </p>
        {isLoading ? (
          <Loader />
        ) : slots.length ? (
          <div className="flex flex-col gap-3">
            {groupSlotsByDay(slots).map(({ date, slots: daySlots }) => (
              <div key={date} className="bg-ink/60 rounded-2xl p-3">
                <b className="text-sm">{slotDayLabel(date)}</b>
                <div className="mt-2 flex flex-wrap gap-2">
                  {daySlots.map((slot) => (
                    <span
                      key={slot.id}
                      className={cn(
                        'inline-flex items-center gap-1 rounded-full py-1 ps-3 text-xs',
                        slot.bookingId ? 'bg-sage text-ink pe-3' : 'bg-surface-raised pe-1',
                      )}
                    >
                      {slotTimeLabel(slot.time)}
                      {!slot.bookingId && (
                        <button
                          type="button"
                          onClick={() => remove(slot)}
                          aria-label="حذف زمان"
                          className="hover:bg-line-strong grid h-6 w-6 place-items-center rounded-full"
                        >
                          <Icon name="x" className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState title="زمان آزادی تعریف نشده" />
        )}
      </Card>
    </div>
  );
}
