// React Query cache keys — one place so invalidation is consistent.
export const queryKeys = {
  athletes: ['athletes'],
  athlete: (id) => ['athletes', id],
  coach: ['coach'],
  catalog: ['catalog'],
  program: (athleteId) => ['program', athleteId],
  nutrition: (athleteId) => ['nutrition', athleteId],
  moves: ['moves'],
  variants: (athleteId) => ['variants', athleteId],
  chat: (athleteId) => ['chat', athleteId],
  unread: ['chat', 'unread'],
  formChecks: (athleteId) => ['formChecks', athleteId],
  medicalTests: (athleteId) => ['medicalTests', athleteId],
  openSlots: ['slots', 'open'],
  slots: ['slots', 'all'],
  bookings: ['bookings'],
  myBookings: ['bookings', 'mine'],
  assistantStatus: ['assistant', 'status'],
  assistantRequests: (athleteId) => ['assistant', 'requests', athleteId ?? 'all'],
  assistantRequest: (id) => ['assistant', 'request', id],
  assistantLearned: ['assistant', 'learned'],
};

// Chat & unread counts refresh on this interval (simple polling, no websockets needed).
export const CHAT_REFRESH_MS = 4000;
