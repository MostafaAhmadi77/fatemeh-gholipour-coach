// Undo / redo for the studio document. Quick repeated edits of the same slider are merged into
// one step, so one drag = one undo.
import { useCallback, useState } from 'react';

const MERGE_MS = 700;
const LIMIT = 80;

export function usePoseHistory(initial) {
  const [state, setState] = useState(() => ({
    past: [],
    present: initial,
    future: [],
    key: null,
    at: 0,
  }));

  /** change(updater, mergeKey?) — updater gets the current doc and returns the next one. */
  const change = useCallback((updater, mergeKey = null) => {
    setState((s) => {
      const next = updater(s.present);
      if (next === s.present) return s;
      const now = Date.now();
      const merge = mergeKey && mergeKey === s.key && now - s.at < MERGE_MS;
      return {
        past: merge ? s.past : [...s.past, s.present].slice(-LIMIT),
        present: next,
        future: [],
        key: mergeKey,
        at: now,
      };
    });
  }, []);

  /** Changes that should not be undoable (selecting a frame, play state…). */
  const silent = useCallback(
    (updater) => setState((s) => ({ ...s, present: updater(s.present), key: null })),
    [],
  );

  const undo = useCallback(
    () =>
      setState((s) =>
        s.past.length
          ? {
              past: s.past.slice(0, -1),
              present: s.past[s.past.length - 1],
              future: [s.present, ...s.future],
              key: null,
              at: 0,
            }
          : s,
      ),
    [],
  );
  const redo = useCallback(
    () =>
      setState((s) =>
        s.future.length
          ? {
              past: [...s.past, s.present],
              present: s.future[0],
              future: s.future.slice(1),
              key: null,
              at: 0,
            }
          : s,
      ),
    [],
  );
  const reset = useCallback(
    (doc) => setState({ past: [], present: doc, future: [], key: null, at: 0 }),
    [],
  );

  return {
    doc: state.present,
    change,
    silent,
    undo,
    redo,
    reset,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
  };
}
