// /api/form-checks — camera form-check reports
import { http } from './httpClient';

export const formChecksApi = {
  list: (athleteId) => http.get(`/form-checks/${athleteId}`),
  create: (athleteId, report) => http.post(`/form-checks/${athleteId}`, report),
};
