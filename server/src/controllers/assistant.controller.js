// AI coach assistant endpoints (coach only). Thin layer: read the request, call assistant.service.
import * as assistant from '../services/assistant.service.js';
import { getStats, getStyleGuide, setStyleGuide } from '../services/ai/memory.js';

export const status = (_req, res) => res.json(assistant.status());

export const list = (req, res) => res.json(assistant.listRequests(req.query.athleteId));

/** One request + its body data (height, weight, BMI) for the result view and the PDF. */
export function getOne(req, res) {
  const request = assistant.getRequest(req.params.id);
  res.json({ ...request, body: assistant.bodyOf(request) });
}

export const currentProgram = (req, res) =>
  res.json({ text: assistant.currentProgramText(req.params.athleteId) });

export async function create(req, res) {
  const { athleteId, draftText, level, notes, photos = [], heightCm, weightKg } = req.body;
  res.status(201).json(
    await assistant.createRequest({
      athleteId,
      draftText,
      level,
      notes,
      photos,
      heightCm: Number(heightCm) || null,
      weightKg: Number(weightKg) || null,
      medicalTestIds: req.body.medicalTestIds ?? [],
      profile: req.body.profile ?? {},
    }),
  );
}

export async function revise(req, res) {
  res.json(await assistant.reviseRequest(req.params.id, req.body.comment.trim()));
}

/** Coach draft vs assistant program comparison (AI call), when it was not done during generation. */
export async function compare(req, res) {
  const request = await assistant.compareLatest(req.params.id);
  res.json({ ...request, body: assistant.bodyOf(request) });
}

export const saveEdits = (req, res) =>
  res.json(assistant.saveEdits(req.params.id, req.body.program));

export async function approve(req, res) {
  const { program, rating, feedback } = req.body;
  res.json(
    await assistant.approveRequest(req.params.id, { program, rating, feedback: feedback?.trim() }),
  );
}

export async function reject(req, res) {
  res.json(await assistant.rejectRequest(req.params.id, req.body.comment?.trim() ?? ''));
}

export async function rate(req, res) {
  const { rating, feedback } = req.body;
  res.json(await assistant.rateRequest(req.params.id, { rating, feedback: feedback?.trim() }));
}

export const learned = (_req, res) =>
  res.json({ styleGuide: getStyleGuide(), stats: getStats(), ...assistant.status() });

export const updateStyleGuide = (req, res) => res.json(setStyleGuide(req.body.text, 'coach'));
