// /api/assistant — AI coach assistant (coach only).
import { http } from './httpClient';

export const assistantApi = {
  status: () => http.get('/assistant/status'),
  list: (athleteId) => http.get(`/assistant/requests${athleteId ? `?athleteId=${athleteId}` : ''}`),
  get: (id) => http.get(`/assistant/requests/${id}`),
  currentProgram: (athleteId) => http.get(`/assistant/current-program/${athleteId}`),
  create: (body) => http.post('/assistant/requests', body),
  revise: (id, comment) => http.post(`/assistant/requests/${id}/revise`, { comment }),
  approve: (id, body) => http.post(`/assistant/requests/${id}/approve`, body),
  reject: (id, comment) => http.post(`/assistant/requests/${id}/reject`, { comment }),
  rate: (id, body) => http.post(`/assistant/requests/${id}/rate`, body),
  learned: () => http.get('/assistant/learned'),
  saveStyleGuide: (text) => http.put('/assistant/learned', { text }),
};
