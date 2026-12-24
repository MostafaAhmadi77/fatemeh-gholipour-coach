// /api/bookings (assessment bookings) and /api/slots (coach's open times)
import { http } from './httpClient';

export const bookingsApi = {
  openSlots: () => http.get('/bookings/slots'),
  /** { slotId, assessmentId, name, phone, note } — links to the athlete when logged in */
  create: (booking) => http.post('/bookings', booking),
  list: () => http.get('/bookings'), // coach
  mine: () => http.get('/bookings/mine'), // athlete
  setStatus: (id, status) => http.patch(`/bookings/${id}`, { status }),
};

export const slotsApi = {
  list: () => http.get('/slots'),
  /** date = "2026-12-28", times = ["10:00", "17:30"] */
  add: (date, times) => http.post('/slots', { date, times }),
  remove: (id) => http.delete(`/slots/${id}`),
};
