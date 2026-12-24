// Athletes list/detail, weight logging and the coach profile.
import * as athletesService from '../services/athletes.service.js';

export const list = (_req, res) => res.json(athletesService.listAthletes());

export const getOne = (req, res) => res.json(athletesService.getAthlete(req.params.athleteId));

export function addWeight(req, res) {
  res.status(201).json(athletesService.addWeight(req.params.athleteId, Number(req.body.kg)));
}

export const coachProfile = (_req, res) => res.json(athletesService.getCoachProfile());
