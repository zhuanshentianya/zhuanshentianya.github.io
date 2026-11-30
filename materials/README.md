# 笔记材料

写笔记时用的参考资料，不参与站点构建。

## 目录

```text
materials/
├── README.md          ← 你正在看的这个
├── labs.md            ← Lab 1/2 每个练习 ↔ 讲义章节 ↔ 要实现的代码
└── source/            ← 讲义按章切好的纯文本（本地保留，已 gitignore）
    ├── 01-introduction.md
    ├── 02-flow-and-diffusion.md
    ├── 03-flow-matching.md
    ├── 04-score-matching.md
    ├── 05-guidance.md
    ├── 06-large-scale.md
    ├── 07-discrete-diffusion.md
    ├── a-probability.md
    ├── b-fokker-planck.md
    ├── c-ctmc.md
    ├── d-vae.md
    └── e-literature.md
```

`source/` 由 `流匹配与扩散模型.pdf`（84 页）用 PyMuPDF 抽取而来，每页用 `<!-- ==== PDF page N ==== -->` 分隔，方便定位。

> ⚠️ 抽取出的文本里，公式是**线性化**的（分式变斜杠、上下标错位），不可直接引用。写公式时以 PDF 为准。

`source/` 已加入 `.gitignore`：讲义正文属于原作者的版权内容，不适合随公开站点一起发布，只在本地作为参考。

## 写作流程

1. 正文在 `src/content/notes/*.md`，一章一个文件，文件名即 URL（`/notes/03-flow-matching/`）。
2. 每篇头部是 frontmatter，改 `status` 即可在目录页显示进度：

   ```yaml
   ---
   title: Flow Matching
   order: 3
   pages: p. 14–24
   summary: 一句话摘要，显示在目录页
   kind: chapter        # chapter | appendix
   status: skeleton     # skeleton | draft | done
   labs: [Lab 2 · P3.1]
   ---
   ```

3. 正文里的 `<span class="todo">…</span>` 是骨架占位，写的时候整行删掉。
4. 写完重排行号不用管，侧栏「本页」目录从 `## / ###` 标题自动生成。

## 数学公式

构建时由 KaTeX 静态渲染，写法与 LaTeX 一致：

```markdown
行内：$p_t(x) = \mathcal{N}(\alpha_t z, \beta_t^2 I)$

独立成行：
$$
u_t^{\text{flow}}(x) = \mathbb{E}\bigl[u_t^{\text{target}}(x|z) \mid X_t = x\bigr]
$$
```

注意 `$` 两侧不要留空格，否则不会被识别为公式；正文里要写字面 `$` 时用 `\$`。
