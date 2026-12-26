// /api/assistant — AI coach assistant (coach only).
import { http } from './httpClient';

export const assistantApi = {
  status: () => http.get('/assistant/status'),
  list: (athleteId) => http.get(`/assistant/requests${athleteId ? `?athleteId=${athleteId}` : ''}`),
  get: (id) => http.get(`/assistant/requests/${id}`),
  currentProgram: (athleteId) => http.get(`/assistant/current-program/${athleteId}`),
  create: (body) => http.post('/assistant/requests', body),
  /** Runs the AI coach-vs-assistant comparison for the latest version (returns the request). */
  compare: (id) => http.post(`/assistant/requests/${id}/compare`, {}),
  revise: (id, comment) => http.post(`/assistant/requests/${id}/revise`, { comment }),
  /** Saves the coach's edits without sending (used before opening the PDF). */
  saveProgram: (id, program) => http.put(`/assistant/requests/${id}/program`, { program }),
  approve: (id, body) => http.post(`/assistant/requests/${id}/approve`, body),
  reject: (id, comment) => http.post(`/assistant/requests/${id}/reject`, { comment }),
  rate: (id, body) => http.post(`/assistant/requests/${id}/rate`, body),
  learned: () => http.get('/assistant/learned'),
  saveStyleGuide: (text) => http.put('/assistant/learned', { text }),
};
