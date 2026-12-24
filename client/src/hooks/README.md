# hooks/

`api/` wraps every API call in a React Query hook (`useAthletes`, `useCatalog`, `useBookings`,
`useNutrition`, `useProgram`, `useChatMessages`…). Pages use these hooks — never `fetch` directly.
Cache keys live in `api/queryKeys.js`. `auth/usePasswordLogin.js` is shared by both login pages.
