// /api/athletes/:athleteId/medical-tests — blood tests (image or PDF as a data URL).
import { http } from './httpClient';

const base = (athleteId) => `/athletes/${athleteId}/medical-tests`;

export const medicalTestsApi = {
  list: (athleteId) => http.get(base(athleteId)), // without file data
  get: (athleteId, testId) => http.get(`${base(athleteId)}/${testId}`), // with dataUrl
  /** { title, date: 'YYYY-MM-DD', fileName, dataUrl } */
  create: (athleteId, test) => http.post(base(athleteId), test),
  remove: (athleteId, testId) => http.delete(`${base(athleteId)}/${testId}`),
};
