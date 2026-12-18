# Rimond Jabez O. Binayao — Personal Portfolio

Personal portfolio website for **Rimond Jabez O. Binayao**, built with React, Vite, Tailwind CSS, Framer Motion, and Lucide icons.

## Getting Started

Install dependencies (if not already installed):

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Editing Content

All text, links, education history, skills, project details, CV download path (`cvData`), and image paths live in a single data file:

- `src/data/content.js`

Look for `// TODO: confirm` comments in `skillsData` inside `src/data/content.js` to confirm or update technical stack items.

## Replacing Images

All image assets are stored in `public/images/`:

| Purpose | File Path | Notes |
| --- | --- | --- |
| Profile photo | `public/images/profile.jpg` | Included from attached photo |
| Capstone certificate | `public/images/certificate.jpg` | Included from attached photo |
| BULIGQuest screen 1 | `public/images/buligquest-lessons.svg` | Placeholder — replace with real screenshot (update path in `src/data/content.js` if using `.png`/`.jpg`) |
| BULIGQuest screen 2 | `public/images/buligquest-reading.svg` | Placeholder — replace with real screenshot |
| BULIGQuest screen 3 | `public/images/buligquest-monitor.svg` | Placeholder — replace with real screenshot |

If you add `.png` or `.jpg` screenshots for BULIGQuest, place them in `public/images/` and update the `src` values under `projectsData.featured.screenshots` in `src/data/content.js` (and remove `isPlaceholder: true` if desired).
