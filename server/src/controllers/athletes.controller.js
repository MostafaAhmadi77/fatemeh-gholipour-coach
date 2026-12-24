// Athletes list/detail, coach edits (program type, modules, password), weight logging, coach profile.
import * as athletesService from '../services/athletes.service.js';

export const list = (_req, res) => res.json(athletesService.listAthletes());

export const getOne = (req, res) => res.json(athletesService.getAthlete(req.params.athleteId));

export function update(req, res) {
  const { name, programTypeId, modules } = req.body;
  res.json(
    athletesService.updateAthlete(req.params.athleteId, {
      name: name?.trim(),
      programTypeId,
      modules,
    }),
  );
}

export function resetPassword(req, res) {
  athletesService.resetPassword(req.params.athleteId, req.body.password);
  res.status(204).end();
}

export function addWeight(req, res) {
  res.status(201).json(athletesService.addWeight(req.params.athleteId, Number(req.body.kg)));
}

export const coachProfile = (_req, res) => res.json(athletesService.getCoachProfile());
