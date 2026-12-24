// GET /api/catalog (public) · PUT/DELETE /api/catalog/:kind/:id (coach).
import * as catalogService from '../services/catalog.service.js';

export const get = (_req, res) => res.json(catalogService.getCatalog());

export function save(req, res) {
  const id = req.params.id === 'new' ? '' : req.params.id;
  res.json(catalogService.saveItem(req.params.kind, { ...req.body, id }));
}

export function remove(req, res) {
  catalogService.deleteItem(req.params.kind, req.params.id);
  res.status(204).end();
}
