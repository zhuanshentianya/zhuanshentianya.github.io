import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notes = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
	schema: z.object({
		title: z.string(),
		/** 排序用，按讲义顺序 1..n */
		order: z.number(),
		/** 对应讲义页码范围，例如 "p. 14–24" */
		pages: z.string(),
		/** 一句话摘要，用于目录页 */
		summary: z.string(),
		/** 属于正文还是附录 */
		kind: z.enum(['chapter', 'appendix', 'index']).default('chapter'),
		/** 写作状态，仅在目录页展示 */
		status: z.enum(['skeleton', 'draft', 'done']).default('skeleton'),
		/** 关联的 lab 练习编号，例如 ["Lab 1 · Q1.1"] */
		labs: z.array(z.string()).default([]),
	}),
});

export const collections = { notes };
