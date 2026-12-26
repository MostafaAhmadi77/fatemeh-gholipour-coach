// AI coach assistant: create a request (photos + athlete info + coach draft) → needs assessment + the
// assistant's own program → comparison with the coach draft → coach edits → approve (sent as the athlete's
// program) / revise / reject, with rating + feedback memory.
import { getDb, updateDb } from '../data/store.js';
import { createId } from '../utils/createId.js';
import { computeBmi, currentWeight } from '../utils/bmi.js';
import { badRequest, notFound } from '../utils/HttpError.js';
import { getAthlete, updateAthlete } from './athletes.service.js';
import { testsByIds } from './medicalTests.service.js';
import { listMoves } from './moves.service.js';
import { getProgram, sendProgram } from './programs.service.js';
import { normalizeProfile } from './ai/athleteProfile.js';
import { aiInfo, chatJson, isAiConfigured, pickModel } from './ai/client.js';
import { aiComparison, demoComparison, quickComparison } from './ai/comparison.js';
import { demoResult } from './ai/demo.js';
import {
  assistantDb,
  describeEdits,
  getStyleGuide,
  learnFromFeedback,
  pickExamples,
} from './ai/memory.js';
import { programToText } from './ai/programText.js';
import { buildGenerateMessages } from './ai/prompts.js';
import { normalizeProgram, normalizeResult, toAthleteProgram } from './ai/resultShape.js';

export const ANGLES = ['front', 'back', 'left', 'right', 'extra'];
export const MAX_PHOTOS = 6;
// Vercel stops a function after 60 s: the comparison runs in the same request only when generation
// left enough time; otherwise the client asks for it with POST /requests/:id/compare.
const INLINE_COMPARE_BUDGET_MS = 30_000;
const INLINE_COMPARE_TIMEOUT_MS = 25_000;

const programTypeId = (athleteId) =>
  getDb().athletes.find((a) => a.id === athleteId)?.programTypeId;
const programTypeTitle = (id) => getDb().catalog.programTypes.find((p) => p.id === id)?.title ?? id;

function findRequest(db, id) {
  const request = assistantDb(db).requests.find((r) => r.id === id);
  if (!request) throw notFound('درخواست پیدا نشد');
  return request;
}

/** List view: no photos (they are big), just counts and the latest version summary. */
const toSummary = (r) => ({
  id: r.id,
  athleteId: r.athleteId,
  status: r.status,
  createdAt: r.createdAt,
  updatedAt: r.updatedAt,
  photoCount: r.input.photos.length,
  testCount: r.input.medicalTestIds?.length ?? 0,
  title: (r.finalProgram ?? r.versions.at(-1)?.program)?.title ?? '',
  versions: r.versions.length,
  mode: r.versions.at(-1)?.mode,
  model: r.versions.at(-1)?.model ?? null,
  rating: r.rating ?? null,
});

export const status = () => aiInfo();

export function listRequests(athleteId) {
  return assistantDb()
    .requests.filter((r) => !athleteId || r.athleteId === athleteId)
    .map(toSummary)
    .reverse();
}

export const getRequest = (id) => findRequest(getDb(), id);

/** Height/weight of the request (falls back to the athlete profile) + BMI. */
export function bodyOf(request, athlete = getAthlete(request.athleteId)) {
  const heightCm = request.input.heightCm || athlete.heightCm || null;
  const weightKg = request.input.weightKg || currentWeight(athlete);
  return { heightCm, weightKg, bmi: computeBmi(heightCm, weightKg) };
}

/** Runs the model (or demo) for a request. revision = { comment } when the coach asked for a rewrite. */
async function generate(request, revision) {
  const athlete = getAthlete(request.athleteId);
  const moves = listMoves();
  const previous = request.versions.at(-1);
  const ctx = {
    athlete,
    programTypeTitle: programTypeTitle(athlete.programTypeId),
    input: request.input,
    body: bodyOf(request, athlete),
    photos: [], // text-only assistant: images are never sent to the model
    tests: testsByIds(request.athleteId, request.input.medicalTestIds).filter(
      (t) => t.kind !== 'image',
    ),
    styleGuide: getStyleGuide().text,
    examples: pickExamples(request, programTypeId),
    moves,
    revision: revision && {
      comment: revision.comment,
      previousProgramText: programToText(previous?.program),
    },
  };

  // Same rule for first generation and revisions: only images (body photos, lab photos) need the
  // vision model; PDF lab text is plain text, so the cheaper text model reads it.
  const hasAttachments = ctx.photos.length > 0 || ctx.tests.some((t) => t.kind === 'image');
  const model = pickModel(hasAttachments);

  const startedAt = Date.now();
  let raw;
  if (isAiConfigured()) raw = await chatJson(buildGenerateMessages(ctx), { model });
  else raw = demoResult(ctx);

  let result;
  try {
    result = normalizeResult(raw, moves);
  } catch (error) {
    throw badRequest(`خروجی هوش مصنوعی ناقص بود (${error.message})؛ دوباره امتحان کن`);
  }

  const compareInput = { draftText: request.input.draftText, ...result };
  let comparison;
  if (!isAiConfigured()) comparison = demoComparison({ ...compareInput, reasons: raw.demoReasons });
  else if (Date.now() - startedAt < INLINE_COMPARE_BUDGET_MS)
    comparison = await aiComparison(compareInput, { timeoutMs: INLINE_COMPARE_TIMEOUT_MS });
  else comparison = quickComparison(compareInput);

  return {
    id: createId('v'),
    createdAt: new Date().toISOString(),
    mode: aiInfo().mode,
    model, // the model actually called (null in demo mode)
    modelKind: hasAttachments ? 'vision' : 'text',
    revisionComment: revision?.comment ?? '',
    examplesUsed: ctx.examples.length,
    ...result,
    comparison,
  };
}

export async function createRequest({
  athleteId,
  draftText,
  level,
  notes,
  photos,
  heightCm,
  weightKg,
  medicalTestIds,
  profile: rawProfile,
}) {
  getAthlete(athleteId); // 404 for unknown athletes
  const profile = normalizeProfile({ level, ...rawProfile });
  // Height/weight and the structured athlete info typed in the form also update the athlete profile.
  updateAthlete(athleteId, { heightCm, weightKg, profile });
  const tests = testsByIds(athleteId, medicalTestIds ?? []);
  const request = {
    id: createId('ai'),
    athleteId,
    status: 'generated',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    // NOTE: photos are kept as base64 data URLs in the JSON store (demo). Use object storage in production.
    input: {
      draftText: draftText ?? '',
      level: profile.level ?? level ?? '',
      notes: notes ?? '',
      profile,
      photos,
      heightCm: heightCm || null,
      weightKg: weightKg || null,
      medicalTestIds: tests.map((t) => t.id),
      medicalTests: tests.map(({ id, title, date, kind }) => ({ id, title, date, kind })), // labels only
    },
    versions: [],
    finalProgram: null,
    rating: null,
    feedback: '',
    decisions: [],
  };
  request.versions.push(await generate(request));
  return updateDb((db) => {
    assistantDb(db).requests.push(request);
    return request;
  });
}

export async function reviseRequest(id, comment) {
  const request = getRequest(id);
  if (request.status === 'approved') throw badRequest('این برنامه قبلاً تأیید و ارسال شده');
  const version = await generate(request, { comment });
  return updateDb((db) => {
    const r = findRequest(db, id);
    r.versions.push(version);
    delete r.editedProgram; // edits belonged to the previous version
    r.status = 'generated';
    r.updatedAt = new Date().toISOString();
    r.decisions.push({ type: 'revise', comment, at: r.updatedAt });
    return r;
  });
}

/** (Re)runs the AI comparison for the latest version (when it did not fit in the generation request). */
export async function compareLatest(id) {
  const request = getRequest(id);
  const latest = request.versions.at(-1);
  const comparison = await aiComparison({ draftText: request.input.draftText, ...latest });
  return updateDb((db) => {
    const r = findRequest(db, id);
    const version = r.versions.find((v) => v.id === latest.id);
    if (version) version.comparison = comparison;
    return r;
  });
}

/** Saves the coach's edited program without sending it. */
export function saveEdits(id, program) {
  const normalized = normalizeProgram(program, listMoves());
  return updateDb((db) => {
    const r = findRequest(db, id);
    r.editedProgram = normalized;
    r.updatedAt = new Date().toISOString();
    return r;
  });
}

/** Approve: send to the athlete (regular program flow), store the final version, learn from edits. */
export async function approveRequest(id, { program, rating, feedback }) {
  const request = getRequest(id);
  const finalProgram = normalizeProgram(program ?? request.versions.at(-1).program, listMoves());
  if (!finalProgram.days.length) throw badRequest('برنامه حداقل یک روز با حرکت لازم دارد');

  const sent = sendProgram(request.athleteId, {
    ...toAthleteProgram(finalProgram),
    source: 'assistant',
  });
  const edits = describeEdits(request.versions.at(-1).program, finalProgram);
  updateDb((db) => {
    const r = findRequest(db, id);
    r.status = 'approved';
    r.finalProgram = finalProgram;
    r.edits = edits;
    r.approvedAt = r.updatedAt = new Date().toISOString();
    if (rating) r.rating = rating;
    if (feedback) r.feedback = feedback;
    r.decisions.push({ type: 'approve', at: r.approvedAt });
  });
  await learnFromFeedback({ decision: 'تأیید و ارسال', rating, text: feedback, edits });
  return { request: getRequest(id), program: sent };
}

export async function rejectRequest(id, comment) {
  updateDb((db) => {
    const r = findRequest(db, id);
    r.status = 'rejected';
    r.updatedAt = new Date().toISOString();
    r.feedback = comment || r.feedback;
    r.decisions.push({ type: 'reject', comment, at: r.updatedAt });
  });
  await learnFromFeedback({ decision: 'رد کامل برنامه', text: comment });
  return getRequest(id);
}

export async function rateRequest(id, { rating, feedback }) {
  updateDb((db) => {
    const r = findRequest(db, id);
    r.rating = rating;
    if (feedback) r.feedback = feedback;
    r.updatedAt = new Date().toISOString();
  });
  await learnFromFeedback({ rating, text: feedback });
  return getRequest(id);
}

/** The athlete's current program as draft text (the "load current program" button). */
export function currentProgramText(athleteId) {
  const moves = listMoves();
  const nameOf = (ex) => ex.name || moves.find((m) => m.id === ex.moveId)?.name || ex.moveId;
  return programToText(getProgram(athleteId), nameOf);
}
