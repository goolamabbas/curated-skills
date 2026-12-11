# Xray

Look past a news headline by asking what actually changed, who benefits, and what could happen next—anchored on two rules that keep analysis honest: **benefiting is not causing**, and **truth is separate from placement**.

Xray separates a persuasive narrative from the evidence supporting it without assuming a conspiracy. Sometimes the best explanation is an ordinary business move, an honest mistake, or a story that simply lacks enough proof to judge yet. Xray compares competing explanations so you can make up your own mind.

## When to use it

Reach for Xray on a public announcement, policy shift, company story, or viral media narrative when a headline invites a strong jump to conclusions.

For a quick summary or a simple fact check, ask your AI directly. Xray is not for medical X-rays or speculating about private personal disputes.

## Two distinctions that keep analysis honest

**Benefiting is not causing.** A rival gaining from bad news does not mean they planted the story. Xray separates who gains from actual evidence of influence, intent, or control.

**Truth is separate from placement.** A true announcement can still be pushed through a coordinated PR campaign, and a false rumor can go viral without anyone orchestrating it.

When relevant, Xray scores those two questions separately:

| Question | Ratings | What it means |
| --- | --- | --- |
| Are the core claims supported? | VERIFIED, PARTIALLY VERIFIED, UNVERIFIED, CONTRADICTED | Applies to specific claims. Unverified does not mean false. |
| Is deliberate seeding or coordination established? | NOT ESTABLISHED, POSSIBLE, SUPPORTED | POSSIBLE requires concrete suggestive evidence; SUPPORTED requires specific proof. |

Convenient timing, anonymous sources, outrage, or similar headlines across outlets do not prove coordination on their own (wire syndication, embargoes, and shared press releases often explain them).

## Pick a mode

| Mode | Best for |
| --- | --- |
| Default (`xray`) | What changed, who benefits, and the best-supported explanation, pulling in extra lenses only when useful. |
| `quick take` | A brief read on the event, key beneficiaries, and the strongest alternative explanation. |
| `predict` | Checkable forecasts or conditional scenarios grounded in incentives. |
| `is this planted` | Assessing factual claims separately from evidence of deliberate coordination. |

Modes guide focus rather than forcing a rigid template. Anything unassessed stays omitted or labeled `NOT ASSESSED`.

## Sample output (illustrative)

> **Input:** Viral headline claiming a major cloud vendor's sudden price change proves it is squeezing out a specific startup rival right before that rival's funding round.
>
> - **What materially changed (FACT):** Vendor published a new egress tier taking effect next quarter; no contract terms mention any named rival.
> - **Who benefits vs. who caused it (INFERENCE):** Larger enterprise accounts on annual commits avoid the hike while high-egress startups pay more; benefiting from a pricing shift does not establish it was targeted at one rival's fundraise.
> - **Best-supported explanation vs. alternative:** Routine margin recovery aligned with fiscal-year pricing updates is the strongest ordinary explanation. Targeted timing remains an unproven inference unless internal memos or selective contract waivers surface.
> - **Ratings:** **Verification:** `PARTIALLY VERIFIED` (the price change is real; the motive is unproven) · **Placement:** `NOT ESTABLISHED` (same-day trade coverage traces back to one press release and syndicated rewrites).

## Copyable examples

Paste the full article text if your AI cannot open URLs or the source is paywalled.

### Understand a story

```text
Use the xray skill on this public announcement: [URL or full text].
What materially changed, who benefits, and which explanation is best supported?
Consider the strongest ordinary explanation and show what remains uncertain.
```

### Get a quick take from pasted text

```text
Use the xray skill for a quick take on the article below.
Use only the supplied text; do not browse. Keep it under 250 words.
Make clear which conclusions would need external verification.

[paste article]
```

### Check whether a story looks coordinated

```text
Use the xray skill to assess whether this story was deliberately planted:
[URL or full text]
Assess the factual claims separately from coordination of coverage.
Compare the coordination explanation with syndication or a shared source.
```

### Make checkable predictions

```text
Use the xray skill in predict mode on this announcement: [URL or full text].
Focus on what could happen before [milestone or date, e.g., next earnings call or 90 days].
Give observable outcomes, deadlines, key conditions, and what would weaken
the leading explanation. If no defensible forecast follows, say so.
```

## Install this skill

- **Point-and-click ZIP upload (Claude Web, Desktop, or Cowork):** Works on Claude plans that support custom skill uploads (check Anthropic's current plan availability). First turn on **Settings → Capabilities → Create and edit files** (or organization settings on Team/Enterprise plans), download [`xray.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/xray.zip), then upload it in **Customize → Skills → + Create skill → Upload a skill**.
- **Any app or agent with local file access** (OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Google Antigravity, Grok Build (formerly Cursor), Droid, etc.): Paste this prompt:

```text
Install the xray skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

See the [full installation steps](https://goolamabbas.github.io/curated-skills/#installation) for manual folder paths and CLI commands.

## Pair Xray with stronger search (optional)

Xray works on pasted text alone (great for `quick take` mode), and gets noticeably sharper when your AI can search primary filings, official statements, and independent reporting on its own.

Built-in chat search handles basic lookups, while external search connectors (such as Parallel, Exa, or Keenable via hosted MCP) often surface primary records and independent coverage that built-in search misses. For 5-minute hosted MCP setups across Claude, Codex, OpenCode, Command Code, and other MCP apps (plus the optional [multi-provider-research skill](https://github.com/goolamabbas/multi-provider-research) that helps your assistant pick search providers automatically), see the companion guide [Keep Your AI. Upgrade How It Searches.](https://goolamabbas.github.io/separate-intelligence-and-search/).

## How to get a sharper result

Paste the actual article or announcement (not just a headline), its date if you have it, and the question you care about. A headline alone is enough to raise good questions, not to prove hidden motives.

Xray reports access gaps clearly when browsing is unavailable or restricted, and treats reprints of one source as a single source rather than independent confirmation.

For deeper strategic or power-shift analysis, the agent loads [strategic guidance](references/strategic-analysis.md) only when needed.

## Origin and adaptations

Adapted from [Alex Prompter's /xray prompt](https://x.com/alex_prompter/status/2097339435260272829) with permission to publish under MIT.

This adaptation separates factual verification from placement, beneficiaries from instigators, and evidence from inference. It welcomes ordinary explanations, keeps forecasts conditional, and reports browsing limits honestly. Use it as an aid to judgment, not proof of coordination.

## License

[MIT](LICENSE). Keep the license notice with copies of this skill.

[Read the agent instructions (SKILL.md)](SKILL.md) · [Back to all skills](https://goolamabbas.github.io/curated-skills/#skills)
