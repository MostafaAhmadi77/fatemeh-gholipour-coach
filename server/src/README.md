# server/src

Express API for the Fatemeh Gholipour coaching site and dashboards. Request flow:

```
routes/  ->  middlewares/ (auth, validation)  ->  controllers/  ->  services/  ->  data/store.js
```

- `config/` – reads environment variables (one place for all settings)
- `data/` – demo seed data (`seedData.js`, `seedPlans.js`), catalog defaults (imported from
  `client/src/data/catalog`), built-in moves and the tiny JSON-file store
- `routes/` – URL -> controller mapping, one file per resource
- `controllers/` – read the request, call a service, send the response
- `services/` – business rules (auth, bookings & slots, catalog, programs, nutrition…)
- `services/ai/` – AI coach assistant: OpenAI-compatible `client.js`, `prompts.js`, `demo.js` (no key),
  `memory.js` (style guide + few-shot examples), `resultShape.js` (validate output), `programText.js`
- `middlewares/` – JWT auth (`requireAuth`, `optionalAuth`), role checks, body validation, errors
- `utils/` – password hashing, Tehran time for slots, ids, HttpError, digits
