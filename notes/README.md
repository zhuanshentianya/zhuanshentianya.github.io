# 笔记目录

这里就是全部笔记正文，一章一个 `.md` 文件，纯文本，随便改，改完刷新浏览器就能看到。

## 现在的文件

| 文件 | 内容 | 讲义页 |
|---|---|---|
| `01-introduction.md` | 引言：生成建模就是采样 | p. 3–6 |
| `02-flow-and-diffusion.md` | 流模型与扩散模型 | p. 7–13 |
| `03-flow-matching.md` | Flow Matching | p. 14–24 |
| `04-score-matching.md` | Score 函数与 Score Matching | p. 25–33 |
| `05-guidance.md` | Guidance 与 CFG | p. 34–40 |
| `06-large-scale.md` | 大规模生成器（架构 / VAE / SD3） | p. 41–53 |
| `07-discrete-diffusion.md` | 离散扩散与语言模型 | p. 54–65 |
| `appendix.md` | 附录：概率 / Fokker–Planck / CTMC / VAE / 文献 | p. 70–84 |

文件名决定 URL：`03-flow-matching.md` → `/notes/03-flow-matching/`。

## 怎么写

1. 在 VS Code 里打开这个仓库，改 `notes/*.md`。
2. 终端跑 `npm run dev`（或 VS Code 里 `Cmd+Shift+B`），浏览器开 <http://localhost:4321/notes/>。
3. 每篇开头是一段 frontmatter，只改 `status` 就行：

   ```yaml
   ---
   title: Flow Matching
   order: 3
   pages: p. 14–24
   summary: 一句话摘要，显示在目录页
   kind: chapter      # chapter 或 appendix
   status: draft      # skeleton → draft → done
   labs: [Lab 2 · P3.1]
   ---
   ```

4. 正文里 `<span class="todo">…</span>` 是留给你的提示块，写的时候整行删掉。
5. 公式：行内 `$...$`，独立成行 `$$...$$`。构建时由 KaTeX 渲染，写法与 LaTeX 一致。

## 参考资料

在仓库的 `materials/` 下：

- `materials/source/` — 讲义按章切好的原文（本地保留，不发布），写的时候对照查页码
- `materials/labs.md` — Lab 1/2 每个练习 ↔ 哪一节 ↔ 要实现的类名

## 新增一章

复制任意一个 `.md`，改文件名和 frontmatter，目录页、侧栏、上下章导航会自动更新，不用改任何代码。
