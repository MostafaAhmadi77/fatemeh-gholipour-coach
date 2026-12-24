// Exercise library (built-in + custom 3D moves).
import * as movesService from '../services/moves.service.js';
import { createId } from '../utils/createId.js';

export const list = (_req, res) => res.json(movesService.listMoves());

export function create(req, res) {
  const move = { ...req.body, id: req.body.id || createId('custom') };
  res.status(201).json(movesService.saveCustomMove(move));
}

export function remove(req, res) {
  movesService.deleteCustomMove(req.params.moveId);
  res.status(204).end();
}
