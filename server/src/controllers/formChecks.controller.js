// Camera form-check reports.
import * as formChecksService from '../services/formChecks.service.js';

export const list = (req, res) => res.json(formChecksService.listFormChecks(req.params.athleteId));

export function create(req, res) {
  res.status(201).json(formChecksService.addFormCheck(req.params.athleteId, req.body));
}
