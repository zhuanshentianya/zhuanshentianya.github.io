# zhuanshentianya.github.io

Personal homepage of Haosen Zhang — an Astro site deployed to GitHub Pages.

Live at <https://zhuanshentianya.github.io>.

## Structure

```text
/
├── public/favicon.svg
├── src
│   ├── data/profile.ts   ← all page content lives here
│   ├── layouts/Layout.astro  ← <head>, global styles, design tokens
│   └── pages/index.astro     ← markup and section styles
└── package.json
```

## Editing content

Everything the page displays — name, role, about text, education, projects,
skills links — comes from [`src/data/profile.ts`](src/data/profile.ts).
Fields left empty (``''`` or `[]`) are simply not rendered, so you can fill them
in gradually.

- `email` — set it to make the Email link appear.
- `education[].degree` / `period` — replace the `Undergraduate` placeholder.
- `projects` — the two entries are placeholders; add real ones, set `href`
  to a repo or live demo to make the card clickable.
- `skills` — empty by default, so the Skills section is hidden until you add
  groups.

## Commands

| Command           | Action                                       |
| :---------------- | :------------------------------------------- |
| `npm install`     | Install dependencies                         |
| `npm run dev`     | Dev server at `localhost:4321`               |
| `npm run build`   | Build to `./dist/`                           |
| `npm run preview` | Preview the production build locally         |

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site
and publishes it with GitHub Actions Pages. Enable it once under
**Settings → Pages → Build and deployment → Source: GitHub Actions**.
