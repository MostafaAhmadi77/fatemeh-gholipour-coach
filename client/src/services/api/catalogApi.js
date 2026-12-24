// /api/catalog — courses, program types, assessments (public read, coach edits)
import { http } from './httpClient';

export const catalogApi = {
  get: () => http.get('/catalog'),
  /** kind = 'courses' | 'programTypes'; a new item has no id */
  save: (kind, item) => http.put(`/catalog/${kind}/${item.id || 'new'}`, item),
  remove: (kind, id) => http.delete(`/catalog/${kind}/${id}`),
};
