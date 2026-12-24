// React Query cache keys — one place so invalidation is consistent.
export const queryKeys = {
  athletes: ['athletes'],
  athlete: (id) => ['athletes', id],
  coach: ['coach'],
  program: (athleteId) => ['program', athleteId],
  moves: ['moves'],
  variants: (athleteId) => ['variants', athleteId],
  chat: (athleteId) => ['chat', athleteId],
  unread: ['chat', 'unread'],
  formChecks: (athleteId) => ['formChecks', athleteId],
  contact: ['contact'],
};

// Chat & unread counts refresh on this interval (simple polling, no websockets needed).
export const CHAT_REFRESH_MS = 4000;
