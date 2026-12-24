// Exercise library = built-in moves + moves the coach created in the 3D studio.
import { builtInMoves } from '../data/builtInMoves.js';
import { getDb, updateDb } from '../data/store.js';

export const listMoves = () => [...builtInMoves, ...getDb().customMoves];

export function saveCustomMove(move) {
  const customMove = { ...move, custom: true };
  return updateDb((db) => {
    db.customMoves = db.customMoves.filter((m) => m.id !== customMove.id).concat(customMove);
    return customMove;
  });
}

export function deleteCustomMove(moveId) {
  updateDb((db) => {
    db.customMoves = db.customMoves.filter((m) => m.id !== moveId);
  });
}
