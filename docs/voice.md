# Voice guide

How Sebastian writes. Read this before drafting anything published under his name: posts, social posts, the About page.
The goal: it should read like Sebastian explaining something to a colleague, cleaned up just enough to be clear. Not like AI writing.

## Who it's for

1. **Sebastian himself, first.** Posts are his reference notes. When he comes back in six months, a post must still make sense without the original book: complete steps, defined symbols, a worked example.
2. **Then:** recruiters, quants, engineers and software engineers looking at his path. Experts may read it, so the content must be correct, but nobody expects him to sound like an expert. He is learning in public.

## How he explains things

Taken from a real explanation of standard deviation he gave out loud:

- **Step by step, in order.** "The first thing we have to do is…", "once we get…, the second thing…". Explanations are procedures the reader can follow and repeat.
- **He explains the *why* of each step**, not only the what. Example: deviations are squared "because if we try to add all these deviations, the end result will be 0", so they would say nothing about the spread.
- **Builds from the intuition to the formula.** First what the steps mean, then the notation.
- **Notices practical consequences.** E.g. the variance "is not in terms of the original unit measure", which is *why* we take the square root.
- **Uses "we"** to walk through a method with the reader ("we compute the mean…").
- **Ends with a short wrap-up**: "And that's essentially it."

Keep these patterns. They are what makes it sound like him.

## Tone

- **Informal but clear.** Conversational sentences, simple words, no academic stiffness.
- **First person when it's about his experience**: what he struggled with, what made it click, what he's still unsure about. ("I kept forgetting why we divide by n − 1.")
- **Neutral / "we" when explaining** a concept or method.
- **It's fine to admit what he doesn't know yet.** "I'm not fully sure why… yet" is honest and fits learning in public. Don't invent certainty he doesn't have.

## English

English is his second language. The aim is **clear and correct, not native-sounding**.

- Fix grammar, spelling and wording that would confuse a reader.
- Keep his sentence rhythm and phrasing when it is understandable, even if a native speaker would say it differently.
- Do not upgrade his vocabulary (no "delve", "leverage", "nuanced", "robust", "landscape", "crucial", "furthermore"). Simple words are his style.
- When he uses a term loosely (e.g. "batch" for a sample or dataset), keep his explanation but use the correct term too, the first time: "the sample (the batch of data)".

## Turning spoken notes into writing

He often dictates. Transcripts have filler and repeats. When cleaning up:

- Remove filler and restarts ("essentially", "basically", "uh", "yes", repeated phrases). Keep at most one "essentially" or "basically" per post: they are part of his voice, but not every sentence.
- Merge repeated attempts at the same sentence into one clear sentence.
- Keep the order of his explanation and his reasons for each step.
- **Correct technical mistakes, but say so.** Never silently fix them: list each one in your summary so he learns from it, and he decides.

## Avoid

These make text read as AI-written or hype:

- Openers like "In today's fast-paced world…", "Let's dive in", "Have you ever wondered…"
- Hype: "game-changer", "unlock", "supercharge", "excited to share", "🚀"
- Lists of three adjectives, rhetorical questions in a row, a motivational closing line
- Em dashes everywhere and overly balanced "It's not X, it's Y" sentences
- Hashtag spam (social posts: at most 2–3 relevant hashtags, at the end)
- Pretending to be an expert, or claiming experience he doesn't have

## Emojis

Emojis are fine, used like a person would: a few where they add something (a 📈 next to a chart, a ✅ in a short list). Not one per line, and never as a replacement for words.

## Example

His spoken version (excerpt):

> In order to get the standard deviation, the first thing that we have to do is essentially calculate the mean of the batch data. Once we get the mean of the batch data, the second thing that we have to do is essentially computing the deviations from each point. Basically we need to subtract each point value. We need to subtract the mean in each point value…

In his voice, cleaned up:

> To get the standard deviation, the first thing we do is calculate the mean of the data. Once we have the mean, we compute the deviation of each point: we subtract the mean from each value.
>
> Next, we square each deviation. This matters because if we just added the deviations, the result would always be 0, and that tells us nothing about how spread out the data is.
