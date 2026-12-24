// Renders one move in 3D, already tuned with the athlete's variant (if any).
// Built-in and Pose-Studio moves play their keyframes; old moves are converted (rig/moveClip.js).
import { useMemo } from 'react';
import { musclesForMove } from './muscles';
import { withDefaults } from './poseMath';
import Stage3D from './Stage3D';
import { useModelPrefs } from './useModelPrefs';

export default function MoveViewer({ move, variant, className }) {
  const { prefs } = useModelPrefs();
  const tuned = useMemo(() => withDefaults(variant), [variant]);
  const muscles = useMemo(() => musclesForMove(move), [move]);
  const view = useMemo(
    () =>
      variant ? { az: tuned.az, el: tuned.el } : (move.rig?.view ?? { az: tuned.az, el: tuned.el }),
    [variant, move, tuned],
  );

  return (
    <Stage3D
      className={className}
      move={move}
      variant={tuned}
      view={view}
      muscles={muscles}
      prefs={prefs}
    />
  );
}
