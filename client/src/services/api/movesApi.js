// /api/moves (exercise library) and /api/variants (per-athlete 3D tuning)
import { http } from './httpClient';

export const movesApi = {
  list: () => http.get('/moves'),
  create: (move) => http.post('/moves', move),
  remove: (moveId) => http.delete(`/moves/${moveId}`),
};

export const variantsApi = {
  list: (athleteId) => http.get(`/variants/${athleteId}`),
  save: (athleteId, moveId, variant) => http.put(`/variants/${athleteId}/${moveId}`, variant),
};
