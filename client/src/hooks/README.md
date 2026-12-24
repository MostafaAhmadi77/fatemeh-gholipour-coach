# hooks/

`api/` wraps every API call in a React Query hook (`useAthletes`, `useProgram`, `useChatMessages`…).
Pages use these hooks — never `fetch` directly. Cache keys live in `api/queryKeys.js`.
