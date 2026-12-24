// /api/nutrition — an athlete's nutrition plan
import { http } from './httpClient';

export const nutritionApi = {
  get: (athleteId) => http.get(`/nutrition/${athleteId}`),
  send: (athleteId, plan) => http.put(`/nutrition/${athleteId}`, plan),
};
