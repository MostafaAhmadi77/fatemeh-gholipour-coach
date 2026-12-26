// /api/athletes + coach profile
import { http } from './httpClient';

export const athletesApi = {
  list: () => http.get('/athletes'),
  /** coach: { name, phone, password, programTypeId, weightKg? } */
  create: (athlete) => http.post('/athletes', athlete),
  get: (athleteId) => http.get(`/athletes/${athleteId}`),
  /** coach: { name?, programTypeId?, modules?, heightCm?, weightKg? } */
  update: (athleteId, changes) => http.patch(`/athletes/${athleteId}`, changes),
  resetPassword: (athleteId, password) => http.put(`/athletes/${athleteId}/password`, { password }),
  /** coach: removes the athlete and all their data */
  remove: (athleteId) => http.delete(`/athletes/${athleteId}`),
  addWeight: (athleteId, kg) => http.post(`/athletes/${athleteId}/weights`, { kg }),
  coachProfile: () => http.get('/panel/coach'),
};
