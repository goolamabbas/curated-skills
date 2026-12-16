# Understanding Decision Models

A friend wants a beginner’s tutorial they can finish **without installing anything**. Would you send them this one?

> **A.** “If you prefer to work locally, install the editor. Otherwise, open our online workspace and complete all six lessons there.”

I’d put it on the shortlist. A search that ruled out every page containing the word “install” would have thrown away exactly the kind of tutorial I wanted.

Now imagine looking through ten years of bookmarks. I’d probably send my friend one of the three tutorials I could remember. What would I find if I could afford to check every one?

That’s what fascinated me when I came across Jev, a model designed to make decisions. Programmers were already using general-purpose AI models to judge things like this. Here was a whole category of models specialising in the part of the job I’d repeat hundreds of times.

For my bookmarks, I can give a **decision model** a page, a question and a few possible answers. It can score those answers directly. My software still needs a rule for what to do with them.

## What would you do with the answer?

Here are two more imaginary tutorials. Which one would you give up on?

> **B.** “Try the first lesson in your browser. Before starting lesson two, install the desktop editor.”

> **C.** “All six lessons include a working example. See our setup guide before you begin.”

I’d drop B. I’d open the setup guide for C.

Ask “Does this page establish that I can finish without installing anything?” and **both answers are no**. Even if the model gets both right, my software still can’t tell which link is worth following.

So I’d give the model three choices — *installation optional or unnecessary*, *installation required*, *can’t tell from this text*. Now the software can shortlist A, skip B and look for the missing instructions for C.

I’d keep the source text. If the tool can pick out an exact passage, I can check it in context. The words “before starting lesson two” tell me where my friend would get stuck. They don’t tell me how the model arrived at its answer.

There’s still a lovely judgment left for me. Which of these tutorials would my friend actually enjoy?

## If you already get reliable JSON

If your general-purpose model already returns the right choice in JSON, your software can act on it today. So what might change? In the chart comparison below, one model generated a short JSON reply. The decision model scored the choices without generating any reply text. Both gave us usable answers. The difference we noticed was how long we waited.

Suppose your prompt says “Read these tutorials, pick the ones that need no installation and write a short note to my friend explaining where to start.” How much of that work needs a writer?

A tool fetches the pages. Ordinary code removes duplicate links and flags pages that failed to load. A model interprets the instructions on each page. You read the best candidates. Only then does anyone need to write the note.

The part that repeats hundreds of times is the judgment. That’s where I’d compare a decision model with what I already use. If the current approach handles the volume comfortably and gets the difficult cases right, I’d keep it. For three links, I’d just read them.

## What could you check while there’s still time to act?

Imagine rehearsing a presentation. If you say something that contradicts a chart, could your recording app flag it while the slide is still on screen?

In a [recorded comparison](https://github.com/goolamabbas/curated-skills/blob/main/examples/gemini-decision-smoke/slides-direct.json), we paired eight charts with synthetic narration. Gemini Decision 2 and Gemini 4 Neon at two settings matched every expected answer in all three rounds.

What caught my eye was the wait. The median model call took **under a second for Decision 2 and about five seconds for either Neon setting**. Five seconds later I might be on the next slide. We haven’t measured the whole app, and eight examples tell us little about how often it would interrupt me by mistake.

## Where would the evidence come from?

- **I have the tutorial text.** [Perplexity Decisions](https://goolamabbas.github.io/curated-skills/skills/pplx-decision/) shows how to choose an answer and how to find exact words in the source.
- **I need to see or hear it.** [Gemini Decisions](https://goolamabbas.github.io/curated-skills/skills/gemini-decision/) lets you judge a spoken claim against a chart yourself.

Remember tutorial C? If the setup guide is one click away, I’d open it. If I had hundreds of tutorials like C, I’d have two more questions.

- **Could the search itself check for a browser option?** [Exa Decisions](https://goolamabbas.github.io/curated-skills/skills/exa-decision/) shows how a search can return one answer to a question using evidence from several results. You still need to check which page supports the answer and whether it’s about the right tutorial.
- **How much of the investigation should I hand over?** [Who does the thinking?](https://goolamabbas.github.io/separate-intelligence-and-search/guide/#who-does-the-thinking) explores who finds the pages, who evaluates them and what you might want to check yourself.

## Try it on something you usually skip

Think of a time you checked the first few items on a list and left the rest untouched. Take ten old examples, a pencil and a few minutes. You can do this without changing your app or paying for a model call.

1. **Name the action.** Finish the sentence “If I knew … about each item, I would …” If every answer leads to the same action, pick a different question.
2. **Cover up what you learned later.** Using only what the software could see at the time, write down your answer and underline the evidence. Where you can’t decide, name the missing piece. If you keep needing the same document, start by getting it.
3. **Look for the mistake you’d most regret.** For my friend, I’d check every shortlisted tutorial for a required download halfway through. I’d also sample the rejects. Otherwise I’d never discover how many good tutorials I lost because they mentioned an optional installation.

If you later compare models, set aside fresh examples, judge them by hand and give each model the same material. Count each kind of mistake separately. Include the time and money spent fetching evidence and reviewing uncertain answers. Compare that total with how you handle the job today.

Sometimes the exercise settles the design on its own. If you have prices and quantities, calculate the total in code. If you’re trying to discover a better way to teach your friend, leave room to explore ideas you haven’t thought of yet. A list of choices can quietly rule them out.

## Would you list this event?

You’re putting together a calendar of free events. A listing says “Registration required.” What would you do next?

<details>
<summary>Here’s what I’d do</summary>
<p>I’d open the registration page. “Required” tells me I have to sign up. It tells me nothing about the price.</p>
<p>If I were building the calendar, I’d want a list of events still waiting for a price check. Otherwise, every free event with an incomplete listing could quietly disappear.</p>
</details>

What’s one check you usually skip that you’d like to do every time?
