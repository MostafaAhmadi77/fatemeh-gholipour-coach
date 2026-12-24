# features/

Bigger UI blocks grouped by domain. Pages import from here.

- `home/` – home page sections, in page order
- `catalog/` – course / program / assessment cards + `useCategoryFilter` (category menus)
- `testimonials/` – testimonial and before/after cards
- `booking/` – booking steps (assessment, day & time), success panel, booking row for dashboards
- `athlete/` – personalization: `useMyModules`, `ModuleGate`, today-page cards
- `coach/` – coach blocks: athlete list & settings, password reset, program/nutrition editors,
  slot adder, upcoming bookings, `content/` (catalog editor), `studio/` (3D studio tabs)
- `three/` – everything 3D (three.js via @react-three/fiber + drei)
- `workout/` – exercise card, workout player, rest timer, reminder
- `formCheck/` – camera form check (MediaPipe pose AI in the browser) + reports
- `nutrition/` – meal list · `chat/` – chat thread · `progress/` – weight chart and form
