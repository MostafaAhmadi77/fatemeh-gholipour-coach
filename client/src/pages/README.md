# pages/

One folder per route. A page only arranges sections/features — texts come from `src/data`.

| Route                                | File                             |
| ------------------------------------ | -------------------------------- |
| `/`                                  | `home/HomePage.jsx`              |
| `/about`                             | `about/AboutPage.jsx`            |
| `/services`                          | `services/ServicesPage.jsx`      |
| `/plans`                             | `plans/PlansPage.jsx`            |
| `/results`                           | `results/ResultsPage.jsx`        |
| `/contact` (`?plan=pro`)             | `contact/ContactPage.jsx`        |
| `/login` (`?tab=register`) — athlete | `login/AthleteLoginPage.jsx`     |
| `/coach/login` — coach               | `coach-login/CoachLoginPage.jsx` |
| `/athlete/*`                         | `athlete/` (layout + 6 pages)    |
| `/coach/*`                           | `coach/` (layout + 7 pages)      |
| anything else                        | `not-found/NotFoundPage.jsx`     |
