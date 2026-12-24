// Which clip a move plays: its own keyframes (`rig`, made in the Pose Studio) > built-in clip >
// old 11-number pose / video sequence > standing still.
import { BUILT_IN_CLIPS } from './builtInClips';
import { normalizeClip } from './clip';
import { legacyClip } from './legacy';
import { STAND } from './poseLibrary';

export function clipForMove(move) {
  if (!move) return normalizeClip({ frames: [{ pose: STAND }] });
  if (move.rig?.frames?.length) return normalizeClip(move.rig);
  if (BUILT_IN_CLIPS[move.id]) return normalizeClip(BUILT_IN_CLIPS[move.id]);
  const old = legacyClip(move);
  return normalizeClip(old ?? { frames: [{ pose: STAND }] });
}
