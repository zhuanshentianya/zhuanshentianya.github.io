// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // 仓库已（或即将）改名为 zhuanshentianya.github.io，即 user site，发布在根路径。
  // 如果仓库名不是 <用户名>.github.io，就必须加 base 才能让资源路径正确。
  site: 'https://zhuanshentianya.github.io',
});
