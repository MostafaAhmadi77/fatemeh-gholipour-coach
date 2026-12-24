// /api/auth — phone + password login and athlete sign-up
import { http } from './httpClient';

export const authApi = {
  /** role = 'coach' | 'athlete' (which login page is used) */
  login: ({ phone, password, role }) => http.post('/auth/login', { phone, password, role }),
  /** { name, phone, password, programTypeId, weightKg? } */
  signup: (data) => http.post('/auth/signup', data),
  me: () => http.get('/auth/me'),
};
