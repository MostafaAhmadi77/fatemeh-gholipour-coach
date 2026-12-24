# Coach Style Sport — Sara Ahmadi · FitZone

A complete, Persian (RTL) website and training panel for **سارا احمدی · مربی بدنسازی و فیتنس بانوان**,
recreated from <https://coach-style-sport.vercel.app/> as a clean, easy-to-edit codebase.

- **Public website** — Home, About, Services, Plans, Results, Contact (consultation form, `?plan=basic|pro|vip`).
- **FitZone athlete panel** — today's workout, guided workout mode with automatic rest timer, 3D animated
  exercises (three.js), camera form check with in-browser AI (MediaPipe), progress chart, workout reminder,
  chat with the coach.
- **FitZone coach panel** — dashboard, athletes, athlete detail, program builder with templates, exercise
  library, 3D studio (tune a move per athlete · build a new move · create a move from a video), chat.
- **Installable PWA** ("نصب اپ") — manifest, service worker, iOS "Add to Home Screen" tip.

| Layer    | Stack                                                                                                                                            |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Frontend | React 18, Vite, Tailwind CSS, React Router, React Query, three.js + @react-three/fiber + drei, recharts, MediaPipe Tasks Vision, vite-plugin-pwa |
| Backend  | Node.js + Express, JWT auth, JSON-file store (no database to install)                                                                            |

---

## Quick start

Requirements: **Node.js 18.18+** (20 LTS recommended).

```bash
npm install          # installs root, client and server (npm workspaces)
npm run dev          # API on http://localhost:4000 + website on http://localhost:5173
```

Open <http://localhost:5173>. Panel login (demo mode, no SMS needed):

Coach and athletes have **separate login pages and separate panels**:

| Role           | Login page     | Panel      | Phone         | Code                       |
| -------------- | -------------- | ---------- | ------------- | -------------------------- |
| Coach (سارا)   | `/coach/login` | `/coach`   | `09120000000` | any 5 digits, e.g. `12345` |
| Athlete (مریم) | `/login`       | `/athlete` | `09121234567` | any 5 digits               |

New athletes sign up on the athlete login page ("ثبت‌نام") and are linked to the coach automatically. The coach login has no sign-up.

### All scripts (run from the repo root)

| Command                        | What it does                                         |
| ------------------------------ | ---------------------------------------------------- |
| `npm run dev`                  | Server + client together (concurrently, auto-reload) |
| `npm run dev:client`           | Only the Vite dev server                             |
| `npm run dev:server`           | Only the API (`node --watch`)                        |
| `npm run build`                | Production build of the client → `client/dist`       |
| `npm start`                    | Start the API in production mode                     |
| `npm run lint`                 | ESLint on the client                                 |
| `npm run format`               | Prettier on the whole repo                           |
| `npm run reset-data -w server` | Restore the demo data in `server/data/db.json`       |

---

## Folder structure

```
coach-style-sport/
├── package.json            # npm workspaces + root scripts
├── client/                 # React app (Vite)
│   ├── index.html
│   ├── vite.config.js      # React, PWA manifest, "@/" alias, /api dev proxy
│   ├── tailwind.config.js  # colors, font, shadows (the brand look)
│   ├── public/             # hero image, app icons, 3D humanoid model (models/Xbot.glb)
│   └── src/
│       ├── app/            # App.jsx, AppProviders.jsx, router.jsx (all routes)
│       ├── pages/          # one folder per page/route
│       │   ├── home/ about/ services/ plans/ results/ contact/ login/ coach-login/ not-found/
│       │   ├── athlete/    # AthleteLayout + today/ program/ progress/ viewer/ form-check/ chat/
│       │   └── coach/      # CoachLayout + dashboard/ athletes/ athlete-detail/ program/ library/ studio/ chat/
│       ├── components/
│       │   ├── ui/         # Button, Card, Badge, Avatar, Section, SectionTitle, PageHero, Tabs, Modal, FormFields…
│       │   └── layout/     # SiteHeader, MobileMenu, SiteFooter, SiteLayout, PanelLayout, ProtectedRoute, InstallAppButton
│       ├── features/
│       │   ├── home/       # HeroSection, StatsStrip, Marquee, AboutPreview, …, Testimonials
│       │   ├── marketing/  # ServicesGrid, StepsGrid, PlansGrid, PlanCard (shared by several pages)
│       │   ├── three/      # 3D: Stage3D, AnimatedFigure, buildMannequin, HumanoidRig, poseMath, movePoses…
│       │   ├── workout/    # ExerciseCard, WorkoutPlayer, RestTimerRing, ReminderCard, useExerciseActions
│       │   ├── formCheck/  # FormCheckModal, useCameraFormCheck, formRules, RepCounter, poseDetector
│       │   ├── chat/       # ChatThread
│       │   ├── progress/   # WeightChart, WeightForm
│       │   └── coach/      # dashboard widgets, AthleteList, ProgramEditor, studio/ (3 studio tabs)
│       ├── data/           # ALL site texts & content (edit text here)
│       ├── config/site.js  # name, phone, Instagram, address, API URL, model URLs
│       ├── services/api/   # fetch functions per resource (httpClient adds the JWT)
│       ├── hooks/api/      # React Query hooks wrapping the API
│       ├── context/        # AuthContext (session), ToastContext
│       ├── utils/          # Persian digits, Jalali dates, schedule, beep/vibrate, storage…
│       ├── styles/         # index.css (Vazirmatn font + Tailwind)
│       └── assets/fonts/   # Vazirmatn woff2
└── server/                 # Express API
    ├── .env.example
    └── src/
        ├── index.js        # starts the server
        ├── app.js          # express app: CORS, JSON, routes, errors
        ├── config/env.js   # all environment variables
        ├── routes/         # URL → controller (one file per resource)
        ├── controllers/    # read request, call service, send response
        ├── services/       # business logic
        ├── middlewares/    # requireAuth (JWT), requireRole, canAccessAthlete, validateBody, errorHandler
        ├── data/           # seedData.js (demo data), store.js (JSON file), builtInMoves.js, publicContent.js
        └── utils/          # HttpError, createId, digits, weekDays
```

Every main folder has a short `README.md` and every file starts with a one-line comment explaining its role.

---

## Where do I change…? (to change X, edit file Y)

### Website content (all Persian texts)

| To change…                                                       | Edit                                                       |
| ---------------------------------------------------------------- | ---------------------------------------------------------- |
| Coach name, phone, Instagram, city, address                      | `client/src/config/site.js`                                |
| Header / panel menu items                                        | `client/src/data/navigation.js`                            |
| Hero headline, buttons, stats, marquee text                      | `client/src/data/home.js` (`hero`, `stats`, `marqueeText`) |
| Home "about me" preview, panel preview, final CTA                | `client/src/data/home.js`                                  |
| Hero background photo                                            | replace `client/public/images/hero.webp`                   |
| The six services / four steps / panel features                   | `client/src/data/services.js`                              |
| Plan prices, features, quarterly discount, comparison table, FAQ | `client/src/data/plans.js`                                 |
| Testimonials                                                     | `client/src/data/testimonials.js`                          |
| Results (before/after cards) and filters                         | `client/src/data/results.js`                               |
| About page (story, credentials, timeline, philosophy)            | `client/src/data/about.js`                                 |
| Contact page cards, working hours, goal options                  | `client/src/data/contact.js`                               |
| Goals offered at athlete sign-up                                 | `client/src/data/athleteGoals.js`                          |
| Program templates in the coach program builder                   | `client/src/data/programTemplates.js`                      |
| Footer                                                           | `client/src/components/layout/SiteFooter.jsx`              |

### Look & layout

| To change…                              | Edit                                                                                                                       |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Brand colors, font, shadows, animations | `client/tailwind.config.js`                                                                                                |
| Global CSS / fonts                      | `client/src/styles/index.css`                                                                                              |
| Button styles                           | `client/src/components/ui/Button.jsx`                                                                                      |
| Section headings (lime kicker + title)  | `client/src/components/ui/SectionTitle.jsx`                                                                                |
| A home section's layout                 | the matching file in `client/src/features/home/`                                                                           |
| Order of sections on the home page      | `client/src/pages/home/HomePage.jsx`                                                                                       |
| Marquee speed                           | `animation.marquee` in `client/tailwind.config.js`                                                                         |
| Panel sidebar / mobile bottom bar       | `client/src/components/layout/PanelSidebar.jsx`, `PanelBottomNav.jsx`                                                      |
| Add a new page                          | create `client/src/pages/<name>/<Name>Page.jsx`, add it in `client/src/app/router.jsx` and `client/src/data/navigation.js` |
| PWA name / icons / colors               | `client/vite.config.js` (`VitePWA.manifest`) + `client/public/icons/`                                                      |

### Panel features

| To change…                                        | Edit                                                                         |
| ------------------------------------------------- | ---------------------------------------------------------------------------- |
| Built-in exercises (name, muscle, cue, dumbbells) | `server/src/data/builtInMoves.js`                                            |
| 3D key poses of built-in exercises                | `client/src/features/three/movePoses.js`                                     |
| Animation timing / default tempo                  | `client/src/features/three/poseMath.js` (`DEFAULT_VARIANT`, `tempoProgress`) |
| Simple mannequin look (colors, proportions)       | `client/src/features/three/buildMannequin.js`                                |
| Realistic model (body shapes, muscle coloring)    | `client/src/features/three/HumanoidRig.js`                                   |
| Which muscles light up per exercise               | `client/src/features/three/muscles.js`                                       |
| Lights / floor of the 3D stage                    | `client/src/features/three/StageEnvironment.jsx`                             |
| Guided workout & rest timer                       | `client/src/features/workout/WorkoutPlayer.jsx`, `useCountdown.js`           |
| Workout reminder                                  | `client/src/features/workout/ReminderCard.jsx`, `reminder.js`                |
| Form-check rules (angles, tolerances, tips)       | `client/src/features/formCheck/formRules.js`                                 |
| Rep counting & scoring                            | `client/src/features/formCheck/RepCounter.js`                                |
| Chat polling interval                             | `CHAT_REFRESH_MS` in `client/src/hooks/api/queryKeys.js`                     |
| Demo data (athletes, programs, chats…)            | `server/src/data/seedData.js` then `npm run reset-data -w server`            |
| Athlete login & sign-up page                      | `client/src/pages/login/AthleteLoginPage.jsx`                                |
| Coach login page                                  | `client/src/pages/coach-login/CoachLoginPage.jsx`                            |
| Shared login UI / logic                           | `client/src/components/auth/`, `client/src/hooks/auth/useOtpLogin.js`        |
| Login / OTP rules                                 | `server/src/services/auth.service.js`                                        |
| Who may access what                               | `server/src/routes/*.routes.js` + `server/src/middlewares/`                  |

---

## Environment variables

### `server/.env` (copy from `server/.env.example`)

| Variable         | Default                 | Meaning                                                |
| ---------------- | ----------------------- | ------------------------------------------------------ |
| `PORT`           | `4000`                  | API port                                               |
| `CLIENT_ORIGIN`  | `http://localhost:5173` | Allowed CORS origin(s), comma separated                |
| `JWT_SECRET`     | dev value               | **Set a long random string in production**             |
| `JWT_EXPIRES_IN` | `7d`                    | Login lifetime                                         |
| `DATA_FILE`      | `data/db.json`          | Where the JSON store is written                        |
| `DEMO_OTP`       | `true`                  | Show the "any 5-digit code" hint (no SMS provider yet) |

### `client/.env` (copy from `client/.env.example`)

| Variable                   | Meaning                                                                                                  |
| -------------------------- | -------------------------------------------------------------------------------------------------------- |
| `VITE_API_URL`             | API base URL. Empty in dev (Vite proxies `/api`). In production e.g. `https://your-api.onrender.com/api` |
| `VITE_MEDIAPIPE_WASM_URL`  | MediaPipe WASM files (default: jsDelivr CDN)                                                             |
| `VITE_MEDIAPIPE_MODEL_URL` | Pose model file (default: Google storage, ~10 MB, downloaded once)                                       |

---

## API overview

All routes are under `/api`. Logged-in routes need `Authorization: Bearer <token>`.

| Method & path                                                          | Who                             | Purpose                                   |
| ---------------------------------------------------------------------- | ------------------------------- | ----------------------------------------- |
| `POST /auth/request-otp`                                               | public                          | Ask for a login code                      |
| `POST /auth/verify-otp`                                                | public                          | Log in (and sign up new athletes)         |
| `GET /auth/me`                                                         | logged in                       | Current session                           |
| `GET /content/plans · services · testimonials · results · faq`         | public                          | Marketing content                         |
| `POST /contact`                                                        | public                          | Consultation request (name, phone, plan…) |
| `GET /contact` · `PATCH /contact/:id/read`                             | coach                           | Contact-form inbox                        |
| `GET /athletes` · `GET /athletes/:id`                                  | coach / self                    | Athletes                                  |
| `POST /athletes/:id/weights`                                           | coach / self                    | Log weight                                |
| `GET /programs/:athleteId` · `PUT …`                                   | read: coach/self · write: coach | Workout program                           |
| `GET /panel/today`                                                     | athlete                         | Workout of the day (or next one)          |
| `GET /panel/coach`                                                     | logged in                       | Coach profile                             |
| `GET /moves` · `POST /moves` · `DELETE /moves/:id`                     | read: all · write: coach        | Exercise library                          |
| `GET /variants/:athleteId` · `PUT /variants/:athleteId/:moveId`        | read: coach/self · write: coach | Per-athlete 3D tuning                     |
| `GET /chat/:athleteId` · `POST …` · `POST …/read` · `GET /chat/unread` | coach / self                    | Chat                                      |
| `GET /form-checks/:athleteId` · `POST …`                               | coach / self                    | Camera form-check reports                 |

The store is a JSON file — good for a demo or a small coach. To move to a real database, replace
`server/src/data/store.js` (services only call `getDb()` / `updateDb()`).

---

## Deploy

### Option A — everything on Vercel (one project, recommended)

The repo root is ready for Vercel: `vercel.json` builds the client and serves the Express API as a serverless function from `api/index.mjs` on the same domain (so `VITE_API_URL` stays empty).

1. Import the repo in Vercel and keep **Root Directory = `./`** (the repo root).
2. Add the env var `JWT_SECRET` (any long random string). Optionally `DEMO_OTP=true`.
3. Deploy. Site and API share one URL: `https://<project>.vercel.app` and `https://<project>.vercel.app/api/health`.

> On Vercel the JSON store is written to `/tmp`, so data (new athletes, chats, programs) resets whenever Vercel starts a fresh instance. Fine for a demo; for real use, swap `server/src/data/store.js` for a database (e.g. Vercel Postgres, Supabase, MongoDB Atlas) or use Option B.

### Option B — client on Vercel, server on a Node host

#### Client → Vercel

1. Import the repo in Vercel and set **Root Directory = `client`** (framework preset: Vite).
2. Build command `npm run build`, output directory `dist` (defaults).
3. Add env var `VITE_API_URL=https://<your-api-host>/api`.
4. `client/vercel.json` already rewrites all routes to `index.html` so deep links like `/coach/studio` work.

#### Server → any Node host (Render, Railway, Fly.io, a VPS…)

1. Root directory `server`, build command `npm install`, start command `npm start`.
2. Set `JWT_SECRET`, `CLIENT_ORIGIN=https://<your-vercel-domain>` and optionally `PORT`.
3. Use a persistent disk (or volume) for `server/data/` so `db.json` survives restarts.

The camera (form check, video-to-3D) and notifications require **HTTPS** in production (localhost is fine in dev).

---

## Notes

- The realistic 3D humanoid is the MIT-licensed "Xbot" model from the three.js examples
  (`client/public/models/Xbot.glb`, ~3 MB, loaded only on 3D views). If it fails to load, the simple mannequin is shown.
- Camera form check and video-to-3D run **entirely in the browser**; videos are never uploaded — only the summary
  (reps, score, tips) is saved.
- Chat refreshes every 4 seconds (polling) — simple and works on any host.
- Workout reminders are local notifications while the app/browser is open; reliable push with a locked phone needs a push server.
