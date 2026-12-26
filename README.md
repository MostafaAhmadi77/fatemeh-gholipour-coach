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
  and send it to one athlete, «استودیو ژست» pose studio to build moves, move from video), exercise library, an editor for the
  courses / program types shown on the public site, and an **AI coach assistant** («دستیار هوش مصنوعی»: photo-based
  posture analysis + professional program from the coach's draft, coach approves → sent to the athlete; learns from feedback).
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

| Role  | Login page          | Dashboard  | Phone         | Password      | Program type (what the dashboard shows)    |
| ----- | ------------------- | ---------- | ------------- | ------------- | ------------------------------------------ |
| Coach | `/login?role=coach` | `/coach`   | `09120000000` | `coach1234`   | —                                          |
| مریم  | `/login`            | `/athlete` | `09121234567` | `athlete1234` | weight loss — every module                 |
| نگار  | `/login`            | `/athlete` | `09359876543` | `athlete1234` | home workout — workout, 3D, progress, chat |
| الهام | `/login`            | `/athlete` | `09191112233` | `athlete1234` | muscle gain — every module                 |
| سمیرا | `/login`            | `/athlete` | `09124445566` | `athlete1234` | postpartum — no camera form check          |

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
`/progress` · `/bookings` · `/chat` · `/medical` medical tests (upload blood tests for the coach).
Every page except today, chat and medical is wrapped in `ModuleGate`,
so it only opens when the athlete's `modules` include it.

### Coach dashboard (`/coach/*`, `client/src/pages/coach/…`)

`/coach` overview · `/athletes` · `/athletes/:id` · `/chat/:athleteId?` · `/bookings` ·
`/program/:athleteId?` · `/nutrition/:athleteId?` · `/studio` · `/library` · `/schedule` (open slots) ·
`/content` (courses & program types) · `/assistant` AI coach assistant (`?athlete=&request=`) ·
`/assistant/learned` what the assistant learned.
Printable pages (no dashboard frame, «دانلود PDF» + «چاپ»): `/coach/assistant/:id/print` (one assistant
request) and `/coach/athletes/:id/print` (the athlete's current program + nutrition plan).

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
│       │   ├── assistant/  # AI coach assistant UI (photos, draft, result editor, review, history)
│       │   ├── coach/      # athlete settings, editors (program, nutrition, catalog), slots, studio/
│       │   ├── health/     # BMI gauge + coach height/weight card
│       │   ├── medical/    # medical test upload + list (athlete & coach)
│       │   ├── programPdf/ # printable A4 program + «دانلود PDF» (html-to-image + jsPDF)
│       │   ├── three/ workout/ formCheck/ chat/ progress/ nutrition/
│       ├── data/           # ALL site texts & content (edit text here)
│       │   └── catalog/    # courses, program types, assessments (also seeds the server)
│       ├── config/site.js  # name, phone, Instagram, address, demo logins, API URL
│       ├── services/api/   # fetch functions per resource
│       ├── hooks/          # api/ React Query hooks · auth/usePasswordLogin
│       └── utils/          # Persian digits, Jalali dates, slots, schedule…
└── server/src/
    ├── routes/ → middlewares/ → controllers/ → services/ → data/store.js
    ├── services/ai/        # AI assistant: client.js, prompts.js, comparePrompt.js, compare.js, comparison.js, athleteProfile.js, demo.js, demoRules.js, demoNutrition.js, memory.js, resultShape.js, programText.js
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

| To change…                                       | Edit                                                                                                                     |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| Booking form / steps                             | `client/src/pages/booking/BookingPage.jsx`, `client/src/features/booking/`                                               |
| Booking rules (statuses, double-booking, cancel) | `server/src/services/bookings.service.js`                                                                                |
| Open slots (default seed times, Friday off)      | `seedSlots()` in `server/src/data/seedData.js`; coach adds more at `/coach/schedule`                                     |
| Preset times in the coach slot picker            | `PRESET_TIMES` in `client/src/features/coach/SlotAdder.jsx`                                                              |
| Which modules an athlete sees                    | coach: athlete page → «نوع برنامه و بخش‌های پنل»; defaults: `modules` in `programTypes.js`                               |
| Login / sign-up rules, password length           | `server/src/services/auth.service.js`, `server/src/utils/password.js`                                                    |
| Demo data (athletes, programs, nutrition, chats) | `server/src/data/seedData.js`, `seedPlans.js`, then `npm run reset-data -w server`                                       |
| Built-in exercises                               | `server/src/data/builtInMoves.js` (+ 3D keyframes in `client/src/features/three/rig/builtInClips.js` / `poseLibrary.js`) |
| 3D stage, model look, muscle colors, Pose Studio | `client/src/features/three/` — see its README, section **"3D moves: to change X, edit Y"**                               |
| Form-check rules                                 | `client/src/features/formCheck/formRules.js`                                                                             |
| Chat polling interval                            | `CHAT_REFRESH_MS` in `client/src/hooks/api/queryKeys.js`                                                                 |
| Who may access what                              | `server/src/routes/*.routes.js` + `server/src/middlewares/`                                                              |

---

## API overview

All routes are under `/api`. Logged-in routes need `Authorization: Bearer <token>`.

| Method & path                                                                                                                                  | Who                                 | Purpose                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `POST /auth/login` `{ phone, password, role }`                                                                                                 | public                              | Log in (`role` = `coach` \| `athlete`)                                                                                   |
| `POST /auth/signup` `{ name, phone, password, programTypeId }`                                                                                 | public                              | New athlete account                                                                                                      |
| `GET /auth/me`                                                                                                                                 | logged in                           | Current session                                                                                                          |
| `GET /catalog`                                                                                                                                 | public                              | Courses, program types, assessments                                                                                      |
| `PUT /catalog/:kind/:id` · `DELETE …` (`kind` = courses \| programTypes, `id` = `new` to add)                                                  | coach                               | Edit public catalog                                                                                                      |
| `GET /bookings/slots`                                                                                                                          | public                              | Open future slots                                                                                                        |
| `POST /bookings` `{ slotId, assessmentId, name, phone, note }`                                                                                 | public (links athlete if logged in) | Book an assessment                                                                                                       |
| `GET /bookings` · `GET /bookings/mine`                                                                                                         | coach · athlete                     | Booking lists                                                                                                            |
| `PATCH /bookings/:id` `{ status }`                                                                                                             | coach (any) · athlete (cancel own)  | pending → confirmed → done / cancelled                                                                                   |
| `GET /slots` · `POST /slots` `{ date, times[] }` · `DELETE /slots/:id`                                                                         | coach                               | Manage open times                                                                                                        |
| `GET /athletes` · `GET /athletes/:id`                                                                                                          | coach / self                        | Athletes (password hashes never returned)                                                                                |
| `PATCH /athletes/:id` `{ programTypeId, modules, heightCm, weightKg }`                                                                         | coach                               | Personalize dashboard · height/weight (weight is logged as today's)                                                      |
| `GET /athletes/:id/medical-tests` · `GET …/:testId`                                                                                            | coach / self                        | Medical tests list (no file data, `text` = PDF text) · one test with `dataUrl`                                           |
| `POST /athletes/:id/medical-tests` `{ title, date, fileName, dataUrl }`                                                                        | coach / self                        | Upload a blood test (JPEG/PNG/WebP or PDF, ≤3 MB); PDF text is extracted                                                 |
| `DELETE /athletes/:id/medical-tests/:testId`                                                                                                   | coach / self                        | Delete a test                                                                                                            |
| `PUT /athletes/:id/password` `{ password }`                                                                                                    | coach                               | Reset an athlete's password                                                                                              |
| `POST /athletes/:id/weights`                                                                                                                   | coach / self                        | Log weight                                                                                                               |
| `GET /programs/:athleteId` · `PUT …`                                                                                                           | read: coach/self · write: coach     | Workout program (sending posts a chat note)                                                                              |
| `GET /nutrition/:athleteId` · `PUT …`                                                                                                          | read: coach/self · write: coach     | Nutrition plan (sending posts a chat note)                                                                               |
| `GET /panel/today` · `GET /panel/coach`                                                                                                        | athlete · logged in                 | Workout of the day · coach profile                                                                                       |
| `GET /moves` · `POST /moves` · `DELETE /moves/:id`                                                                                             | read: all · write: coach            | Exercise library                                                                                                         |
| `GET /variants/:athleteId` · `PUT /variants/:athleteId/:moveId`                                                                                | read: coach/self · write: coach     | Per-athlete 3D move (saving = sending it)                                                                                |
| `GET /chat/:athleteId` · `POST …` · `POST …/read` · `GET /chat/unread`                                                                         | coach / self                        | Chat                                                                                                                     |
| `GET /form-checks/:athleteId` · `POST …`                                                                                                       | coach / self                        | Camera form-check reports                                                                                                |
| `GET /assistant/status`                                                                                                                        | coach                               | `{ mode: 'ai' \| 'demo', model, visionModel }`                                                                           |
| `GET /assistant/requests?athleteId=` · `GET /assistant/requests/:id`                                                                           | coach                               | History (no photos) · one request (full, + `body`: height, weight, BMI)                                                  |
| `POST /assistant/requests` `{ athleteId, draftText, level, notes, profile, photos: [{ angle, dataUrl }], heightCm, weightKg, medicalTestIds }` | coach                               | Create + generate (angle = front\|back\|left\|right\|extra, 0–6 photos, ≤6 tests); height/weight also update the profile |
| `POST /assistant/requests/:id/compare`                                                                                                         | coach                               | (Re)run the AI draft-vs-assistant comparison for the latest version                                                      |
| `POST /assistant/requests/:id/revise` `{ comment }`                                                                                            | coach                               | Regenerate with the coach's comment                                                                                      |
| `PUT /assistant/requests/:id/program` `{ program }`                                                                                            | coach                               | Save edits without sending (optional)                                                                                    |
| `POST /assistant/requests/:id/approve` `{ program, rating?, feedback? }`                                                                       | coach                               | Send as the athlete's program + learn                                                                                    |
| `POST /assistant/requests/:id/reject` `{ comment }` · `POST …/rate` `{ rating, feedback }`                                                     | coach                               | Reject / rate (1–5) + learn                                                                                              |
| `GET /assistant/current-program/:athleteId`                                                                                                    | coach                               | Athlete's current program as draft text                                                                                  |
| `GET /assistant/learned` · `PUT /assistant/learned` `{ text }`                                                                                 | coach                               | Style guide + stats · coach edits the guide                                                                              |

Booking slot dates/times are stored as **Tehran wall-clock** strings (`"2026-12-28"`, `"17:30"`).

The store is a JSON file — fine for a demo or a small coach. To move to a real database, replace
`server/src/data/store.js` (services only call `getDb()` / `updateDb()`).

---

## AI coach assistant («دستیار هوش مصنوعی», `/coach/assistant`)

**Flow.** Coach picks an athlete → uploads 0–6 photos in labelled slots (front / back / left side / right side

- up to 2 extra; the browser shrinks each to ≤1024px JPEG before upload) → height/weight + medical tests →
  **structured athlete info** (age, level, days/week, session length, place, goal, injuries & pain, posture; under
  «اطلاعات بیشتر»: experience, equipment, job/lifestyle, conditions/medications, sleep, stress, diet; + free notes —
  prefilled from and saved to `athlete.profile`) → writes or loads a draft program → **generate**.

The assistant is a **second pair of eyes**, not a copy-editor of the draft. Generation (one call) asks for one JSON
object, in this order: `needs` (needs assessment: every need/risk from all of the athlete's dimensions, with why
it matters, priority and what the program does about it) → `analysis` (photo-based body/posture estimate; empty
without photos) → `program` (the assistant's **own** optimal program, designed from the needs; the coach draft is
only a reference; safety rules: e.g. knee pain → no deep lunges/jumps/running, posture → correctives, plus
warm-up, progression, cool-down) → `nutrition` → `health`. The reply is parsed defensively (code fences, stray
text, Persian digits, missing fields) by `services/ai/resultShape.js`; exercise names are matched to the exercise
library (so 3D works); unknown exercises keep their name.

**Comparison (coach draft vs assistant program)** is a separate, cheap text-model call (`ai/comparePrompt.js`,
`ai/comparison.js`): it gets the needs, the draft text, the assistant program and a name-based auto-diff as a hint,
and returns `differences` (day, type = added / removed / replaced / sets-reps / order / rest-tempo / new-section,
coach version, assistant version, reason tied to a need, importance high/medium/low) + a `verdict` (summary,
strengths, gaps). `ai/compare.js` also builds the side-by-side days and the name-based diff, which (a) fills in
anything the AI skipped and (b) is the fallback (reason «—») when the call fails — so the list is never empty
while the programs differ. Because Vercel stops a function at 60 s, the comparison runs in the same request only
if generation took < 30 s; otherwise the result opens with the name-based diff and the page calls
`POST /assistant/requests/:id/compare` once by itself. Demo mode explains the diff with keyword rules
(`ai/demoRules.js`). If the provider says the credit is used up, the user sees «اعتبار سرویس هوش مصنوعی تمام شده؛
پنل AvalAI را شارژ کنید یا بدون عکس ارسال کنید» (`ai/client.js`).

The result shows: needs assessment → verdict on the draft → comparison (per day: coach vs assistant side by side on
desktop, stacked on mobile, colored badges by type, reasons under each) → analysis (only with photos) → health →
the editable program → nutrition. The PDF has a compact «نیازسنجی و مقایسه با پیش‌نویس مربی» section.
The coach reviews the result, **edits** the program inline, then:

- **«تأیید و ارسال برای شاگرد»** → saved through the regular program flow (`programs.service.sendProgram`), so
  it replaces the athlete's program, posts the usual chat note and shows on `/athlete/program` (warm-up,
  correctives, progression and cool-down appear as extra cards; tempo/notes on each exercise).
- **«درخواست بازنویسی»** + comment → a new version generated with the comment and the previous version.
- **«رد برنامه»** with a comment. A 1–5 star rating + free-text feedback can be given at any time.

**Learning over time = feedback memory, not fine-tuning.** Every request stores the coach draft, all AI
versions, the coach's final approved version, a list of the coach's edits (computed diff: added/removed
exercises, changed sets/reps/rest), approve/reject decisions, rating and feedback (`db.assistant.requests`).
After each approve / reject / rating the **coach style guide** (≤12 short bullets, `db.assistant.styleGuide`)
is re-summarized by the AI from the old guide + the new feedback (in demo mode the feedback lines are merged
locally). Every generation includes that guide and the 2–3 most relevant approved programs (same goal +
same level + keyword overlap + rating; no vector DB) as few-shot examples. The coach sees and edits the
guide and stats (approved count, average rating, revisions, rejections) at `/coach/assistant/learned`.

**Provider.** Any OpenAI-compatible `/chat/completions` endpoint with a **vision** model, set only by env
vars (below). OpenAI / Google / Anthropic are blocked from Iranian servers, so on the ParsPack VPS use an
Iranian OpenAI-compatible gateway such as **AvalAI** (`https://api.avalai.ir/v1`) or **GapGPT**
(`https://api.gapgpt.app/v1`) with e.g. `gpt-4o-mini`, `gpt-4o` or `gpt-4.1-mini`. The client asks for
`response_format: json_object` and automatically retries without it if a gateway rejects that option.
Keys stay on the server; the browser only talks to `/api/assistant/*` (coach-only: `requireAuth` +
`requireRole('coach')`).

**Demo mode.** With no `AI_API_KEY` nothing leaves the server: `services/ai/demo.js` returns a realistic,
deterministic Persian analysis + program built from the coach draft (parsed by `programText.js`) or, if the
draft is empty/unparseable, from a template for the athlete's goal. The UI shows the badge
«حالت نمایشی — کلید هوش مصنوعی تنظیم نشده».

**Health data.** Each athlete has `heightCm` (coach edits it on the athlete page, card «قد، وزن و BMI»,
or in the assistant form) and a weight history; BMI = kg / m² (1 decimal) with the Persian category
(کمبود وزن <18.5، نرمال 18.5–24.9، اضافه وزن 25–29.9، چاقی ≥30), computed in `server/src/utils/bmi.js` and
`client/src/utils/bmi.js`. Athletes upload **medical tests** at `/athlete/medical` (title, date, photo or PDF;
photos are shrunk in the browser to ≤1800px, PDFs ≤3 MB); the coach sees them on the athlete page
(«آزمایش‌های پزشکی», «مشاهده» opens the file). In step 3 of the assistant form («قد، وزن و آزمایش‌ها») the coach
picks which tests go to the AI: lab **photos** are sent as extra vision images, **PDF text** is extracted on upload
(`unpdf`) and put in the prompt (scanned PDFs without text are marked and not read). The prompt asks the model to
use height/weight/BMI, list lab values only as written on the sheet (`health.labFindings`), adjust nutrition
and intensity carefully (iron/ferritin, vitamin D, B12, thyroid…), never diagnose or prescribe, and add a
«مشورت با پزشک» note (`health.doctorNote`) when a value looks abnormal. The result now also has a
`nutrition` block (daily calories, protein/carbs/fat in g, meals, water, tips).

**Model routing.** A request with **body photos or medical test files** (lab images, or PDFs with extracted
text) is sent to the vision model `AI_VISION_MODEL` (default **`gpt-4o`** in code, so no env change is needed);
a text-only request uses `AI_MODEL` (`gpt-4o-mini`). Revisions follow the same rule from the request's
attachments. The model actually used is stored on each version (`versions[].model`, `versions[].modelKind`
= `vision` \| `text`, also `model` in the history list) and `/api/assistant/status` returns
`{ mode, model, visionModel }`. Routing lives in `pickModel()` in `server/src/services/ai/client.js`.

**PDF export.** «دانلود PDF» on a request result (it first saves the coach's unsent edits) and on the athlete
page («برنامه تمرین فعلی») opens the printable page. The A4 document (light paper theme in the brand teal +
sage, bundled Vazirmatn font, no CDN) has a cover (athlete, date, coach), «پروفایل بدنی» (height, weight, BMI
tiles + colored BMI gauge), «آنالیز بدنی و پاسچر» (only when photos were sent), «برنامه تمرینی» (warm-up, one
table per day: sets × reps, rest, tempo, notes; correctives, progression, cool-down), «برنامه تغذیه»
(calories, macros + macro bar, meals), «ملاحظات و نکات پزشکی» (doctor note, lab findings table,
considerations) and a branded footer. The download renders the page with the browser's own engine
(`html-to-image`, so Persian shaping/RTL are exactly what you see), slices it at safe page breaks (no card,
day table or row is split) and builds the PDF with `jsPDF` (+ page numbers). Text in that PDF is an image
(not selectable); «چاپ» (`window.print()`, also the automatic fallback) gives a vector PDF via the browser.

**Limits.** Photos are stored as base64 inside the JSON store (fine for a demo; **in production move them to
object storage**, e.g. ArvanCloud / ParsPack S3, and keep only URLs, and consider deleting them after approval for
privacy). Upload limit: 8 MB per assistant request on the server (`app.js`), ≤1.6 MB per photo; **Vercel caps
request bodies at 4.5 MB** (6 compressed photos ≈ 1–1.5 MB, fine). Generation is a single synchronous call
(timeout `AI_TIMEOUT_MS`, Vercel function `maxDuration` 60 s in `vercel.json`). The analysis is a visual
estimate, never a diagnosis; the prompt and UI say so.

### AI assistant: to change X, edit Y

| To change…                                                             | Edit                                                                                                                                                              |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Provider / model / timeout                                             | env vars `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL`, `AI_VISION_MODEL`, `AI_TIMEOUT_MS`                                                                              |
| Which model a request uses (vision vs text)                            | `pickModel()` in `server/src/services/ai/client.js`, call in `assistant.service.js` `generate()`                                                                  |
| Nutrition / health (lab) blocks of the result                          | schema + rules in `prompts.js`, normalizing in `resultShape.js`, demo text in `demoNutrition.js`                                                                  |
| BMI formula / categories / gauge colors                                | `server/src/utils/bmi.js` + `client/src/utils/bmi.js` (keep in sync)                                                                                              |
| Height/weight card on the athlete page                                 | `client/src/features/health/BodyStatsCard.jsx`, `BmiGauge.jsx`                                                                                                    |
| Medical test upload (size, compression, accepted types)                | `client/src/features/medical/prepareMedicalFile.js`, `MedicalTestUploader.jsx`; server check in `server/src/routes/medicalTests.routes.js`                        |
| Medical test storage / PDF text extraction                             | `server/src/services/medicalTests.service.js`, `server/src/services/pdfText.js`                                                                                   |
| Height/weight + test picker in the request form                        | `client/src/features/assistant/HealthInput.jsx`                                                                                                                   |
| PDF design (colors, spacing, fonts)                                    | `client/src/features/programPdf/programPdf.css`                                                                                                                   |
| PDF sections / content                                                 | `client/src/features/programPdf/` (`DocCover`, `BodyProfileSection`, `AnalysisSection`, `TrainingSection`, `NutritionSection`, `NotesSection`, `ProgramDocument`) |
| What data goes into the PDF                                            | `client/src/features/programPdf/buildDocument.js`                                                                                                                 |
| PDF page size, margins, page breaks, page numbers                      | `client/src/features/programPdf/downloadPdf.js`, `pageBreaks.js`                                                                                                  |
| How requests are sent (headers, JSON mode, vision format)              | `server/src/services/ai/client.js`                                                                                                                                |
| The instructions, output JSON schema, style-guide summarizer           | `server/src/services/ai/prompts.js`                                                                                                                               |
| Needs assessment / safety rules (what the assistant must consider)     | `SYSTEM_PROMPT` in `server/src/services/ai/prompts.js`; display: `client/src/features/assistant/NeedsCard.jsx`                                                    |
| Structured athlete info fields (add / rename a field)                  | `server/src/services/ai/athleteProfile.js` + `client/src/features/assistant/profileFields.js` (same keys); form: `AthleteInfoInput.jsx`                           |
| Comparison prompt (differences, verdict)                               | `server/src/services/ai/comparePrompt.js`                                                                                                                         |
| Comparison flow (inline vs later, fallback, demo)                      | `server/src/services/ai/comparison.js`; time budget in `assistant.service.js` (`INLINE_COMPARE_*`)                                                                |
| Name-based diff, side-by-side days, diff types, never-empty merge      | `server/src/services/ai/compare.js`                                                                                                                               |
| Diff badge labels / colors                                             | `client/src/features/assistant/diffTypes.js`                                                                                                                      |
| Comparison view (side by side, reasons, verdict)                       | `client/src/features/assistant/ComparisonCard.jsx`, `CompareDay.jsx`, `DiffItem.jsx`, `VerdictCard.jsx`; auto-run: `useAutoCompare.js`                            |
| Comparison in the PDF                                                  | `client/src/features/programPdf/ComparisonSection.jsx`                                                                                                            |
| Demo-mode rules (knee pain, back pain, rounded shoulders, desk job)    | `server/src/services/ai/demoRules.js`                                                                                                                             |
| "No AI credit" message                                                 | `NO_CREDIT_MESSAGE` in `server/src/services/ai/client.js`                                                                                                         |
| Canned demo analysis / program / goal templates                        | `server/src/services/ai/demo.js`                                                                                                                                  |
| How examples are chosen, how the guide is merged, stats, edit diff     | `server/src/services/ai/memory.js`                                                                                                                                |
| Validation/normalizing of the model output, mapping to athlete program | `server/src/services/ai/resultShape.js`                                                                                                                           |
| Draft text parsing / program→text                                      | `server/src/services/ai/programText.js`                                                                                                                           |
| Flow (create, revise, approve, reject, rate)                           | `server/src/services/assistant.service.js`                                                                                                                        |
| Endpoints, photo count/size validation                                 | `server/src/routes/assistant.routes.js`                                                                                                                           |
| Upload body limit                                                      | `server/src/app.js` (`/api/assistant` json limit)                                                                                                                 |
| Photo slots / max photos                                               | `client/src/features/assistant/photoAngles.js`                                                                                                                    |
| Client-side resize (max side, quality)                                 | `client/src/features/assistant/compressImage.js`                                                                                                                  |
| Page layout and steps                                                  | `client/src/pages/coach/assistant/AssistantPage.jsx`, `features/assistant/NewRequestForm.jsx`                                                                     |
| Result editor / review buttons / history                               | `client/src/features/assistant/AiProgramEditor.jsx`, `ReviewActions.jsx`, `RequestHistory.jsx`                                                                    |
| "What it learned" page                                                 | `client/src/pages/coach/assistant-learned/AssistantLearnedPage.jsx`                                                                                               |
| How the extras look in the athlete dashboard                           | `client/src/features/workout/ProgramExtras.jsx`, `ExerciseCard.jsx`                                                                                               |

**Try it (demo mode):** log in as coach (`09120000000` / `coach1234`) → menu «دستیار هوش مصنوعی» → pick مریم →
add 1–4 photos → «بارگذاری برنامه فعلی شاگرد» → «ساخت تحلیل و برنامه حرفه‌ای» → edit a value → rate → «تأیید و
ارسال برای شاگرد». Then log in as مریم (`09121234567` / `athlete1234`) → «برنامه تمرین». To try health data: as
مریم open «آزمایش‌ها» and upload a photo/PDF; as coach the test appears on مریم's page and in step 3 of the
assistant form. «دانلود PDF» is at the top of every result and on the athlete page next to «برنامه تمرین فعلی».

---

## Environment variables

`server/.env` (copy from `server/.env.example`): `PORT` (4000), `CLIENT_ORIGIN`
(`http://localhost:5173`), `JWT_SECRET` (**set a long random string in production**),
`JWT_EXPIRES_IN` (7d), `DATA_FILE` (`data/db.json`).
AI assistant: `AI_BASE_URL` (OpenAI-compatible base URL, e.g. `https://api.avalai.ir/v1`), `AI_API_KEY`
(**empty = demo mode**), `AI_MODEL` (text-only requests, default `gpt-4o-mini`), `AI_VISION_MODEL`
(requests with photos or lab files, default `gpt-4o`), `AI_TIMEOUT_MS` (55000).
On Vercel add them under Project → Settings → Environment Variables (note: Vercel runs in the US, so it can
also use OpenAI directly; the Iranian VPS needs an Iranian gateway).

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
