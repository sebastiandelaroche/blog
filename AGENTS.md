# AGENTS.md

Instructions for AI coding agents (Claude Code, Codex, Cursor, etc.) working in this repo.

## Git: ask first

- **Never commit, push, amend, rebase or otherwise change git history without the owner's explicit approval for that specific action.** Leave changes in the working tree and summarize them; the owner reviews and commits.
- Approval for one commit or push does not carry over to later ones.
- Do not add AI attribution (e.g. `Co-Authored-By:` trailers, "Generated with ..." lines) to commit messages or PR descriptions.

## Project

Personal blog of a software engineer (12+ years) transitioning to quant engineering. Posts are study notes on mathematics, statistics and quantitative finance.

- Live site: https://sebastian.alsysta.com (set as `site` in `astro.config.mjs`)
- Stack: Astro 7 (fully static output), Markdown/MDX content, plain CSS, TypeScript
- Package manager: **pnpm** (do not use npm or yarn; do not commit other lockfiles)

## Commands

| Task | Command |
| --- | --- |
| Install | `pnpm install` |
| Dev server | `astro dev --background` (manage with `astro dev stop`, `astro dev status`, `astro dev logs`) |
| Type check | `pnpm check` |
| Production build | `pnpm build` (output in `dist/`) |
| Preview build | `pnpm preview` |

**Before saying a change is done, run `pnpm check` and `pnpm build` and confirm both pass.**

## Structure

```
src/
  content.config.ts   # content collection definitions + frontmatter schema
  content/blog/       # posts (.md / .mdx)
  lib/posts.ts        # getPublishedPosts(): the only way to query posts
  layouts/
    BaseLayout.astro  # <html>, <head>, Header, Footer; every page uses it
    BlogPost.astro    # single post layout (built on BaseLayout)
  pages/              # file-based routes; rss.xml.ts is the RSS feed
  components/         # small presentational components
  consts.ts           # SITE_TITLE, SITE_DESCRIPTION
```

## Conventions

- **Query posts only through `getPublishedPosts()`** in `src/lib/posts.ts`, not `getCollection('blog')` directly. It hides drafts in production and sorts newest first, so pages and the RSS feed stay consistent.
- **Every page uses `BaseLayout`.** Pages render their own `<main>` inside it and keep their styles in a scoped `<style>` block.
- **Changing frontmatter fields means changing the schema** in `src/content.config.ts`. Add defaults for new optional fields so existing posts keep building.
- Use TypeScript for new code (`.ts`, typed `Props` in `.astro` files).
- Match the existing formatting: tabs for indentation, single quotes.
- Do not add dependencies, frameworks (React, Tailwind, etc.), a CMS or server-side rendering without asking first.

## Writing posts

A post is a Markdown file in `src/content/blog/`. For posts with images, use a folder with the images next to it:

```
src/content/blog/my-post/index.md
src/content/blog/my-post/diagram.png
```

The folder or file name becomes the URL: `/blog/my-post/`.

Frontmatter:

```yaml
---
title: 'Post title'
description: 'One or two sentences; used in listings, RSS and link previews.'
pubDate: '2026-12-01'
updatedDate: '2026-12-05'   # optional
heroImage: './cover.jpg'    # optional, relative to the post
tags: ['statistics']        # optional
draft: true                 # optional; drafts show in dev only
---
```

- Only create or edit post content when asked. Posts are the owner's own notes: do not rewrite their wording beyond what was requested.
- Math is rendered at build time with KaTeX: `$...$` inline, `$$...$$` for display math (on their own lines).
- Callouts are blockquotes starting with `[!NOTE]`, `[!WARNING]` or `[!KEY]`, optionally followed by a custom label (`> [!KEY] Key idea`). See `src/lib/rehype-prose.ts`.
- Tags get their description on the tag pages from `TAG_INFO` in `src/lib/tags.ts`.
- Folders or files starting with `_` in `src/content/blog/` are ignored by the loader.

## Skills and raw material

Reusable workflows live in `.agents/skills/<name>/SKILL.md` (`.claude/skills` is a symlink to the same folder). If your agent does not load skills automatically, read the matching `SKILL.md` before doing that task.

| Skill | Use it when |
| --- | --- |
| `new-post` | Turning raw material into a draft post |
| `social-post` | Drafting LinkedIn and X posts that share a blog post |

- `inbox/` holds the owner's raw material (notes, book screenshots, photos), one folder per post. It is git-ignored: never move its contents into git, and never publish book scans.
- `docs/voice.md` describes how the owner writes. Read it before writing anything published under their name.

## Astro documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles](https://docs.astro.build/en/guides/styling/)
- [Building an RSS feed](https://docs.astro.build/en/recipes/rss/)
