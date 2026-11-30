---
name: social-post
description: Draft LinkedIn and X (Twitter) posts that share a blog post from src/content/blog/. Use when the owner asks for social posts, a LinkedIn post, a tweet or thread, or wants to share/promote a blog post.
---

# social-post

Draft short social posts that share one blog post. The goal is to show the owner's progress toward quant engineering with something useful, not to advertise the blog.

## Before writing

1. Read `docs/voice.md` and follow it. If it is missing, stop and tell the owner.
2. Read the whole blog post. Find **the one insight** a reader can take away even without clicking: a surprising fact, a common mistake, a "why".
3. Build the post URL: `https://sebastian.alsysta.com/blog/<slug>/` (the slug is the post's folder or file name).

## Rules for both platforms

- **Lead with the insight**, not with "I wrote a blog post" or "New post!".
- **Teach one thing.** A reader should learn something from the social post alone.
- **Be honest about the journey.** It is fine to say he is learning this now, as a software engineer moving to quant engineering. Never imply he is already a quant or an expert.
- **No hype or motivational closers** (see `docs/voice.md`). End with the link, or a genuine question if one fits.
- **Math in plain text.** Social platforms do not render LaTeX: write `Var(X) = E[(X − μ)²]` with Unicode (², √, σ, μ, Σ, ≈), and keep formulas to one or two.
- Emojis are fine in moderation (see `docs/voice.md`).
- If the blog post is still `draft: true`, warn the owner that the link will not work until it is published.

## LinkedIn

- 120–250 words. Short paragraphs (1–3 lines) with blank lines between them; LinkedIn cuts after ~3 lines, so **the first 2 lines must make people click "see more"**.
- Shape: hook → the insight explained simply → (optional) what was hard or surprising for him → link.
- Slightly more personal: one or two sentences connecting it to the career switch is good, when natural.
- Link at the end. At most 2–3 relevant hashtags on the last line (e.g. `#statistics #quantfinance`).

## X

Write **both**, the owner picks:

1. **Single post:** max 280 characters including the link (count it: a URL counts as 23 characters). The insight in one or two sentences + link.
2. **Short thread:** 3–5 posts, each under 280 characters, numbered `1/`, `2/`… Post 1 is the hook and must work alone. Last post has the link. No hashtags, or one at most.

## Output

Write the drafts to `src/content/blog/<slug>/_social.md`, next to the post. The leading `_` matters: the content loader ignores files starting with `_`, so the drafts are never published as a page. If the post is a single file (`<slug>.md`), move it to `<slug>/index.md` first.

```markdown
# Social posts: <post title>

Post: https://sebastian.alsysta.com/blog/<slug>/
Drafted: YYYY-MM-DD

## LinkedIn

...

## X: single

... (N characters)

## X: thread

1/ ...
```

## Finish

- Do **not** publish anything or commit (see `AGENTS.md`). The owner posts manually.
- Reply with the drafts, the character count for each X post, and any wording you were unsure about.
