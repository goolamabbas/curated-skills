# AGENTS.md Author

Why does your AI have to keep learning the same thing?

I want to shorten a sentence on the Curated Skills homepage. I know exactly which file to change. Tomorrow, when I open a fresh chat, how will my coding assistant know?

An `AGENTS.md` file is a place to leave instructions for the next assistant working on your project. When you move part of a page into a new file, it’s easy to forget to update those instructions.

<section class="aa-demo">

<small>Try it · A miniature version of this site</small>

## Which file would you change?

We made a small copy of an earlier version of this site. It has two descriptions of a skill we’ve since retired, Cold-Eyes Audit. One appears on the homepage and the other in a separate catalogue. Here’s the homepage card.

<div class="aa-card">
<strong>Cold-Eyes Audit</strong>
<p>The assistant that helped write your draft knows what you meant. Give it to a fresh chat and see where a newcomer gets lost.</p>
</div>

I’d like to change only the homepage card. The new description should say **“See what a new reader takes away from your draft.”**

Our `AGENTS.md` says “Homepage layout and skill cards live in `site/build.mjs`.” But a search for “Cold-Eyes Audit” turns up two descriptions. Compare the words in each file with the card above.

<div class="aa-files">
<div><code>site/build.mjs</code><p>Read the email we left out of a guide and see what a fresh reader taught us about our own writing.</p></div>
<div><code>site/home.mjs</code><p>The assistant that helped write your draft knows what you meant. Give it to a fresh chat and see where a newcomer gets lost.</p></div>
</div>

<!-- file-choice -->

<details class="aa-fallback">
<summary>What happens if you change site/build.mjs?</summary>

The catalogue gets the new sentence. The homepage still shows the original description. The file that puts the site together gets the card from somewhere else.

</details>
<details class="aa-fallback">
<summary>What happens if you change site/home.mjs?</summary>

The new sentence appears on the homepage. The catalogue keeps its own description. That’s the change I wanted.

</details>

</section>

## What should the next assistant know?

Both files mention Cold-Eyes Audit. The difference is where the words end up. `site/build.mjs` writes the catalogue and puts the homepage together. It takes the homepage cards from `site/home.mjs`.

I’d correct the part that sends the assistant to the wrong file. I’d keep the warning about `_site/`. That folder holds the finished pages, so any changes made there would disappear the next time we build the site.

<div class="aa-rule">

<small>Before · AGENTS.md</small>

Homepage layout and skill cards live in `site/build.mjs`. Never edit `_site/` directly.

</div>
<div class="aa-rule aa-new">

<small>After · AGENTS.md</small>

To change a homepage card, edit `site/home.mjs`. The skill descriptions in `site/build.mjs` go to the catalogue. Never edit `_site/` directly.

</div>

**AGENTS.md Author** is a skill you can give your coding assistant. Ask it to check the project instructions against the files that actually produce the page. Here, it can trace the card back to its source and suggest a correction you can review.

## Could the assistant find the card on its own?

We asked Claude Code to shorten the description on the Cold-Eyes Audit card in two fresh chats. We gave it the same new sentence both times.

**We limited the tools it could use.** Claude Code could open a file by name, but it couldn’t list the files in a folder or search the project. Without a clue about where to look, it had to guess filenames.

In one copy of the project there was no `AGENTS.md`. In the other, we asked Claude Code to read the corrected instructions first.

After each edit, we rebuilt the site. Both times the homepage showed the new sentence and the catalogue stayed the same. **How much looking around did it take to get there?**

<figure class="aa-reads">
<figcaption>Each square is one attempt to read a file or folder, including guesses that led nowhere.</figcaption>
<div class="aa-comparison">
<div><span>Without AGENTS.md</span><b>35</b> read attempts<div class="aa-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
<div><span>With AGENTS.md</span><b>3</b> read attempts<div class="aa-dots" aria-hidden="true"><i></i><i></i><i></i></div></div>
</div>
</figure>

Without the instructions, Claude Code tried names like `build.py` and `index.html`. Neither existed. With the instructions, its three reads were `AGENTS.md` itself, `site/home.mjs` for the card and `site/build.mjs` for the catalogue.

We tried each version once. An assistant with a search tool might have found the card much sooner. What mattered here was that the corrected instruction gave Claude Code a place to start.

<span id="when-would-you-leave-the-instructions-alone"></span>

## Does every mistake need a new rule?

Imagine your assistant has just changed the description of the Cold-Eyes Audit card.

Before publishing, it follows an existing instruction in your `AGENTS.md` file.

<div class="aa-rule aa-new">

Check how the homepage looks on both desktop and mobile.

</div>

During that check, the assistant discovers that the last few words of the new description are cut off on a phone. It fixes the layout, checks both versions again and confirms that the entire description is visible.

Would you now add another instruction to `AGENTS.md` saying, “Make sure the text fits inside every card”?

I wouldn’t. The existing instruction did exactly what it was supposed to do.

Before adding a new rule, ask yourself **what would the assistant have done differently if that rule had been there yesterday?**

## Try it on your project

What does your assistant keep having to rediscover? Open your project in your coding assistant. Add your own example to the end of the review prompt below.

<details id="install-this-skill">
<summary>Need to install AGENTS.md Author first?</summary>

[See the installation options](https://goolamabbas.github.io/curated-skills/install.html) or give this prompt to your coding assistant.

```text
Install the agents-md-author skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

</details>

```text
Use the agents-md-author skill to review one thing I keep explaining. Check the relevant project files and any existing instructions. Would a future assistant know what to do? Show me the smallest change you’d recommend, if any, and why. Leave all files unchanged.

Here’s what I keep explaining:
```

If the assistant suggests a change, read just the lines it wants to put in the file. Would you be comfortable giving those instructions to every new assistant? For example, telling it where to edit a card doesn’t give it permission to publish the site.

<details>
<summary>Starting with a blank file or cleaning up a long one?</summary>

### Draft a first file

```text
Use the agents-md-author skill to draft an AGENTS.md for this project. Find the choices a new assistant could easily get wrong. Verify any commands and paths against the project. Show me the draft here and list unresolved questions separately. Don’t change any files.
```

### Review an existing file

```text
Use the agents-md-author skill to audit AGENTS.md. Which rules would you keep, tighten, merge, move or drop? Show me the evidence for each proposed change. Preserve approval requirements and flag conflicts with other instructions. Don’t edit anything yet.
```

Keep the decisions a new assistant faces regularly in the file. A long procedure can stay in the project documentation with a short instruction about when to read it. Yesterday’s progress can stay in your notes.

</details>

## Did your instructions make a difference?

If you’re happy with the proposed wording, save it in `AGENTS.md` in a private copy of your project. Open a fresh chat in that copy. Give your assistant a similar task and leave out the detail you usually have to explain.

On our current homepage, I’d try the Minto card next. Here’s the whole request I’d send.

<div class="aa-request">

Change the description on the Minto homepage card to “Put your proposal first, then give your reasons and the facts behind them.” Leave the catalogue alone. Show me a private preview.

</div>

I’ve left out the file name. If your app shows which files the assistant opens, watch where it starts. Then check the preview and the catalogue. Did the new sentence appear only where I wanted it?

If the assistant still has to hunt around, ask it to read `AGENTS.md` and tell you where it would look. If it can now point straight to the right file, the wording may already be clear. I’d check whether the app gave it the instructions in the first place.

**Can you ask for the edit now without explaining where to make it?**

<details>
<summary>About this skill and its origins</summary>

AGENTS.md Author is an original skill maintained by Yusuf Goolamabbas. Its approach to pruning instructions, checking how they reach assistants and learning from completed tasks draws on [Paweł Huryn](https://x.com/PawelHuryn)’s [agent-instructions](https://github.com/phuryn/product-engineering/tree/main/agent-harness/skills/agent-instructions) and [retro](https://github.com/phuryn/product-engineering/tree/main/agent-harness/skills/retro) skills (MIT).

</details>

[Read the skill instructions](SKILL.md) · [MIT licence](LICENSE)
