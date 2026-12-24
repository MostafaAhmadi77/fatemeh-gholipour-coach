// /api/contact — consultation requests
import { http } from './httpClient';

export const contactApi = {
  send: (request) => http.post('/contact', request), // public consultation form
  list: () => http.get('/contact'),
  markRead: (id) => http.patch(`/contact/${id}/read`),
};
