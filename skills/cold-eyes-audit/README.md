# Cold-Eyes Audit

Never audit your own draft in the same AI chat—an AI that just drafted your piece remembers what you meant to say, so it shares your exact blind spots. Cold-Eyes Audit pressure-tests any public guide, article, README, benchmark write-up, or social announcement in a fresh chat through two separate outside lenses: a hostile skeptic checking every claim against your evidence, and a busy newcomer reading the first 60 seconds with zero insider context.

Splitting skeptical verification from first-time reader friction catches both kinds of failure without turning plain prose into defensive fine print.

## When to use it

Use Cold-Eyes Audit right before publishing or sharing something you wrote:

- An educational guide, landing page, or repository README.
- A benchmark write-up, case study, or "why X beats the default" essay.
- An X Article, newsletter issue, or Telegram, WhatsApp, or Slack launch post.

For restructuring a messy argument from scratch, use [Minto](https://goolamabbas.github.io/curated-skills/skills/minto/index.html). For analyzing someone else's news story or PR announcement, use [Xray](https://goolamabbas.github.io/curated-skills/skills/xray/index.html). Cold-Eyes Audit is for auditing **your own** draft before real readers see it.

## How the passes work

| Pass | Reader lens | What it catches |
| --- | --- | --- |
| **Pass 1: Credibility & Evidence** | Skeptical reviewer | Superiority claims never tested against the real default, numbers or before/after comparisons with mismatched denominators or setups, missing or mislabeled public evidence links, one-sided vendor framing, stale universal negatives, and missing limits (`n = 1`, author grading, untested apps) — plus SDK, payload, and live-fixture checks on developer guides. |
| **Pass 2: First-60-Seconds Friction** | Busy first-time reader | Gatekeeping labels, test-artifact framing in heroes or tabs, unexplained jargon, defensive over-hedging, unclear mental models, colliding names, stale `<title>` / `og:image` share cards or leaked Markdown in rendered HTML, post-pivot cross-page drift, and clashing numbers — plus missing runnable examples on developer API guides. |

**Pass 3 (Agent-Skill Pack — runs automatically when auditing a `SKILL.md`):** Checks cross-file repetition, README-vs-`SKILL.md` contract drift, scannability, standalone portability, and bundled code quality (see [developer & skill checks](references/developer-and-skills.md)).

Findings are separated into **Blocker** and **Polish**, citing exact quotes and minimal fixes. Once the concrete blockers from the applicable passes are fixed, the skill tells you to stop synthetic auditing and ship to real humans.

## Example output (illustrative)

> **Pass 1 Blocker (Verified defect)** — *Draft line 14:* `"Our new onboarding cut setup time by 60%."`
> - **Why a skeptic bounces:** The attached spreadsheet (`n = 4` internal tests) shows a median drop from 10 to 6 minutes (40%), with no outside users tested.
> - **Smallest fix:** Change to `"Cut setup time from 10 to 6 minutes across 4 internal runs (not yet tested with outside users)."`
>
> **Pass 2 Blocker (Judgment call)** — *Draft line 3:* `"Install the CLI harness and configure your MCP transport before running the prompt."`
> - **Why a newcomer bounces:** The post is aimed at non-technical founders, who will close the tab on `"CLI harness"` and `"MCP transport"`.
> - **Smallest fix:** Open with the everyday outcome first and tuck terminal/MCP setup into a separate section for developers.

## Copyable examples

### Audit an X Article, newsletter, or launch announcement

```text
Use the cold-eyes-audit skill on this launch post before I share it with a
mixed audience of everyday AI users and builders. Flag any claims that need
tighter scoping, any accidental jargon or gatekeeping, and any clashing numbers.
Keep my voice intact and suggest minimal fixes only.

[paste draft]
```

### Audit a guide or README alongside its source evidence

```text
Use the cold-eyes-audit skill to review this draft before I publish it:
[paste draft or point to files]

Source evidence to reconcile claims against:
[paste or link your source notes, spreadsheet, benchmark table, or summary.json]

Keep this pass read-only. Report Pass 1 (Credibility & Evidence) and Pass 2
(First-60-Seconds Reader Friction) separately, ranked by Blocker vs. Polish.
(Add Pass 3 if you are auditing an Agent Skill pack.)
```

### Run only the hostile claim-vs-evidence pass

```text
Use the cold-eyes-audit skill (Pass 1 only) to cross-check every number,
percentage, cost range, and "X of Y" claim in [draft] against [source files].
Flag anything not directly supported by the source files or missing a live control.
```

### Run only the first-60-seconds newcomer pass

```text
Use the cold-eyes-audit skill (Pass 2 only) on [page or draft]. Read it as a
non-technical reader seeing this for the first time. Tell me where you would
hesitate, misunderstand the mechanism, or feel this is not for you.
```

## Install this skill

- **Point-and-click ZIP upload (Claude Web, Desktop, or Cowork):** Works on Claude plans that support custom skill uploads (check Anthropic's current plan availability). First turn on **Settings → Capabilities → Create and edit files** (or organization settings on Team/Enterprise plans), download [`cold-eyes-audit.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/cold-eyes-audit.zip), then upload it in **Customize → Skills → + Create skill → Upload a skill**.
- **Any app or agent with local file access** (OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Google Antigravity, Grok Build (formerly Cursor), Droid, etc.): Paste this prompt:

```text
Install the cold-eyes-audit skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

See the [full installation steps](https://goolamabbas.github.io/curated-skills/#installation) for manual folder paths and CLI commands.

## How to get a sharper result

- **Run it in a fresh chat (and re-audit after major rewrites):** An AI that just wrote your draft remembers what it *meant* to say. Opening a brand-new chat—or testing the published page in an independent second model or app—gives real cold eyes.
- **Name the skill explicitly:** Saying *"Use the `cold-eyes-audit` skill..."* helps the full audit playbook load reliably across apps and models.
- **Attach your source evidence:** Include spreadsheets, benchmark tables, or raw logs whenever your piece makes quantitative or comparative claims; without them, Pass 1 marks those numbers unverified rather than rubber-stamping them.
- **Connect live search when your draft cites outside facts:** Most audits need only your draft and attached source files. If your piece cites external URLs, pricing, plan tiers, or live product docs, connecting hosted MCP search lets Pass 1 verify them directly (see [Keep Your AI. Upgrade How It Searches.](https://goolamabbas.github.io/separate-intelligence-and-search/) for 5-minute hosted MCP setups and the optional [multi-provider-research skill](https://github.com/goolamabbas/multi-provider-research)).
- **Pair as a separate second step:** Neither [GitHub Pages Guide](https://goolamabbas.github.io/curated-skills/skills/github-pages-guide/index.html) nor [Minto](https://goolamabbas.github.io/curated-skills/skills/minto/index.html) auto-chains into Cold-Eyes Audit, so quick edits stay fast. Build or structure your draft first, then open a fresh chat as above to audit before publishing.

## Origin and license

Distilled by Yusuf Goolamabbas from real-reader reviews, live control tests, and internal plus independent external cold-eyes audits across [Separate Intelligence and Search](https://goolamabbas.github.io/separate-intelligence-and-search/), [Portable LLM Council](https://goolamabbas.github.io/portable-llm-council/), [Curated Skills](https://goolamabbas.github.io/curated-skills/), and adapting those guides into X Articles, newsletters, and messaging posts. The real-reader Blocker impact check and two-round stop-patching rule were inspired in part by [Paweł Huryn](https://x.com/PawelHuryn)'s [`independent-review` skill](https://github.com/phuryn/product-engineering/tree/main/ai-shipping/skills/independent-review) (MIT).

[MIT](LICENSE). Keep the license notice with copies of this skill.

[Read the agent instructions (SKILL.md)](SKILL.md) · [Back to all skills](https://goolamabbas.github.io/curated-skills/#skills)
