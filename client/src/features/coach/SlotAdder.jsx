// Coach adds open assessment times: pick a day (next 21 days, Jalali labels) and times.
import { useMemo, useState } from 'react';
import { Button, Card, CardTitle, Chip, TextField } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useAddSlots } from '@/hooks/api/useBookings';
import { cn } from '@/utils/cn';
import { toPersianDigits } from '@/utils/digits';
import { slotDayParts, tehranToday } from '@/utils/slots';

const PRESET_TIMES = ['09:00', '10:00', '11:30', '13:00', '16:00', '17:00', '18:30', '20:00'];
const DAYS_AHEAD = 21;

function nextDays() {
  const start = new Date(`${tehranToday()}T12:00:00Z`);
  return Array.from({ length: DAYS_AHEAD }, (_, i) => {
    const d = new Date(start);
    d.setUTCDate(d.getUTCDate() + i);
    return d.toISOString().slice(0, 10);
  });
}

export function SlotAdder() {
  const toast = useToast();
  const addSlots = useAddSlots();
  const days = useMemo(nextDays, []);
  const [date, setDate] = useState(days[1]);
  const [times, setTimes] = useState(['10:00', '17:00']);
  const [custom, setCustom] = useState('');

  const toggle = (t) =>
    setTimes((list) => (list.includes(t) ? list.filter((x) => x !== t) : [...list, t].sort()));
  function addCustom() {
    if (/^\d{2}:\d{2}$/.test(custom) && !times.includes(custom))
      setTimes([...times, custom].sort());
    setCustom('');
  }

  async function save() {
    if (!times.length) return toast('حداقل یک ساعت انتخاب کن');
    try {
      const added = await addSlots.mutateAsync({ date, times });
      toast(
        added.length
          ? `${toPersianDigits(added.length)} زمان آزاد اضافه شد ✅`
          : 'این زمان‌ها قبلاً اضافه شده بودند',
      );
    } catch (error) {
      toast(error.message);
    }
  }

  return (
    <Card className="flex flex-col gap-4">
      <CardTitle>افزودن زمان آزاد</CardTitle>
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
        {days.map((d) => {
          const parts = slotDayParts(d);
          return (
            <button
              key={d}
              type="button"
              onClick={() => setDate(d)}
              aria-pressed={d === date}
              className={cn(
                'flex w-16 shrink-0 flex-col items-center rounded-2xl py-2 text-xs transition',
                d === date
                  ? 'bg-sage text-ink'
                  : 'bg-surface-raised text-soft hover:bg-line-strong',
                parts.weekday === 'جمعه' && d !== date && 'opacity-50',
              )}
            >
              <span className="text-[10px]">{parts.weekday}</span>
              <b className="text-lg">{parts.day}</b>
              <span className="text-[10px]">{parts.month}</span>
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-2">
        {[...new Set([...PRESET_TIMES, ...times])].sort().map((t) => (
          <Chip key={t} on={times.includes(t)} onClick={() => toggle(t)}>
            {toPersianDigits(t)}
          </Chip>
        ))}
      </div>
      <div className="flex items-end gap-2">
        <div className="w-36">
          <TextField
            label="ساعت دلخواه"
            type="time"
            dir="ltr"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
          />
        </div>
        <Button variant="ghost" size="sm" onClick={addCustom}>
          افزودن ساعت
        </Button>
      </div>
      <Button onClick={save} disabled={addSlots.isPending} className="self-start">
        ذخیره {toPersianDigits(times.length)} زمان برای این روز
      </Button>
    </Card>
  );
}
