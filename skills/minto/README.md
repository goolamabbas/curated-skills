# Minto

Turn a rambling draft, memo, or raw idea into an argument a busy reader can follow in seconds: a direct answer up front, grouped proof underneath, and missing assumptions flagged before you hit send.

Minto shines when all the facts are on the page, but the main takeaway is buried at the bottom, paragraphs wander in chronological order, or a proposal lists points without proving why they justify the decision.

## When to use it

- Tighten a proposal, executive memo, status email, customer announcement, or slide storyline.
- Spot logical gaps between a recommendation and its supporting evidence.
- Shape a half-formed idea into a provisional outline without letting the AI invent your position.

For quick spelling fixes, summaries, or pure tone tweaks, ask your AI directly. Minto audits and rebuilds your argument; it does not browse or fact-check claims unless you ask.

## Choose the result you want

| Request | What you get back |
| --- | --- |
| Review or audit a draft | Structural diagnosis and specific move/cut/strengthen recommendations. |
| Improve, revise, or rewrite a draft | Diagnosis plus the complete revised text within your voice and length limits. |
| Develop an idea | A proposed answer and outline, with assumptions and evidence gaps called out. |
| Request a visual pyramid | An optional visual diagram alongside the same underlying argument analysis. |

## Before and after

Single observed run on **29 November 2026** (`n = 1`) using the `minto` skill on a realistic workplace email draft (fictional company details).

### Before

**Subject:** Thoughts on the Q1 website refresh

Hey Maya — wanted to share a few notes before Monday's planning meeting. Over the past couple of weeks I've been talking to the customer support team and looking at our sign-up numbers. The agency quote for the full marketing site redesign came back at $18,000 and six weeks of work, which is more than we expected. Meanwhile, support logged 64 tickets last month from new customers who got stuck on the billing-details screen during sign-up, and our analytics show about a third of people who start sign-up drop off on that exact step. Sam thinks we could simplify that form and add clearer error messages in about four days of work. We also haven't checked yet whether the agency quote includes mobile layouts. Anyway, I've been going back and forth on this, and I think maybe we should hold off on the full redesign for a month and fix the sign-up screen first to see if conversions improve before we commit the $18,000. Let me know what you think!

### After

**Subject:** Q1 website refresh: pause redesign to fix sign-up first?

Hey Maya —

Ahead of Monday's planning meeting, I recommend we hold off on the full marketing site redesign for a month and fix our sign-up billing-details screen first. That way, we can see if conversions improve before committing $18,000.

Two things are driving this recommendation:

- **The sign-up screen is a clear bottleneck with a quick fix.** Last month, support logged 64 tickets from new customers stuck on the billing-details step, and our analytics show about a third of people who start sign-up drop off on that exact screen. Sam thinks we can simplify the form and add clearer error messages in about four days of work.
- **The full redesign is a bigger commitment with an open scope question.** The agency quote came back higher than we expected at $18,000 and six weeks of work, and we haven't checked yet whether that includes mobile layouts.

I'd love your take on this before Monday—especially whether you're comfortable pausing the redesign while we test the sign-up fix and clarify the agency's mobile scope.

### What changed

- **Recommendation moved to Sentence 1:** Cut chronological throat-clearing (*"Over the past couple of weeks..."*) and heavy hedging (*"I think maybe..."*) so Maya sees the decision immediately.
- **Two conclusion-led branches instead of a wall of facts:** Grouped the 64 tickets, drop-off rate, and four-day fix together, paired against the $18,000 quote and unverified mobile scope.
- **Evidence boundaries kept intact:** Kept Sam's four-day estimate conditional, preserved *"see if conversions improve,"* added no new facts or numbers, and tied the closing question directly to Monday's decision.

## Copyable examples

### Review without rewriting

```text
Use the minto skill to review this proposal for a nontechnical founder.
The decision is whether to fund a two-week pilot.
Identify the main structural issue and explain which paragraphs to move,
cut, or strengthen. Give recommendations only; do not rewrite it yet.

[paste draft]
```

### Tighten an executive email

```text
Use the minto skill to improve this email for my leadership team.
Keep my plain voice, keep it under 180 words, and preserve any uncertain numbers
as conditional. Return the diagnosis and the complete revised email.

[paste draft]
```

### Shape a raw idea

```text
Use the minto skill to develop this idea into a short memo:
We should try a paid pilot before building the full product.
The reader is my cofounder. Our budget is limited and demand is uncertain.
Propose an argument and identify what evidence we still need.
```

## Install this skill

- **Point-and-click ZIP upload (Claude Web, Desktop, or Cowork):** Works on Claude plans that support custom skill uploads (check Anthropic's current plan availability). First turn on **Settings → Capabilities → Create and edit files** (or organization settings on Team/Enterprise plans), download [`minto.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/minto.zip), then upload it in **Customize → Skills → + Create skill → Upload a skill**.
- **Any app or agent with local file access** (OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Google Antigravity, Grok Build (formerly Cursor), Droid, etc.): Paste this prompt:

```text
Install the minto skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

See the [full installation steps](https://goolamabbas.github.io/curated-skills/#installation) for manual folder paths and CLI commands.

## How to get a better result

Tell your AI who is reading the piece, what decision it needs to enable, and any length, voice, or format constraints. Point out which facts are provisional.

Minto checks whether every supporting bullet actually justifies the claim above it and whether sibling points belong at the same level. It uses classic Situation → Complication → Question (SCQ) framing only when it clarifies the opener, keeps conditional answers honest, and leaves already-strong drafts mostly intact.

## What to expect

A concise structured diagnosis (main flaw, proposed pyramid, suggested opener, and prioritized edits), followed by the complete revised text whenever you ask for an improvement or rewrite. Visual output is optional; the agent reads [visual guidance](references/visual-output.md) only if you ask for a diagram.

## Origin and adaptations

Adapted from [Ole Lehmann's Minto skill](https://github.com/olelehmann1337/claude-skills/blob/main/skills/minto/SKILL.md) with permission to publish under MIT.

Based on Barbara Minto's Pyramid Principle ([Minto's concept](https://www.barbaraminto.com/concept)). This is an independent practical adaptation, not an official Minto publication.

This version replaces rigid branch counts and mandatory HTML with flexible structure and optional visuals, preserves justified uncertainty, separates proposed claims from the author's position, preserves the writer's concrete examples and distinctive phrasing when restructuring rough notes or drafts (inspired in part by [Paweł Huryn](https://x.com/PawelHuryn)'s [`work-humanizer` skill](https://github.com/phuryn/product-engineering/tree/main/work-humanizer/skills/work-humanizer), MIT), and makes rewrite requests end with a complete finished draft.

## License

[MIT](LICENSE). Keep the license notice with copies of this skill.

[Read the agent instructions (SKILL.md)](SKILL.md) · [Back to all skills](https://goolamabbas.github.io/curated-skills/#skills)
