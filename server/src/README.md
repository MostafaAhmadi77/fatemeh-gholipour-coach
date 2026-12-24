# server/src

Express API for the Fatemeh Gholipour coaching site and dashboards. Request flow:

```
routes/  ->  middlewares/ (auth, validation)  ->  controllers/  ->  services/  ->  data/store.js
```

- `config/` – reads environment variables (one place for all settings)
- `data/` – seed data + the tiny JSON-file store (no external DB)
- `routes/` – URL -> controller mapping, one file per resource
- `controllers/` – read the request, call a service, send the response
- `services/` – business rules (who can see what, how a program is saved…)
- `middlewares/` – JWT auth, role checks, body validation, error handling
- `utils/` – small helpers (ids, HttpError, asyncHandler)
