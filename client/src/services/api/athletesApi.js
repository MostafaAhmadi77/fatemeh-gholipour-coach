// /api/athletes + coach profile
import { http } from './httpClient';

export const athletesApi = {
  list: () => http.get('/athletes'),
  get: (athleteId) => http.get(`/athletes/${athleteId}`),
  addWeight: (athleteId, kg) => http.post(`/athletes/${athleteId}/weights`, { kg }),
  coachProfile: () => http.get('/panel/coach'),
};
