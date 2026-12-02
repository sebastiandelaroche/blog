import type { Post } from './posts';

/**
 * Descriptions for the tag pages. A tag used in a post but missing here still works;
 * it just has no description. A tag listed here with no posts shows as "No posts yet".
 */
export const TAG_INFO: Record<string, { description: string; empty?: string }> = {
	statistics: {
		description:
			'Describing data and learning from samples: averages, spread, estimation. Mostly from my OU degree.',
	},
	probability: {
		description:
			'Randomness, expected value and distributions. The language of risk, and the base for everything in quant.',
	},
	'c++': {
		description:
			'Learning C++ from scratch, coming from Java and Python. The main language for quant developers.',
	},
	'quant-finance': {
		description: 'Returns, volatility and pricing: where the maths meets the markets.',
	},
	programming: {
		description: 'General programming notes: tools, patterns and the Python I use to check the maths.',
	},
	'ai-engineering': {
		description: 'Using AI coding agents and building with LLMs, without letting them think for me.',
	},
	mathematics: {
		description: 'Calculus, linear algebra and proofs from my degree.',
		empty: 'First post coming soon.',
	},
};

/** URL-safe slug for a tag ("c++" -> "cpp"). */
export function tagSlug(tag: string): string {
	return tag
		.toLowerCase()
		.replace(/\+/g, 'p')
		.replace(/#/g, 'sharp')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

export function tagHref(tag: string): string {
	return `/tags/${tagSlug(tag)}/`;
}

export type TagSummary = { name: string; posts: Post[] };

/** All tags with their posts (newest first), most-used first. Includes described tags with no posts. */
export function collectTags(posts: Post[]): TagSummary[] {
	const map = new Map<string, Post[]>();
	for (const post of posts) {
		for (const tag of post.data.tags) {
			if (!map.has(tag)) map.set(tag, []);
			map.get(tag)!.push(post);
		}
	}
	for (const name of Object.keys(TAG_INFO)) {
		if (!map.has(name)) map.set(name, []);
	}
	return [...map.entries()]
		.map(([name, list]) => ({ name, posts: list }))
		.sort((a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name));
}
