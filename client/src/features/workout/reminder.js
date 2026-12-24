// Workout reminder helpers: saved settings, next reminder time, notification text and sending.
import { WEEK_DAYS, weekDayName } from '@/utils/dates';
import { storage } from '@/utils/storage';

export const DEFAULT_REMINDER = { on: false, time: '18:00' };
export const REMINDER_CHANGED_EVENT = 'fz-reminder-change';

const storageKey = (athleteId) => `fz_reminder_${athleteId}`;
export const loadReminder = (athleteId) => storage.get(storageKey(athleteId), DEFAULT_REMINDER);
export function saveReminder(athleteId, reminder) {
  storage.set(storageKey(athleteId), reminder);
  window.dispatchEvent(new Event(REMINDER_CHANGED_EVENT));
}

/** Training day names from the program (every day when there is no program). */
export function trainingDays(program) {
  const days = program?.days.map((d) => d.day).filter(Boolean) ?? [];
  return days.length ? days : [...WEEK_DAYS];
}

function parseTime(text) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(text.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  return hours < 24 && minutes < 60 ? [hours, minutes] : null;
}

/** Next Date at `time` that falls on a training day (within a week), or null. */
export function nextReminderDate(time, days, now = new Date()) {
  const parsed = parseTime(time);
  if (!parsed || !days.length) return null;
  for (let offset = 0; offset < 8; offset++) {
    const candidate = new Date(now);
    candidate.setDate(candidate.getDate() + offset);
    candidate.setHours(parsed[0], parsed[1], 0, 0);
    if (candidate > now && days.includes(weekDayName(candidate))) return candidate;
  }
  return null;
}

/** "امروز شنبه: اسکات، لانج 💪" */
export function reminderText(program, date, moveName) {
  const day = program?.days.find((d) => d.day === weekDayName(date));
  if (!day || !day.exercises.length) return 'وقت تمرین است 💪';
  return `امروز ${day.day}: ${day.exercises.map((ex) => moveName(ex.moveId)).join('، ')} 💪`;
}

export const notificationPermission = () =>
  typeof window !== 'undefined' && 'Notification' in window
    ? Notification.permission
    : 'unsupported';

export async function requestNotificationPermission() {
  const current = notificationPermission();
  return current !== 'default' ? current : Notification.requestPermission();
}

/** Shows a notification through the service worker when possible (works better on mobile). */
export async function showNotification(title, body) {
  const options = {
    body,
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-192.png',
    tag: 'fz-workout',
    dir: 'rtl',
    lang: 'fa',
    data: { url: '/athlete' },
  };
  try {
    const registration =
      'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistration() : undefined;
    if (registration) return await registration.showNotification(title, options);
  } catch {
    // fall back to a page notification
  }
  try {
    new Notification(title, options);
  } catch {
    // notifications unavailable
  }
}
