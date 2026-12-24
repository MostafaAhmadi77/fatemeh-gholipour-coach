// /api/programs + /api/panel/today
import { http } from './httpClient';

export const programsApi = {
  get: (athleteId) => http.get(`/programs/${athleteId}`),
  send: (athleteId, program) => http.put(`/programs/${athleteId}`, program),
  today: () => http.get('/panel/today'),
};
