// Booking endpoints: open slots, create a booking, lists for coach/athlete, status changes,
// and the coach's slot management.
import * as bookingsService from '../services/bookings.service.js';
import * as slotsService from '../services/slots.service.js';
import { normalizePhone } from '../utils/digits.js';

export const openSlots = (_req, res) => res.json(slotsService.listOpenSlots());

export function create(req, res) {
  const { slotId, assessmentId, name, phone, note } = req.body;
  const booking = bookingsService.createBooking({
    slotId,
    assessmentId,
    name: name.trim(),
    phone: normalizePhone(phone),
    note: note?.trim(),
    athleteId: req.user?.role === 'athlete' ? req.user.athleteId : null,
  });
  res.status(201).json(booking);
}

export const list = (_req, res) => res.json(bookingsService.listBookings());

export const mine = (req, res) => res.json(bookingsService.listAthleteBookings(req.user.athleteId));

export function setStatus(req, res) {
  res.json(bookingsService.setStatus(req.params.id, req.body.status, req.user));
}

export const allSlots = (_req, res) => res.json(slotsService.listAllSlots());

export function addSlots(req, res) {
  res.status(201).json(slotsService.addSlots(req.body.date, req.body.times));
}

export function removeSlot(req, res) {
  slotsService.removeSlot(req.params.id);
  res.status(204).end();
}
