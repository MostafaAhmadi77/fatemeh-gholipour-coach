// Athletes list/detail, coach adds an athlete, coach edits (program type, modules, password), weight logging, coach profile.
import * as athletesService from '../services/athletes.service.js';
import { normalizePhone } from '../utils/digits.js';

export const list = (_req, res) => res.json(athletesService.listAthletes());

export function create(req, res) {
  const { name, phone, password, programTypeId, weightKg } = req.body;
  res.status(201).json(
    athletesService.addAthlete({
      name: name.trim(),
      phone: normalizePhone(phone),
      password,
      programTypeId,
      weightKg: weightKg ? Number(weightKg) : null,
    }),
  );
}

export const getOne = (req, res) => res.json(athletesService.getAthlete(req.params.athleteId));

export function update(req, res) {
  const { name, programTypeId, modules, heightCm, weightKg } = req.body;
  res.json(
    athletesService.updateAthlete(req.params.athleteId, {
      name: name?.trim(),
      programTypeId,
      modules,
      heightCm: heightCm ? Number(heightCm) : undefined,
      weightKg: weightKg ? Number(weightKg) : undefined,
    }),
  );
}

export function resetPassword(req, res) {
  athletesService.resetPassword(req.params.athleteId, req.body.password);
  res.status(204).end();
}

export function remove(req, res) {
  athletesService.deleteAthlete(req.params.athleteId);
  res.json({ ok: true });
}

export function addWeight(req, res) {
  res.status(201).json(athletesService.addWeight(req.params.athleteId, Number(req.body.kg)));
}

export const coachProfile = (_req, res) => res.json(athletesService.getCoachProfile());
