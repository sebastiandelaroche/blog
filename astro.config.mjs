// @ts-check

import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import rehypeProse from './src/lib/rehype-prose.ts';
import { darkTheme, lightTheme } from './src/lib/shiki-themes.ts';

// https://astro.build/config
export default defineConfig({
	site: 'https://sebastian.alsysta.com',
	integrations: [mdx(), sitemap()],
	markdown: {
		// Math: $inline$ and $$block$$ LaTeX, rendered to HTML at build time with KaTeX.
		// rehypeProse: > [!NOTE] / [!WARNING] / [!KEY] callouts, and scrollable table wrappers.
		processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex, rehypeProse] }),
		// Code colours come from the design system's syntax tokens, one theme per mode
		shikiConfig: {
			themes: { light: lightTheme, dark: darkTheme },
			defaultColor: false,
		},
	},
	// Design system fonts (Google Fonts, self-hosted at build time by Astro)
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Literata',
			cssVariable: '--font-literata',
			weights: ['400', '600'],
			styles: ['normal', 'italic'],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['Georgia', 'serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'IBM Plex Sans',
			cssVariable: '--font-plex',
			weights: ['400', '500', '600'],
			styles: ['normal'],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'JetBrains Mono',
			cssVariable: '--font-jetbrains',
			weights: ['400', '500'],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['ui-monospace', 'monospace'],
		},
	],
});
