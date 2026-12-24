# client/src

| Folder               | What lives here                                                                |
| -------------------- | ------------------------------------------------------------------------------ |
| `app/`               | App entry pieces: providers and the route table (`router.jsx`)                 |
| `pages/`             | One folder per page/route. Pages only compose features + components.           |
| `components/ui/`     | Small reusable building blocks (Button, Card, Field, Modal, Tabs…)             |
| `components/layout/` | Site header/footer, panel sidebar/bottom nav, route guards                     |
| `features/`          | Bigger feature blocks grouped by domain (home sections, three, workout, chat…) |
| `data/`              | **All site texts & content** (services, plans, FAQ, results…) — edit text here |
| `config/`            | Site-wide settings (name, phone, Instagram, API URL)                           |
| `services/api/`      | Functions that call the Node.js API, one file per resource                     |
| `hooks/`             | React hooks; `hooks/api/` wraps API calls with React Query                     |
| `context/`           | Auth session + toast notifications                                             |
| `utils/`             | Pure helpers (Persian digits, Jalali dates, schedule, sound…)                  |
| `styles/`            | Global CSS (fonts, Tailwind layers)                                            |
| `assets/`            | Fonts bundled by Vite                                                          |
