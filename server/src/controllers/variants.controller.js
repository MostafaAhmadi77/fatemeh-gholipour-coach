// Per-athlete 3D move tuning.
import * as variantsService from '../services/variants.service.js';

export const list = (req, res) => res.json(variantsService.listVariants(req.params.athleteId));

export function save(req, res) {
  variantsService.saveVariant(req.params.athleteId, req.params.moveId, req.body);
  res.status(204).end();
}
