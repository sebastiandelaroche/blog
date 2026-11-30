import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in `src/content/blog/`.
	// Files and folders starting with `_` are skipped (e.g. `_social.md` drafts next to a post).
	loader: glob({ base: './src/content/blog', pattern: ['**/*.{md,mdx}', '!**/_*', '!**/_*/**'] }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// Drafts are visible in `astro dev` but excluded from production builds
			draft: z.boolean().default(false),
			tags: z.array(z.string()).default([]),
		}),
});

export const collections = { blog };
