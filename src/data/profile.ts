/**
 * All homepage content lives here — edit this file, not the page markup.
 * Anything left as an empty string / empty array is simply not rendered.
 */

export const profile = {
	name: 'Haosen Zhang',
	handle: 'zhuanshentianya',

	// Shown directly under the name.
	role: 'Undergraduate at SJTU',

	// TODO: optional, e.g. 'Shanghai, China'. Hidden when empty.
	location: '',

	// TODO: your email. The contact link only appears once this is set.
	email: '',

	github: 'https://github.com/zhuanshentianya',

	// One short paragraph, plain text. Add more strings for more paragraphs.
	about: [
		'Hi, I’m Haosen, an undergraduate at Shanghai Jiao Tong University. This page collects what I’m working on and how to reach me.',
	],
};

export const education: {
	school: string;
	degree: string;
	period: string;
	details: string[];
}[] = [
	{
		school: 'Shanghai Jiao Tong University',
		// TODO: your major, e.g. 'B.S. in Computer Science'
		degree: 'Undergraduate',
		// TODO: e.g. '2023 — 2027'. Hidden when empty.
		period: '',
		details: [],
	},
];

/**
 * TODO: replace these two placeholders with real projects.
 * Set `href` to a repo or live demo, or leave it out for a non-clickable card.
 */
export const projects: {
	name: string;
	description: string;
	tags: string[];
	href?: string;
}[] = [
	{
		name: 'Project name',
		description: 'One sentence on what it does and what you built.',
		tags: ['Tag'],
	},
	{
		name: 'Project name',
		description: 'One sentence on what it does and what you built.',
		tags: ['Tag'],
	},
];

/**
 * TODO: group your tools by area. The whole section is hidden while this is empty.
 * Example: { group: 'Languages', items: ['TypeScript', 'Python', 'C++'] }
 */
export const skills: { group: string; items: string[] }[] = [];

export const siteDescription = 'Personal homepage of Haosen Zhang, undergraduate at Shanghai Jiao Tong University.';
