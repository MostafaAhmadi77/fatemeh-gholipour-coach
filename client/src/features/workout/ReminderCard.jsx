// "یادآور تمرین" card on the athlete's Today page.
import { useEffect, useState } from 'react';
import { Badge, Button, Card, CardTitle, Icon } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useMoves } from '@/hooks/api/useMoves';
import { useProgram } from '@/hooks/api/usePrograms';
import { fullDate } from '@/utils/dates';
import { toPersianDigits } from '@/utils/digits';
import {
  nextReminderDate,
  notificationPermission,
  reminderText,
  requestNotificationPermission,
  showNotification,
  trainingDays,
} from './reminder';
import { useReminderSettings } from './useWorkoutReminder';

export function ReminderCard({ athleteId }) {
  const toast = useToast();
  const [reminder, setReminder] = useReminderSettings(athleteId);
  const { data: program } = useProgram(athleteId);
  const { byId } = useMoves();
  const [time, setTime] = useState(reminder.time);
  const [permission, setPermission] = useState(notificationPermission);

  useEffect(() => setTime(reminder.time), [reminder.time]);

  const days = trainingDays(program);
  const nextAt = reminder.on ? nextReminderDate(reminder.time, days) : null;

  async function turnOn() {
    if (permission === 'unsupported') return toast('این مرورگر اعلان را پشتیبانی نمی‌کند');
    const result = await requestNotificationPermission();
    setPermission(result);
    if (result !== 'granted') return toast('بدون اجازه اعلان، یادآور کار نمی‌کند');
    setReminder({ on: true, time: time || '18:00' });
    toast('یادآور تمرین فعال شد ⏰');
  }

  async function testNotification() {
    if (permission === 'unsupported') return toast('این مرورگر اعلان را پشتیبانی نمی‌کند');
    const result = await requestNotificationPermission();
    setPermission(result);
    if (result !== 'granted') return toast('اجازه اعلان داده نشد');
    await showNotification(
      'فاطمه قلی‌پور · آزمایش',
      reminderText(program, new Date(), (id) => byId(id).name),
    );
    toast('اعلان آزمایشی فرستاده شد');
  }

  function turnOff() {
    setReminder({ ...reminder, on: false });
    toast('یادآور خاموش شد');
  }

  let statusLine;
  if (permission === 'unsupported') statusLine = 'این مرورگر اعلان را پشتیبانی نمی‌کند.';
  else if (permission === 'denied')
    statusLine = (
      <span className="text-danger">اجازه اعلان رد شده؛ از تنظیمات مرورگر اجازه بده.</span>
    );
  else if (reminder.on)
    statusLine = nextAt ? (
      <>
        یادآور بعدی: <b>{fullDate(nextAt)}</b> ساعت {toPersianDigits(reminder.time)}
      </>
    ) : null;
  else statusLine = <span className="text-mute">یادآور خاموش است.</span>;

  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <CardTitle className="flex items-center gap-2">
          <Icon name="clock" className="text-sage h-5 w-5" /> یادآور تمرین
        </CardTitle>
        {reminder.on && <Badge>فعال</Badge>}
      </div>
      <p className="text-mute text-sm">روزهای تمرین: {days.join('، ')}</p>
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2 text-sm">
          ساعت
          <input
            type="time"
            dir="ltr"
            value={time}
            onChange={(event) => setTime(event.target.value)}
            className="border-line bg-surface-raised h-9 rounded-xl border px-3 text-white"
          />
        </label>
        <Button size="sm" onClick={turnOn}>
          {reminder.on ? 'ذخیره ساعت' : 'فعال کردن یادآور'}
        </Button>
        {reminder.on && (
          <Button size="sm" variant="ghost" onClick={turnOff}>
            خاموش
          </Button>
        )}
        <Button size="sm" variant="ghost" onClick={testNotification}>
          آزمایش اعلان
        </Button>
      </div>
      <p className="text-sm">{statusLine}</p>
      <p className="text-mute text-xs leading-6">
        نسخه نمایشی: یادآور روی همین دستگاه ذخیره می‌شود و فقط وقتی اپ باز است (یا مرورگر آن را در
        پس‌زمینه فعال نگه داشته) اعلان می‌دهد. برای اعلان قطعی حتی با گوشی قفل، سرور Push لازم است.
      </p>
    </Card>
  );
}
