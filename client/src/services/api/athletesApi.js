// /api/athletes + coach profile
import { http } from './httpClient';

export const athletesApi = {
  list: () => http.get('/athletes'),
  get: (athleteId) => http.get(`/athletes/${athleteId}`),
  /** coach: { name?, programTypeId?, modules? } */
  update: (athleteId, changes) => http.patch(`/athletes/${athleteId}`, changes),
  resetPassword: (athleteId, password) => http.put(`/athletes/${athleteId}/password`, { password }),
  addWeight: (athleteId, kg) => http.post(`/athletes/${athleteId}/weights`, { kg }),
  coachProfile: () => http.get('/panel/coach'),
};
