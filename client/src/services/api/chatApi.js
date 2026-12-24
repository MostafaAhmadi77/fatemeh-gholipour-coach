// /api/chat — coach <-> athlete messages
import { http } from './httpClient';

export const chatApi = {
  list: (athleteId) => http.get(`/chat/${athleteId}`),
  send: (athleteId, text) => http.post(`/chat/${athleteId}`, { text }),
  markRead: (athleteId) => http.post(`/chat/${athleteId}/read`),
  unread: () => http.get('/chat/unread'),
};
