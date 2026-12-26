// Medical tests (آزمایش‌های پزشکی) an athlete uploads: blood-test photos or PDFs, with title + date.
// Stored as data URLs in the JSON store (demo-grade). PDF text is extracted once at upload time.
import { getDb, updateDb } from '../data/store.js';
import { createId } from '../utils/createId.js';
import { notFound } from '../utils/HttpError.js';
import { getAthlete } from './athletes.service.js';
import { pdfDataUrlToText } from './pdfText.js';

export const MAX_TESTS_PER_ATHLETE = 20;

const tests = (db = getDb()) => (db.medicalTests ??= []);

/** List view without the (large) file data. */
// eslint-disable-next-line no-unused-vars
const toSummary = ({ dataUrl, ...test }) => ({ ...test, hasText: Boolean(test.text) });

export const listTests = (athleteId) =>
  tests()
    .filter((t) => t.athleteId === athleteId)
    .sort((a, b) => b.date.localeCompare(a.date) || b.uploadedAt.localeCompare(a.uploadedAt))
    .map(toSummary);

export function getTest(athleteId, testId) {
  const test = tests().find((t) => t.id === testId && t.athleteId === athleteId);
  if (!test) throw notFound('آزمایش پیدا نشد');
  return test;
}

/** Full records (with data) for the assistant; unknown ids are skipped. */
export const testsByIds = (athleteId, ids = []) =>
  tests().filter((t) => t.athleteId === athleteId && ids.includes(t.id));

export async function addTest(athleteId, { title, date, fileName, dataUrl, uploadedBy }) {
  getAthlete(athleteId); // 404 for unknown athletes
  const kind = dataUrl.startsWith('data:application/pdf') ? 'pdf' : 'image';
  const test = {
    id: createId('mt'),
    athleteId,
    title,
    date,
    fileName: fileName || '',
    kind,
    sizeKb: Math.round((dataUrl.length * 3) / 4 / 1024),
    text: kind === 'pdf' ? await pdfDataUrlToText(dataUrl) : '',
    uploadedBy,
    uploadedAt: new Date().toISOString(),
    dataUrl,
  };
  return updateDb((db) => {
    const list = tests(db);
    const own = list.filter((t) => t.athleteId === athleteId);
    if (own.length >= MAX_TESTS_PER_ATHLETE) {
      const oldest = own.sort((a, b) => a.uploadedAt.localeCompare(b.uploadedAt))[0];
      list.splice(list.indexOf(oldest), 1); // keep the store small: drop the oldest upload
    }
    list.push(test);
    return toSummary(test);
  });
}

export function removeTest(athleteId, testId) {
  updateDb((db) => {
    const list = tests(db);
    const index = list.findIndex((t) => t.id === testId && t.athleteId === athleteId);
    if (index < 0) throw notFound('آزمایش پیدا نشد');
    list.splice(index, 1);
  });
}
