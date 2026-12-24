// /api/auth — phone + one-time-code login
import { http } from './httpClient';

export const authApi = {
  requestOtp: (phone) => http.post('/auth/request-otp', { phone }),
  /** signup = { name, goal, weightKg } for new athletes */
  verifyOtp: (phone, code, signup) => http.post('/auth/verify-otp', { phone, code, signup }),
  me: () => http.get('/auth/me'),
};
