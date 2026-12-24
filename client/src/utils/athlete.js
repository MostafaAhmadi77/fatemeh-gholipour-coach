// Small helpers about an athlete object.

/** Most recent logged weight (falls back to the start weight). */
export function latestWeight(athlete) {
  const last = athlete.weights?.[athlete.weights.length - 1];
  return last ? last.kg : athlete.startWeight;
}

/** First letter of a name, used inside avatars. */
export const initial = (name = '') => name.trim().charAt(0) || '؟';
