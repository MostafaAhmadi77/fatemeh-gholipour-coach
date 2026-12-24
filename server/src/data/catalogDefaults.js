// Default catalog (courses, program types, assessments). The texts live in ONE place —
// client/src/data/catalog — and the server seeds its database from them.
export {
  assessments,
  courseCategories,
  courses,
  programCategories,
  programTypes,
} from '../../../client/src/data/catalog/index.js';
