// Assessment time slots the coach opens in her dashboard. A slot = { id, date, time, bookingId }.
// date/time are Tehran wall-clock strings ("2026-12-28", "17:30").
import { getDb, updateDb } from '../data/store.js';
import { badRequest, notFound } from '../utils/HttpError.js';
import { isPast, tehranNow } from '../utils/tehranTime.js';

const byDateTime = (a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`);

/** Public: future slots nobody has booked yet. */
export function listOpenSlots() {
  const now = tehranNow();
  return getDb()
    .slots.filter((s) => !s.bookingId && !isPast(s, now))
    .sort(byDateTime);
}

/** Coach: every future slot, booked or not. */
export function listAllSlots() {
  const now = tehranNow();
  return getDb()
    .slots.filter((s) => !isPast(s, now))
    .sort(byDateTime);
}

/** Adds one slot per time on the given date (duplicates are skipped). Returns the new slots. */
export function addSlots(date, times) {
  return updateDb((db) => {
    const added = [];
    for (const time of times) {
      const id = `s-${date}-${time.replace(':', '')}`;
      if (db.slots.some((s) => s.id === id)) continue;
      const slot = { id, date, time, bookingId: null };
      if (isPast(slot)) continue;
      db.slots.push(slot);
      added.push(slot);
    }
    return added;
  });
}

export function removeSlot(slotId) {
  updateDb((db) => {
    const slot = db.slots.find((s) => s.id === slotId);
    if (!slot) throw notFound('این زمان پیدا نشد');
    if (slot.bookingId) throw badRequest('این زمان رزرو شده؛ اول نوبت را لغو کنید.');
    db.slots = db.slots.filter((s) => s.id !== slotId);
  });
}
