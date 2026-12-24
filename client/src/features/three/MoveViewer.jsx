// Renders one move in 3D, already tuned with the athlete's variant (if any).
import { useMemo } from 'react';
import { musclesForMove } from './muscles';
import { posesForMove, withDefaults } from './poseMath';
import Stage3D from './Stage3D';
import { useModelPrefs } from './useModelPrefs';

export default function MoveViewer({ move, variant, className }) {
  const { prefs } = useModelPrefs();
  const tuned = useMemo(() => withDefaults(variant), [variant]);
  const poses = useMemo(() => posesForMove(move), [move]);
  const muscles = useMemo(() => musclesForMove(move), [move]);

  return (
    <Stage3D
      className={className}
      poses={poses}
      seq={move.seq}
      variant={tuned}
      view={{ az: tuned.az, el: tuned.el }}
      dumbbells={move.dumbbells}
      bench={move.id === 'hip-thrust'}
      muscles={muscles}
      prefs={prefs}
    />
  );
}
