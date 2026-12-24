// useReminderSettings: read/write the athlete's reminder.
// useWorkoutReminder: while the app is open, fires a notification at the next training time.
import { useCallback, useEffect, useState } from 'react';
import { useMoves } from '@/hooks/api/useMoves';
import { useProgram } from '@/hooks/api/usePrograms';
import {
  DEFAULT_REMINDER,
  REMINDER_CHANGED_EVENT,
  loadReminder,
  nextReminderDate,
  notificationPermission,
  reminderText,
  saveReminder,
  showNotification,
  trainingDays,
} from './reminder';

const MAX_TIMEOUT_MS = 2_147_000_000; // setTimeout limit (~24.8 days)

export function useReminderSettings(athleteId) {
  const read = useCallback(
    () => (athleteId ? loadReminder(athleteId) : DEFAULT_REMINDER),
    [athleteId],
  );
  const [reminder, setReminder] = useState(read);

  useEffect(() => {
    setReminder(read());
    const onChange = () => setReminder(read());
    window.addEventListener(REMINDER_CHANGED_EVENT, onChange);
    return () => window.removeEventListener(REMINDER_CHANGED_EVENT, onChange);
  }, [read]);

  const update = useCallback((next) => athleteId && saveReminder(athleteId, next), [athleteId]);
  return [reminder, update];
}

export function useWorkoutReminder(athleteId) {
  const [reminder] = useReminderSettings(athleteId);
  const { data: program } = useProgram(athleteId);
  const { byId } = useMoves();

  useEffect(() => {
    if (!reminder.on || notificationPermission() !== 'granted') return undefined;
    let timer;
    const schedule = () => {
      const next = nextReminderDate(reminder.time, trainingDays(program));
      if (!next) return;
      const wait = next.getTime() - Date.now();
      if (wait > MAX_TIMEOUT_MS) return;
      timer = setTimeout(() => {
        showNotification(
          'فاطمه قلی‌پور · وقت تمرین',
          reminderText(program, next, (id) => byId(id).name),
        );
        timer = setTimeout(schedule, 60_000);
      }, wait);
    };
    schedule();
    return () => clearTimeout(timer);
  }, [reminder.on, reminder.time, program, byId]);
}
