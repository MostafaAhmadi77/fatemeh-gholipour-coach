// Gives athlete pages "open in 3D" and "camera form check" for any move, plus the modals to render.
//   const actions = useExerciseActions(athleteId);
//   actions.open3D(move); actions.openFormCheck(move, exercise); …  {actions.modals}
import { useState } from 'react';
import { useVariants } from '@/hooks/api/useMoves';
import { FormCheckModal } from '@/features/formCheck/FormCheckModal';
import { MoveViewerModal } from '@/features/three/MoveViewerModal';

export function useExerciseActions(athleteId) {
  const { data: variants = {} } = useVariants(athleteId);
  const [move3D, setMove3D] = useState(null);
  const [formCheck, setFormCheck] = useState(null); // { move, exercise }

  const modals = (
    <>
      <MoveViewerModal
        move={move3D}
        variant={move3D ? variants[move3D.id] : null}
        onClose={() => setMove3D(null)}
      />
      {formCheck && (
        <FormCheckModal
          open
          onClose={() => setFormCheck(null)}
          athleteId={athleteId}
          move={formCheck.move}
          variant={variants[formCheck.move.id]}
          repsText={formCheck.exercise?.reps}
        />
      )}
    </>
  );

  return {
    variants,
    open3D: (move) => setMove3D(move),
    openFormCheck: (move, exercise) => setFormCheck({ move, exercise }),
    modals,
  };
}
