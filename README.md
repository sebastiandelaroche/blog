# Sebastian's Blog

Source for **[sebastian.alsysta.com](https://sebastian.alsysta.com)**.

I'm a software engineer with 12+ years of experience, moving into **quant engineering**. This blog is where I write my notes while I study for that move, so what I learn stays organized in one place.

## What you'll find here

- **Mathematics**: notes from my degree coursework
- **Statistics and probability**: the foundations behind quantitative work
- **Quant engineering**: quantitative finance concepts and the engineering around them
- **C++ and programming**: the languages and tools the quant role needs
- **AI engineering**: from time to time
- **The career switch**: what carries over from software engineering and what doesn't

More topics will come as I keep learning.

You can follow new posts via RSS at [`/rss.xml`](https://sebastian.alsysta.com/rss.xml).

## Writing a post

Posts live in `src/content/blog/`. Give each post its own folder so its images stay next to it:

```text
src/content/blog/
└── my-post/          → published at /blog/my-post/
    ├── index.md
    └── cover.jpg
```

Start the file with this frontmatter:

```yaml
---
title: 'Post title'
description: 'One or two sentences, shown in listings, RSS and link previews.'
pubDate: '2026-12-01'
updatedDate: '2026-12-05'   # optional
heroImage: './cover.jpg'    # optional
tags: ['statistics']        # optional
draft: true                 # optional: visible locally, hidden when published
---
```

Leave `draft: true` while a post is in progress, and remove it when the post is ready to publish. Use `.mdx` instead of `.md` when a post needs components.

## Running it locally

Requirements: **Node.js 22.23.4+** and **pnpm**.

```sh
pnpm install
pnpm dev        # http://localhost:4321
```

| Command        | What it does                                    |
| :------------- | :---------------------------------------------- |
| `pnpm dev`     | Start the dev server, including draft posts     |
| `pnpm check`   | Type-check the project                          |
| `pnpm build`   | Build the production site into `dist/`          |
| `pnpm preview` | Serve the production build locally              |

Run `pnpm check && pnpm build` before publishing. A post with invalid frontmatter fails the build, so problems show up before they reach the site.

## How it's built

A fully static site built with [Astro](https://astro.build): Markdown/MDX content, plain CSS and TypeScript, with no client-side framework.

```text
src/
├── content/blog/       # the posts
├── content.config.ts   # frontmatter schema
├── lib/posts.ts        # which posts are published, newest first
├── layouts/            # page shell and post layout
├── pages/              # routes, including the RSS feed
└── consts.ts           # site title and description
```

Instructions for AI coding assistants are in [`AGENTS.md`](./AGENTS.md).

## Credits

Built on the official Astro blog starter, whose design is based on [Bear Blog](https://github.com/HermanMartinus/bearblog/).
