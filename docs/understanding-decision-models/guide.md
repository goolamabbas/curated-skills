# Understanding Decision Models

How many of the links in your bookmarks would you still recommend to a beginner?

You could probably pick three good ones from memory. Now imagine a friend asks for a guide they can follow **without installing anything**. Somewhere in your hundreds of saved links there might be a wonderful tutorial that runs entirely in a browser. Would you open every one to find it?

When I came across Jev, I started thinking about jobs like this. I already knew programmers were asking general-purpose AI models to make decisions. They could get back a tidy answer in JSON, the format their software expected, and use it to decide what happened next. Here was a whole category of models designed to make those judgments. What else could I now afford to check?

A **decision model** takes a question and evidence and returns a judgment your software can use. For your bookmarks, the question might be “Does this tutorial say someone can finish it without installing anything on their own computer?” Ask it once per tutorial and you could give your friend a shortlist that includes the good ones you’d forgotten.

## What would you do with the answer?

Imagine you’ve collected the text of three tutorials. Here’s how I’d sort them by hand.

> **A.** “If you prefer to work locally, install the editor. Otherwise, open our online workspace and complete all six lessons there.”

**Shortlist it.** A search for the word “install” might have knocked out exactly the tutorial you wanted.

> **B.** “Try the first lesson in your browser. Before starting lesson two, install the desktop editor.”

**Set it aside.** Your friend would get a pleasant ten minutes and then hit a wall.

> **C.** “All six lessons include a working example. See our setup guide before you begin.”

**Get the setup guide.** You’ve learned where to look next. You still don’t know what your friend will need to install.

Ask “Does this page establish that I can finish without installing anything?” and B and C might both get low scores. Even a perfectly accurate “no” to that question would leave you wondering which page to investigate.

Work backwards from the actions. Give the model three choices — *installation optional or unnecessary*, *installation required*, *can’t tell from this text*. Ask for the exact passage behind the choice so you can check it quickly. If there’s no relevant passage, leave that field empty.

Now your software can put A in front of you, skip B and look for another page for C. It can also show you which links it couldn’t open. A failed download tells you something about your software’s access and nothing about the tutorial.

There’s still a lovely judgment left for you. Which of these tutorials would your friend actually enjoy?

## If you already get reliable JSON

You may already have all three choices in your app. Keep them. They give you a way to compare two approaches on exactly the same job.

Suppose your current prompt says “Read these tutorials, pick the ones that need no installation and write a short note to my friend explaining where to start.” How much of that work needs a writer?

A tool fetches the pages. Ordinary code removes duplicate links and counts the lessons if they’re numbered in a list. A model interprets the instructions on each page. You read the best candidates. Only then does anyone need to write the note.

The part that repeats hundreds of times is the judgment. That’s where I’d try a decision model first. I’d keep the current approach if it already handles the volume comfortably and gets the difficult cases right. For three links, I’d just read them.

## What could you check while there’s still time to act?

Think of someone rehearsing a presentation. If they say something that contradicts a chart, could the recording app flag it while the slide is still on screen?

In a [recorded comparison](https://github.com/goolamabbas/curated-skills/blob/main/examples/gemini-decision-smoke/slides-direct.json), we gave Gemini Decision 2 and Gemini 4 Neon the same eight charts paired with synthetic narration. We tried two settings for Neon and ran each comparison three times. Neon returned structured JSON. Decision 2 gave a probability for each choice. **All three matched every expected answer.**

What caught my eye was the wait. The median response took 0.86 seconds for Decision 2, 4.88 seconds for Neon Low and 5.45 seconds for Neon High. That’s time for the model call alone. It makes me curious enough to try a live rehearsal. Eight examples repeated three times still tell us very little about how often the app would interrupt a speaker by mistake.

## Where would the evidence come from?

- **You have the text.** [Perplexity Decisions](https://goolamabbas.github.io/curated-skills/skills/pplx-decision/) shows how to choose among answers and locate exact passages, useful for checking those installation instructions.
- **You need to see or hear the evidence.** [Gemini Decisions](https://goolamabbas.github.io/curated-skills/skills/gemini-decision/) lets you try judging the narrated charts yourself.
- **You’re still searching.** [Exa Decisions](https://goolamabbas.github.io/curated-skills/skills/exa-decision/) shows how to ask a question about each result as part of the search. You could use it to look for setup pages that explicitly describe a browser option.

These are starting points. If you’re deciding how much of the search and investigation to hand over, [Who does the thinking?](https://goolamabbas.github.io/separate-intelligence-and-search/guide/#who-does-the-thinking) takes up that question.

## Try it on something you usually skip

Think of a time you checked the first few items on a list and left the rest untouched. Take ten old examples, a pencil and a few minutes. You can do this without changing your app or paying for a model call.

1. **Name the action.** Finish the sentence “If I knew ___ about each item, I would ___.” If every answer leads to the same action, pick a different question.
2. **Cover up what you learned later.** Using only what the software could see at the time, write down your answer and underline the evidence. Where you can’t decide, name the missing piece. If you keep needing the same document, start by getting it.
3. **Look for the mistake you’d most regret.** For my friend, I’d check every shortlisted tutorial for a required download halfway through. I’d also sample the rejects. Otherwise I’d never discover how many good tutorials I lost because they mentioned an optional installation.

If you later compare models, set aside fresh examples, judge them by hand and give each model the same material. Count each kind of mistake separately. Include the time and money spent fetching evidence and reviewing uncertain answers. Compare that total with how you handle the job today.

Sometimes the exercise settles the design on its own. If you have prices and quantities, calculate the total in code. If you’re trying to discover a better way to teach your friend, leave room to explore ideas you haven’t thought of yet. A list of choices can quietly rule them out.

One last test. You’re making a calendar of free events. A listing says “Registration required.” Does it belong on the calendar?

I’d open the registration page. “Required” tells me I have to sign up. It tells me nothing about the price.
