# DevTrack — Software Development Tracker

DevTrack is a responsive, accessible frontend application for tracking software projects, tasks, milestones, deadlines, and team workload. It is built with semantic HTML, modern CSS, and vanilla JavaScript; no build step or external libraries are required.

## If you see “Project data could not be loaded”

This usually happens when `index.html` is opened directly using `file://`, because browsers block Fetch requests to local JSON files. DevTrack now detects this and uses built-in sample data, so the dashboard still works.

For full JSON loading, serve the folder locally:

```bash
cd devtrack
npx serve .
```

Then open the local URL shown in the terminal, usually `http://localhost:3000`.

## Features

- Project overview with counts for all, in-progress, overdue, and completed tasks
- Project table with search, team/status/priority filters, and sorting
- Visible progress bars with percentage text and “x of y tasks done”
- Overdue and due-soon health indicators using text and an icon, not colour alone
- Project details dialog with To do / In progress / Done task columns, milestones, owner, and last update
- Add project form with validation; add tasks and change task status inside the dialog
- Team workload table with sortable, ARIA-labelled column headers and filters
- CSV export of the currently filtered projects
- Clear loading, error, retry, empty, and no-match states
- Live-region announcements for filter results and user actions
- Modal focus trap, Escape to close, and focus returned to the originating button
- Mobile layout: the project table switches to stacked cards; other tables scroll within their own region
- Favicon, 404 page, README, and deployment configuration

## Data and persistence

`data/projects.json` and `data/team-members.json` are loaded with the Fetch API. Added projects, task-status changes, and milestone updates are saved to `localStorage` under the key `devtrack.v1`.

Use **Reset sample data** to discard browser changes and reload the sample JSON.

## Deploy

### Netlify

The repository includes `netlify.toml`; set publish directory to `.` and use no build command.

### GitHub Pages

1. Push the repository to GitHub.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`.
5. Save.

## Accessibility

- Semantic landmarks, headings, native form controls, and buttons
- Skip link, visible focus indicators, and logical focus order
- `aria-sort` on sortable team-table headings
- `aria-live="polite"` result counts and action announcements
- `role="alert"` error region and `aria-invalid` on invalid fields
- Modal uses `role="dialog"`, `aria-modal`, focus movement, focus containment, Escape close, and focus restoration
- Chart has a text summary and equivalent data table; status uses icon plus text, not colour alone
- `prefers-reduced-motion` support

## Performance

- No frameworks or external runtime libraries
- One CSS file and one deferred JavaScript file
- Inline SVG chart and favicon
- JSON data separated from the interface
- Event delegation and focused re-rendering

## Screenshots to add

After local verification, save screenshots in `docs/screenshots/`:

- `overview.png`
- `projects-desktop.png`
- `project-details-modal.png`
- `projects-mobile-cards.png`
- `team-workload.png`
- `error-retry.png`
- `lighthouse-mobile.png`
- `wave-report.png`

## Verification status

The JavaScript has been syntax-checked with Node. The application has **not** been browser-tested, deployed, or audited with Lighthouse or WAVE in this environment. Do not claim test pass counts or performance/accessibility scores until you run and record those results yourself.
