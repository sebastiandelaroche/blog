# Design brief: Sebastian's Blog

Paste everything below the line into Claude Design.

---

I want to design my personal blog, and first set up a **design system** for it: one place for the global styles (colors, typography, spacing, icons, logo usage) that every screen is built from.

## Existing design system

I already have a design system called **"Alsysta | Data Pipeline . Design System"**. Use it as a starting point:

- **Take the logos from it.** The blog lives at `sebastian.alsysta.com`, so it should clearly belong to the Alsysta family.
- **Its colors are optional.** That system was made for a data product UI, so its colors may not suit long-form reading. Reuse what works (for example the brand/accent color) and change what doesn't. Explain briefly what you kept and why.

Name the new system **"Sebastian's Blog . Design System"** and keep it separate from the Alsysta one.

## About the blog

- **Who writes it:** I'm a software engineer with 12+ years of experience, moving into quant engineering. I'm also studying a degree in mathematics and statistics.
- **What it is:** my study notes, written in public: mathematics, statistics and probability, and quantitative finance.
- **Who reads it:** mainly me, as notes I'll come back to. Then recruiters, quants and engineers who want to see what I'm learning.
- **Language:** English.

## The feel I want

- **Minimalist and easy to read.** Reading long technical posts should be comfortable, including on a phone.
- **Fresh, not boring.** It should feel personal and alive, not like a default template or an academic paper. Get there with a few deliberate choices (a distinctive font pairing, one accent color, well-designed details) rather than decoration.
- **Calm and honest.** I'm learning, not selling anything: no marketing-site look, no hype.

## Design system: what it must define

1. **Colors**, as named tokens, for **light and dark mode**: background, surface, text (primary, secondary, muted), borders, accent, link, code background, and a few colors for charts.
   - Check contrast: body text must meet WCAG AA in both modes.
2. **Typography:**
   - A body font for long reading, a heading font (can be the same family), and a monospace font for code. Prefer free fonts (e.g. Google Fonts).
   - The body font must sit well next to math, which is rendered with **KaTeX** (a Computer Modern style font).
   - A type scale, line heights, and a reading width of about 65–75 characters per line.
3. **Spacing and layout:** a spacing scale, page widths and breakpoints.
4. **Icons:** one simple, consistent icon set (e.g. Lucide). I'll need at least: RSS, LinkedIn, X, GitHub, email, tag, calendar, arrow/link, sun/moon (theme toggle).
5. **Logo usage:** how the Alsysta logo and my name appear together in the header, plus a favicon.
6. **Small components:** links, buttons, tags/chips, blockquote, callout boxes (note, warning, "key idea"), tables, code blocks, horizontal rule.

## Screens to design

Use realistic content, not lorem ipsum. A sample post is below.

1. **Home:** short intro about me and the quant path, then the latest posts.
2. **Post list:** all posts, newest first, with date and tags. Most posts won't have a cover image, so the list must look good without images.
3. **Post page:** the most important screen. It must handle headings, inline and display math, code blocks, tables, a references section, the date and tags. Optional: a table of contents for long posts.
4. **Tag page:** posts for one tag, e.g. "statistics".
5. **About:** my background and why I'm switching to quant.
6. **Mobile versions** of the post list and post page.

## Sample content for the post page

Title: **Standard deviation, step by step**. Tags: statistics. It contains:

- a short intro in first person
- five numbered steps, each with display math, such as
  `s = √( (1 / (n − 1)) Σ (xᵢ − x̄)² )`
- a table with 5 rows (return, deviation, squared deviation) and a totals row
- a short Python code block
- a "Why it matters for quant work" section
- a References section

## Technical constraints (for the hand-off)

- The site is built with **Astro**, fully static, with **plain CSS**: no Tailwind, no component library, minimal JavaScript.
- Please deliver the design system as **CSS custom properties** (`:root { --color-bg: … }`, with a dark mode version), so it can go straight into `src/styles/global.css`.
- Icons as SVG.
