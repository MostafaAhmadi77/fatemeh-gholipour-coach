# client/src

| Folder               | What lives here                                                                   |
| -------------------- | --------------------------------------------------------------------------------- |
| `app/`               | Providers and the route table (`router.jsx`)                                      |
| `pages/`             | One folder per page/route. Pages only compose features + components.              |
| `components/brand/`  | FG logo mark + lockup                                                             |
| `components/site/`   | Light public-site blocks (PageIntro, SectionHeading, CategoryMenu, ArtPanel…)     |
| `components/ui/`     | Dark dashboard blocks (Button, Card, Field, Modal, Tabs…)                         |
| `components/auth/`   | Login/sign-up frame and fields                                                    |
| `components/layout/` | Site header/footer, dashboard sidebar/bottom nav, route guard                     |
| `features/`          | Bigger feature blocks grouped by domain                                           |
| `data/`              | **All site texts & content** — edit text here (`data/catalog` also seeds the API) |
| `config/`            | Site-wide settings (name, phone, Instagram, API URL)                              |
| `services/api/`      | Functions that call the Node.js API, one file per resource                        |
| `hooks/`             | `hooks/api/` React Query wrappers · `hooks/auth/usePasswordLogin`                 |
| `context/`           | Auth session + toast notifications                                                |
| `utils/`             | Pure helpers (Persian digits, Jalali dates, booking slots, schedule…)             |
| `styles/`            | Global CSS (fonts, Tailwind layers)                                               |
