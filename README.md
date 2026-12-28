# Rohit Patil — Personal Portfolio

Responsive React 19 + TypeScript + Vite portfolio featuring an editorial paper-and-ink design, interactive project skyline, unified LeetCode & GitHub heatmaps, centered alternating experience timeline, and drifting achievements wall.

## Local Development

```sh
npm install
npm run dev
```

## Quality Checks & Build

```sh
npm run lint
npm run test
npm run build
npm run preview
```

## Configuration

- **LeetCode statistics:** Update [`src/data/leetcode.ts`](./src/data/leetcode.ts) (single source of truth).
- **Projects, experience, education, links & resume URL:** Update [`src/data/portfolio.ts`](./src/data/portfolio.ts).
- **Resume link:** Hosted on Google Drive (`resumeUrl` in `src/data/portfolio.ts`).
- **GitHub heatmap:** Loaded live from `github-contributions-api.jogruber.de` with a graceful fallback if unavailable.

## Deployment

- **Vercel / Netlify:** Connect `Rohitpatil990/portfolio` with build command `npm run build` and output directory `dist` (Root Directory `.`).
- **GitHub Pages / Subpath hosting:** `vite.config.ts` uses `base: './'`, so `dist/` works at a root domain or under a subpath.
