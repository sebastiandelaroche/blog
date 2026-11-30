---
name: new-post
description: Turn raw study material (personal notes, book screenshots, photos, PDFs in inbox/) into a draft blog post in src/content/blog/. Use when the owner asks to write, draft or start a blog post, or points at material in inbox/.
---

# new-post

Turn the owner's raw study material into a draft post. The content and ideas are the owner's; your job is to organize, clarify and format them, not to replace them.

## Before writing

1. Read `docs/voice.md` and follow it. If it is missing, stop and tell the owner.
2. Read everything in the material folder (usually `inbox/<topic>/`). Look at every image.
3. If the topic, angle or audience is unclear, ask **one short round** of questions before drafting:
   - What is the one idea a reader should leave with?
   - What confused you when you learned this, or what made it click?
   - Which book, course or chapter is this from?

## Writing rules

- **Build from the owner's notes.** Keep their examples, analogies and opinions. Fill gaps only to connect ideas, and mark any substantial addition with `<!-- added: ... -->` so the owner can review it.
- **Never publish book material directly.** Book screenshots are source material only:
  - explain the ideas in the owner's own words
  - re-type formulas in LaTeX
  - recreate figures (as a simple chart or diagram) only when needed, never paste the scan
  - short quotes are fine if marked as quotes and cited
- **Cite sources** in a `## References` section at the end: author, title, edition, chapter or section.
- **Math:** `$...$` inline, `$$...$$` on their own lines for display math. Define every symbol the first time it appears. Prefer one worked numeric example over abstract explanation.
- **Code** (Python, etc.): fenced blocks with a language tag; keep it short and runnable.
- **Connect to the quant path** where it is natural: why this concept matters for trading, risk or modelling. Do not force it.
- **Check the math.** Verify derivations and numeric examples (compute them, don't eyeball). If the owner's notes contain an error, do not silently fix it: flag it in your summary.

## Output

Create `src/content/blog/<slug>/index.md` (use `.mdx` only if components are needed), where `<slug>` is short kebab-case English. Copy any images you use (not book scans) next to it.

```yaml
---
title: '...'           # specific, not clickbait
description: '...'     # 1-2 sentences, under ~155 characters
pubDate: 'YYYY-MM-DD'  # today
tags: ['...']          # lowercase; reuse existing tags (grep src/content/blog) before inventing new ones
draft: true            # always: the owner removes it when ready
---
```

Suggested shape (adapt it, don't force it):
1. Hook: the question or problem, in a sentence or two
2. Intuition before formulas
3. The formal part, step by step
4. A worked example
5. Why it matters (for quant work, when relevant)
6. References

## Finish

1. Run `pnpm check` and `pnpm build`; fix anything that fails.
2. Do **not** commit (see `AGENTS.md`).
3. Reply with: the file path, a 3-line summary, every `<!-- added -->` section, any errors you found in the notes, and open questions for the owner.
