# zhuanshentianya.github.io

Personal homepage of Haosen Zhang — an Astro site deployed to GitHub Pages.

Live at <https://zhuanshentianya.github.io>.

## Structure

```text
/
├── public/
│   ├── favicon.svg
│   └── fonts/                     ← self-hosted Nunito (variable)
├── src
│   ├── content.config.ts          ← notes collection schema
│   ├── content/notes/*.md         ← 笔记正文，一章一个文件
│   ├── data/profile.ts            ← homepage content lives here
│   ├── layouts/
│   │   ├── Layout.astro           ← <head>, global styles, design tokens
│   │   └── NotesLayout.astro      ← 笔记页外壳：侧栏目录、上下章
│   └── pages/
│       ├── index.astro            ← homepage
│       └── notes/                 ← /notes 目录页 + /notes/[slug] 章节页
├── materials/                     ← 写笔记用的参考资料（见其中 README）
└── package.json
```

## Notes

`/notes` 是一份 MIT 6.S184《An Introduction to Flow Matching and Diffusion Models》的
逐章笔记，正文在 `src/content/notes/*.md`，数学公式由 KaTeX 在构建时静态渲染。

新增一章：在 `src/content/notes/` 下建一个 `.md`，frontmatter 填 `title` / `order` /
`pages` / `summary` / `kind` / `status` 即可，目录、侧栏、上下章导航都会自动更新。
写作流程与材料索引见 [`materials/README.md`](materials/README.md)。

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
