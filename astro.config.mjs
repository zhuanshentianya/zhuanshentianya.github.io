// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// https://astro.build/config
export default defineConfig({
  // 仓库已改名为 zhuanshentianya.github.io，即 user site，发布在根路径。
  // 如果仓库名不是 <用户名>.github.io，就必须加 base 才能让资源路径正确。
  site: 'https://zhuanshentianya.github.io',

  markdown: {
    // Astro 7 默认处理器是 satteri；笔记需要 remark/rehype 生态里的数学插件，
    // 所以显式切回 unified 管线。
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [[rehypeKatex, { strict: false, throwOnError: false }]],
    }),
  },
});
