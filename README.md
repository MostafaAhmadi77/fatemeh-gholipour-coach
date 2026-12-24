# Fatemeh Gholipour — coaching website & dashboards

Persian (RTL) website and training platform for **فاطمه قلی‌پور · مربی بدنسازی و فیتنس بانوان**
(Fatemeh Gholipour, women's fitness coach).

- **Public website** (one dark teal + sage-green theme, shared with the dashboards) — home, coach introduction,
  client testimonials, courses (category menu + detail pages), program types (category menu + detail
  pages + pricing), analysis & assessments, and **online booking** of assessment appointments.
- **Athlete dashboard** — personalized per athlete: the menu and home page only show the modules of
  their program type (workout + 3D moves, nutrition plan, camera form check, progress, bookings, chat).
- **Coach dashboard** — overview, athletes (program type, dashboard modules, password reset), chat,
  bookings & open time slots, workout program builder, nutrition plan builder, 3D studio (tune a move
  and send it to one athlete, «استودیو ژست» pose studio to build moves, move from video), exercise library, and an editor for the
  courses / program types shown on the public site.
- **Phone number + password login** (bcrypt-hashed). No SMS provider needed.
- **Installable PWA**.

| Layer    | Stack                                                                                                                               |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Frontend | React 18, Vite, Tailwind CSS, React Router, React Query, three.js + @react-three/fiber + drei, recharts, MediaPipe, vite-plugin-pwa |
| Backend  | Node.js + Express, JWT + bcryptjs, JSON-file store (no database to install)                                                         |
| Fonts    | Vazirmatn (Persian, bundled) · Cormorant Garamond (Latin accents, `@fontsource`, self-hosted)                                       |

---

## Quick start

Requirements: **Node.js 18.18+** (20 LTS recommended).

```bash
npm install          # installs root, client and server (npm workspaces)
npm run dev          # API on http://localhost:4000 + website on http://localhost:5173
```

### Demo accounts

| Role  | Login page     | Dashboard  | Phone         | Password      | Program type (what the dashboard shows)    |
| ----- | -------------- | ---------- | ------------- | ------------- | ------------------------------------------ |
| Coach | `/login?role=coach` | `/coach`   | `09120000000` | `coach1234`   | —                                          |
| مریم  | `/login`       | `/athlete` | `09121234567` | `athlete1234` | weight loss — every module                 |
| نگار  | `/login`       | `/athlete` | `09359876543` | `athlete1234` | home workout — workout, 3D, progress, chat |
| الهام | `/login`       | `/athlete` | `09191112233` | `athlete1234` | muscle gain — every module                 |
| سمیرا | `/login`       | `/athlete` | `09124445566` | `athlete1234` | postpartum — no camera form check          |

New athletes sign up at `/signup` (name, phone, password, program type) and are linked to the coach.
Forgot password → the coach sets a new one on the athlete's page in her dashboard.

### Scripts (run from the repo root)

| Command                        | What it does                                   |
| ------------------------------ | ---------------------------------------------- |
| `npm run dev`                  | Server + client together (auto-reload)         |
| `npm run dev:client`           | Only the Vite dev server                       |
| `npm run dev:server`           | Only the API (`node --watch`)                  |
| `npm run build`                | Production build of the client → `client/dist` |
| `npm start`                    | Start the API                                  |
| `npm run lint`                 | ESLint on the client                           |
| `npm run format`               | Prettier on the whole repo                     |
| `npm run reset-data -w server` | Restore the demo data in `server/data/db.json` |

> After changing seed data or the catalog defaults, run `npm run reset-data -w server`
> (the server keeps using its existing `db.json` otherwise).

---

## Routes

### Public site (`client/src/pages/…`)

| Route                       | Page                               | File                                   |
| --------------------------- | ---------------------------------- | -------------------------------------- |
| `/`                         | Home (ties every section together) | `home/HomePage.jsx`                    |
| `/about`                    | معرفی مربی — coach introduction    | `about/AboutPage.jsx`                  |
| `/testimonials`             | رضایت مشتری‌ها — testimonials      | `testimonials/TestimonialsPage.jsx`    |
| `/courses` (`?cat=`)        | دوره‌ها — category menu + cards    | `courses/CoursesPage.jsx`              |
| `/courses/:courseId`        | Course detail                      | `course-detail/CourseDetailPage.jsx`   |
| `/programs` (`?cat=`)       | نوع برنامه‌ها — category menu      | `programs/ProgramsPage.jsx`            |
| `/programs/:programId`      | Program type detail + pricing      | `program-detail/ProgramDetailPage.jsx` |
| `/assessments`              | آنالیز و معاینات                   | `assessments/AssessmentsPage.jsx`      |
| `/booking` (`?assessment=`) | نوبت‌دهی و رزرو وقت معاینات        | `booking/BookingPage.jsx`              |
| `/login` · `/signup`        | Athlete login / sign-up            | `login/`, `signup/`                    |
| `/login` (`?role=coach`)    | Login, athlete/coach switch        | `login/LoginPage.jsx`                  |

### Athlete dashboard (`/athlete/*`, `client/src/pages/athlete/…`)

`/athlete` today · `/program` workout · `/nutrition` · `/viewer` 3D moves · `/form-check` ·
`/progress` · `/bookings` · `/chat`. Every page except today and chat is wrapped in `ModuleGate`,
so it only opens when the athlete's `modules` include it.

### Coach dashboard (`/coach/*`, `client/src/pages/coach/…`)

`/coach` overview · `/athletes` · `/athletes/:id` · `/chat/:athleteId?` · `/bookings` ·
`/program/:athleteId?` · `/nutrition/:athleteId?` · `/studio` · `/library` · `/schedule` (open slots) ·
`/content` (courses & program types).

---

## Folder structure

```
fatemeh-gholipour-coach/
├── package.json            # npm workspaces + root scripts
├── vercel.json + api/index.mjs   # one-project Vercel deploy (client + API as a serverless function)
├── client/                 # React app (Vite)
│   ├── tailwind.config.js  # maps the palette to Tailwind classes; fonts, shadows, animations
│   ├── public/brand/       # logo SVGs + favicon · public/icons/ PWA icons · public/models/ 3D model
│   └── src/
│       ├── app/            # providers + router.jsx (all routes)
│       ├── pages/          # one folder per route (see tables above)
│       ├── components/
│       │   ├── brand/      # BrandMark (FG mark), BrandLogo (lockup)
│       │   ├── site/       # public-site blocks: PageIntro, SectionHeading, CategoryMenu, ArtPanel, LinkButton…
│       │   ├── ui/         # dashboard blocks: Button, Card, Badge, Tabs, Modal, FormFields…
│       │   ├── auth/       # AuthCard, PhoneField, PasswordField, DemoHint
│       │   └── layout/     # SiteHeader/Footer/Layout, PanelLayout/Sidebar/BottomNav, ProtectedRoute
│       ├── features/
│       │   ├── home/ catalog/ testimonials/ booking/   # public-site sections
│       │   ├── athlete/    # useMyModules (personalization), ModuleGate, today cards
│       │   ├── coach/      # athlete settings, editors (program, nutrition, catalog), slots, studio/
│       │   ├── three/ workout/ formCheck/ chat/ progress/ nutrition/
│       ├── data/           # ALL site texts & content (edit text here)
│       │   └── catalog/    # courses, program types, assessments (also seeds the server)
│       ├── config/site.js  # name, phone, Instagram, address, demo logins, API URL
│       ├── services/api/   # fetch functions per resource
│       ├── hooks/          # api/ React Query hooks · auth/usePasswordLogin
│       └── utils/          # Persian digits, Jalali dates, slots, schedule…
└── server/src/
    ├── routes/ → middlewares/ → controllers/ → services/ → data/store.js
    ├── data/               # seedData.js + seedPlans.js (demo data), catalogDefaults.js, builtInMoves.js
    └── utils/              # password (bcrypt), tehranTime (slots), digits, HttpError…
```

---

## Where do I change…? (to change X, edit file Y)

### Website content

| To change…                                                   | Edit                                                           |
| ------------------------------------------------------------ | -------------------------------------------------------------- |
| Coach name, phone, Instagram, address, hours, demo logins    | `client/src/config/site.js`                                    |
| Header / footer menu, coach dashboard menu                   | `client/src/data/navigation.js`                                |
| Home hero, the six "paths", "how it works" steps             | `client/src/data/home.js`                                      |
| Coach intro: story, stats, credentials, philosophy, gallery  | `client/src/data/coach.js`                                     |
| Testimonials, rating summary, before/after cards, categories | `client/src/data/testimonials.js`                              |
| Default courses + course categories                          | `client/src/data/catalog/courses.js` *                         |
| Default program types + categories + their dashboard modules | `client/src/data/catalog/programTypes.js` *                    |
| Assessment types (title, price, duration, what's included)   | `client/src/data/catalog/assessments.js` *                     |
| Athlete dashboard modules (labels, icons, routes)            | `client/src/data/athleteModules.js`                            |
| Workout / nutrition templates in the coach editors           | `client/src/data/programTemplates.js`, `nutritionTemplates.js` |
| Order of sections on the home page                           | `client/src/pages/home/HomePage.jsx`                           |
| Footer                                                       | `client/src/components/layout/SiteFooter.jsx`                  |

\* These are the **defaults**: the server copies them into its database on first start. After that the
coach edits courses and program types live from **Dashboard → دوره‌ها و برنامه‌ها**. To apply changed
defaults, run `npm run reset-data -w server` (this also resets demo athletes, chats and bookings).

### Theming (colors)

The whole app (public site, login pages, both dashboards) uses **one dark teal theme**.
**To change colors, edit `client/src/theme/palette.js`** — it is the single source of truth:

| Token (Tailwind class)                        | Hex                                 | Used for                                                                  |
| --------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------- |
| `ink` / `ink-deep`                            | `#0A2328` / `#07222A`               | page background / darkest bands, footer                                   |
| `surface` / `surface-card` / `surface-raised` | `#0F2A30` / `#162E34` / `#1C3840`   | sidebars / cards / inputs, chips, hover                                   |
| `line` / `line-strong`                        | `rgba(233,244,247,.08)` / `#2A474E` | subtle borders / solid dividers                                           |
| `white` (remapped) · `soft` · `mute`          | `#E9F4F7` · `#C3D5D9` · `#9DB3B8`   | text · secondary text · muted text                                        |
| `sage` / `sage-dark` / `sage-soft`            | `#8CBB95` / `#79AA83` / `#B9D8BF`   | primary accent: pill buttons (dark `text-ink`), highlighted cards, badges |
| `emerald` / `emerald-deep`                    | `#2B8460` / `#0F544F`               | CTA banner, icon chips, check marks / decorative glows                    |
| `danger` · `warn` · `hot`                     | `#E8877A` · `#E9C46A` · `#E0796B`   | errors · warnings · highlighted muscles in 3D                             |

- `client/tailwind.config.js` imports the palette and turns it into classes (`bg-ink`, `bg-surface-card`,
  `text-mute`, `bg-sage text-ink`, `bg-emerald`, `border-line` …). Use these classes, never raw hex.
- JS that can't use classes imports `palette` / `hex()` from the same file: the 3D stage
  (`features/three/StageEnvironment.jsx`, `Bench.jsx`, `HumanoidRig.js`, `buildMannequin.js`),
  the weight chart, the rest-timer ring and the PWA manifest (`client/vite.config.js`).
- Two copies are hard-coded and must be updated by hand if the palette changes: the
  `<meta name="theme-color">` in `client/index.html` and the icon files (`client/public/brand/favicon.svg`,
  `client/public/icons/*.png`).
- Buttons are pills (`rounded-full`): primary = `bg-sage text-ink`, secondary = white outline
  (`LinkButton variant="outline" | "light"`), on the green banner = `variant="ink"`.

### Photos

All site photos are **demo images (AI-generated sample photography)** — the coach, gym scenes,
courses, program types, assessments, gallery and the before/after pairs. They are `webp`
files (≤1400px wide, ~20–160 KB) in **`client/public/images/`**:

| Where it shows                                          | Image set in                                                                   |
| ------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Home hero, home "about" teaser, about page portrait     | `client/src/data/images.js` → `coachPhotos`                                    |
| Booking call-to-action banner background                | `client/src/data/images.js` → `bannerPhoto`                                    |
| Course / program type / assessment cards + detail pages | `image: { src, alt }` on each item in `client/src/data/catalog/*.js`           |
| About page gallery                                      | `client/src/data/coach.js` → `coachGallery[].image`                            |
| Before/after pairs (testimonials page)                  | `client/src/data/testimonials.js` → `transformations[].photos.before / .after` |

- To use a real photo, overwrite the file with the same name (keep roughly the same aspect ratio)
  or point `src` at a new file. Write the Persian `alt` text for every photo.
- Catalog items edited in the coach dashboard are stored on the server; if one has no `image`,
  the card falls back to the default photo with the same `id` (`catalogImage()` in `data/images.js`).
- **Before/after photos are fictional demo people, not clients.** Before going live, replace them with
  real photos the client has consented to publish (same data shape), or delete `photos` to show
  the plain gradient cards. Testimonial texts/names are demo content too.
- Images are not pre-cached by the PWA at install; they are cached on first view (`site-photos`).
- `<Photo image={{ src, alt }} label="…" />` (`components/site/Photo.jsx`) draws a rounded,
  `object-cover`, lazy-loaded photo; without an image it falls back to the decorative `ArtPanel`.

### Look & layout

| To change…                                                         | Edit                                                                                                                       |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Colors → `client/src/theme/palette.js`; fonts, shadows, animations | `client/tailwind.config.js`                                                                                                |
| Global CSS, font loading, `.eyebrow` style                         | `client/src/styles/index.css`                                                                                              |
| Logo (mark + lockup)                                               | `client/src/components/brand/` + `client/public/brand/`                                                                    |
| Favicon / PWA icons / app name                                     | `client/public/brand/favicon.svg`, `client/public/icons/`, `client/vite.config.js`                                         |
| Public page top band                                               | `client/src/components/site/PageIntro.jsx`                                                                                 |
| Category menu (courses, programs, testimonials)                    | `client/src/components/site/CategoryMenu.jsx`                                                                              |
| Dashboard sidebar / phone bottom bar                               | `client/src/components/layout/PanelSidebar.jsx`, `PanelBottomNav.jsx`                                                      |
| Dashboard buttons, cards, badges                                   | `client/src/components/ui/`                                                                                                |
| Add a public page                                                  | create `client/src/pages/<name>/<Name>Page.jsx`, add it to `client/src/app/router.jsx` and `client/src/data/navigation.js` |

### Features & rules

| To change…                                       | Edit                                                                                       |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| Booking form / steps                             | `client/src/pages/booking/BookingPage.jsx`, `client/src/features/booking/`                 |
| Booking rules (statuses, double-booking, cancel) | `server/src/services/bookings.service.js`                                                  |
| Open slots (default seed times, Friday off)      | `seedSlots()` in `server/src/data/seedData.js`; coach adds more at `/coach/schedule`       |
| Preset times in the coach slot picker            | `PRESET_TIMES` in `client/src/features/coach/SlotAdder.jsx`                                |
| Which modules an athlete sees                    | coach: athlete page → «نوع برنامه و بخش‌های پنل»; defaults: `modules` in `programTypes.js` |
| Login / sign-up rules, password length           | `server/src/services/auth.service.js`, `server/src/utils/password.js`                      |
| Demo data (athletes, programs, nutrition, chats) | `server/src/data/seedData.js`, `seedPlans.js`, then `npm run reset-data -w server`         |
| Built-in exercises                               | `server/src/data/builtInMoves.js` (+ 3D keyframes in `client/src/features/three/rig/builtInClips.js` / `poseLibrary.js`) |
| 3D stage, model look, muscle colors, Pose Studio | `client/src/features/three/` — see its README, section **"3D moves: to change X, edit Y"** |
| Form-check rules                                 | `client/src/features/formCheck/formRules.js`                                               |
| Chat polling interval                            | `CHAT_REFRESH_MS` in `client/src/hooks/api/queryKeys.js`                                   |
| Who may access what                              | `server/src/routes/*.routes.js` + `server/src/middlewares/`                                |

---

## API overview

All routes are under `/api`. Logged-in routes need `Authorization: Bearer <token>`.

| Method & path                                                                                 | Who                                 | Purpose                                     |
| --------------------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------- |
| `POST /auth/login` `{ phone, password, role }`                                                | public                              | Log in (`role` = `coach` \| `athlete`)      |
| `POST /auth/signup` `{ name, phone, password, programTypeId }`                                | public                              | New athlete account                         |
| `GET /auth/me`                                                                                | logged in                           | Current session                             |
| `GET /catalog`                                                                                | public                              | Courses, program types, assessments         |
| `PUT /catalog/:kind/:id` · `DELETE …` (`kind` = courses \| programTypes, `id` = `new` to add) | coach                               | Edit public catalog                         |
| `GET /bookings/slots`                                                                         | public                              | Open future slots                           |
| `POST /bookings` `{ slotId, assessmentId, name, phone, note }`                                | public (links athlete if logged in) | Book an assessment                          |
| `GET /bookings` · `GET /bookings/mine`                                                        | coach · athlete                     | Booking lists                               |
| `PATCH /bookings/:id` `{ status }`                                                            | coach (any) · athlete (cancel own)  | pending → confirmed → done / cancelled      |
| `GET /slots` · `POST /slots` `{ date, times[] }` · `DELETE /slots/:id`                        | coach                               | Manage open times                           |
| `GET /athletes` · `GET /athletes/:id`                                                         | coach / self                        | Athletes (password hashes never returned)   |
| `PATCH /athletes/:id` `{ programTypeId, modules }`                                            | coach                               | Personalize the athlete dashboard           |
| `PUT /athletes/:id/password` `{ password }`                                                   | coach                               | Reset an athlete's password                 |
| `POST /athletes/:id/weights`                                                                  | coach / self                        | Log weight                                  |
| `GET /programs/:athleteId` · `PUT …`                                                          | read: coach/self · write: coach     | Workout program (sending posts a chat note) |
| `GET /nutrition/:athleteId` · `PUT …`                                                         | read: coach/self · write: coach     | Nutrition plan (sending posts a chat note)  |
| `GET /panel/today` · `GET /panel/coach`                                                       | athlete · logged in                 | Workout of the day · coach profile          |
| `GET /moves` · `POST /moves` · `DELETE /moves/:id`                                            | read: all · write: coach            | Exercise library                            |
| `GET /variants/:athleteId` · `PUT /variants/:athleteId/:moveId`                               | read: coach/self · write: coach     | Per-athlete 3D move (saving = sending it)   |
| `GET /chat/:athleteId` · `POST …` · `POST …/read` · `GET /chat/unread`                        | coach / self                        | Chat                                        |
| `GET /form-checks/:athleteId` · `POST …`                                                      | coach / self                        | Camera form-check reports                   |

Booking slot dates/times are stored as **Tehran wall-clock** strings (`"2026-12-28"`, `"17:30"`).

The store is a JSON file — fine for a demo or a small coach. To move to a real database, replace
`server/src/data/store.js` (services only call `getDb()` / `updateDb()`).

---

## Environment variables

`server/.env` (copy from `server/.env.example`): `PORT` (4000), `CLIENT_ORIGIN`
(`http://localhost:5173`), `JWT_SECRET` (**set a long random string in production**),
`JWT_EXPIRES_IN` (7d), `DATA_FILE` (`data/db.json`).

`client/.env` (copy from `client/.env.example`): `VITE_API_URL` (empty = same origin),
`VITE_MEDIAPIPE_WASM_URL`, `VITE_MEDIAPIPE_MODEL_URL`.

---

## Deploy

### Vercel (one project, recommended)

The repo root is ready: `vercel.json` builds `client/dist` and serves the Express API from
`api/index.mjs` on the same domain.

1. Import the repo in Vercel, keep **Root Directory = `./`**.
2. Add the env var `JWT_SECRET` (any long random string).
3. Deploy → `https://<project>.vercel.app` and `https://<project>.vercel.app/api/health`.

> On Vercel the JSON store lives in `/tmp/fg-coach-db.json`, so data (sign-ups, bookings, chats,
> catalog edits) resets whenever Vercel starts a fresh instance. Fine for a demo; for real use swap
> `server/src/data/store.js` for a database or run the API on a server with a persistent disk.

### API on your own server (VPS)

Deploy the **whole repo** (the server reads the catalog defaults from `client/src/data/catalog`):
`npm install && npm run build`, then `npm start` with `JWT_SECRET` and `CLIENT_ORIGIN` set. Serve
`client/dist` with any static server/Nginx and proxy `/api` to the Node process. Keep
`server/data/` on persistent storage.

Camera features (form check, video-to-3D) and notifications need **HTTPS** in production.

---

## Notes

- The 3D humanoid is the MIT-licensed "Xbot" model from the three.js examples (`client/public/models/Xbot.glb`).
- Camera form check and video-to-3D run entirely in the browser; only the summary is saved.
- Chat refreshes every 4 seconds (polling).
- All imagery is placeholder art (gradients + the FG mark); no stock photos are hot-linked.
