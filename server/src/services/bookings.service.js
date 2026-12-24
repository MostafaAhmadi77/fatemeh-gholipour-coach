// Assessment bookings (نوبت‌دهی). Statuses: pending -> confirmed -> done, or cancelled.
// Cancelling frees the slot again.
import { getDb, updateDb } from '../data/store.js';
import { createId } from '../utils/createId.js';
import { badRequest, forbidden, notFound } from '../utils/HttpError.js';
import { isPast } from '../utils/tehranTime.js';

export const BOOKING_STATUSES = ['pending', 'confirmed', 'done', 'cancelled'];

/** Adds the slot's date/time and the assessment title so the client can show it directly. */
function withDetails(db, booking) {
  const slot = db.slots.find((s) => s.id === booking.slotId);
  const assessment = db.catalog.assessments.find((a) => a.id === booking.assessmentId);
  return {
    ...booking,
    date: slot?.date ?? booking.date,
    time: slot?.time ?? booking.time,
    assessmentTitle: assessment?.title ?? booking.assessmentId,
  };
}

const newestSlotFirst = (a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`);

export function createBooking({ slotId, assessmentId, name, phone, note, athleteId }) {
  return updateDb((db) => {
    if (!db.catalog.assessments.some((a) => a.id === assessmentId))
      throw badRequest('نوع معاینه را انتخاب کنید.');
    const slot = db.slots.find((s) => s.id === slotId);
    if (!slot || isPast(slot)) throw badRequest('این زمان دیگر در دسترس نیست.');
    if (slot.bookingId) throw badRequest('این زمان همین الان رزرو شد؛ زمان دیگری انتخاب کنید.');

    const booking = {
      id: createId('b'),
      slotId,
      date: slot.date, // kept on the booking so history survives if the slot is deleted later
      time: slot.time,
      assessmentId,
      athleteId: athleteId ?? null,
      name,
      phone,
      note: note ?? '',
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    db.bookings.push(booking);
    slot.bookingId = booking.id;
    return withDetails(db, booking);
  });
}

export function listBookings() {
  const db = getDb();
  return db.bookings.map((b) => withDetails(db, b)).sort(newestSlotFirst);
}

export function listAthleteBookings(athleteId) {
  const db = getDb();
  return db.bookings
    .filter((b) => b.athleteId === athleteId)
    .map((b) => withDetails(db, b))
    .sort(newestSlotFirst);
}

/** Coach changes the status; an athlete may only cancel their own booking. */
export function setStatus(bookingId, status, user) {
  if (!BOOKING_STATUSES.includes(status)) throw badRequest('وضعیت نامعتبر است.');
  return updateDb((db) => {
    const booking = db.bookings.find((b) => b.id === bookingId);
    if (!booking) throw notFound('نوبت پیدا نشد');
    if (user.role !== 'coach' && (booking.athleteId !== user.athleteId || status !== 'cancelled'))
      throw forbidden();

    booking.status = status;
    const slot = db.slots.find((s) => s.id === booking.slotId);
    if (status === 'cancelled' && slot?.bookingId === booking.id) slot.bookingId = null;
    return withDetails(db, booking);
  });
}
