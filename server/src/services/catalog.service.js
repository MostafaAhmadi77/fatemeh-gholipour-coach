// The public catalog (courses, program types, assessments). Seeded from client/src/data/catalog;
// the coach can add, edit and delete courses and program types from her dashboard.
import { getDb, updateDb } from '../data/store.js';
import { badRequest } from '../utils/HttpError.js';
import { createId } from '../utils/createId.js';

export const EDITABLE_KINDS = ['courses', 'programTypes'];

export const getCatalog = () => getDb().catalog;

function assertKind(kind) {
  if (!EDITABLE_KINDS.includes(kind)) throw badRequest('این بخش قابل ویرایش نیست.');
}

/** Insert or replace one item (matched by id). */
export function saveItem(kind, item) {
  assertKind(kind);
  return updateDb((db) => {
    const saved = { ...item, id: item.id || createId(kind === 'courses' ? 'course' : 'program') };
    const list = db.catalog[kind];
    const index = list.findIndex((x) => x.id === saved.id);
    if (index >= 0) list[index] = saved;
    else list.push(saved);
    return saved;
  });
}

export function deleteItem(kind, id) {
  assertKind(kind);
  updateDb((db) => {
    db.catalog[kind] = db.catalog[kind].filter((x) => x.id !== id);
  });
}
