# Cold-Eyes Audit

Pressure-test any public guide, article, README, benchmark write-up, or social announcement before you hit publish. Cold-Eyes Audit reads your draft through two separate outside lenses: a hostile skeptic checking every claim against your raw evidence, and a busy newcomer reading the first 60 seconds with zero insider context.

Authors are blind to their own assumptions. Splitting skeptical verification from first-time reader friction catches both kinds of failure without turning plain prose into defensive fine print.

## When to use it

Use Cold-Eyes Audit right before publishing or sharing something you wrote:

- An educational guide, landing page, or repository README.
- A benchmark write-up, case study, or "why X beats the default" essay.
- An X Article, newsletter issue, or Telegram, WhatsApp, or Slack launch post.

For restructuring a messy argument from scratch, use [Minto](../minto/README.md). For analyzing someone else's news story or PR announcement, use [Xray](../xray/README.md). Cold-Eyes Audit is for auditing **your own** draft before real readers see it.

## How the two passes work

| Pass | Reader lens | What it catches |
| --- | --- | --- |
| **Pass 1: Credibility & Evidence** | Skeptical technical reviewer | Missing live control tests, scraped-HTML traps, summary counts drifting from raw logs, asymmetric vendor skepticism, published SDK type gaps, trimmed payloads drifting from logged artifacts, stale universal negatives, fixtures contradicting live outputs, and hidden confounds (`n = 1`, author grading, unpriced plans). |
| **Pass 2: First-60-Seconds Friction** | Busy first-time reader | Gatekeeping labels, dev jargon in everyday onboarding, missing runnable first-screen calls in developer API guides, repetitive defensive hedging, unclear mental models, colliding names, leaked shorthand (`Card 01`, `Brief 2`), repeated check dates, and clashing numbers. |
| **Pass 3 (Optional): Agent-Skill Pack** | Coding agent loading the skill | Cross-file rule repetition wasting context, conflicting local-snapshot vs live-doc directives, and boilerplate code examples instead of production client patterns. |

Findings are separated into **Blocker** and **Polish**, citing exact quotes and minimal fixes. Once the concrete blockers from both passes are fixed, the skill tells you to stop synthetic auditing and ship to real humans.

## Copyable examples

### Audit a guide or README alongside its raw evidence

```text
Use the cold-eyes-audit skill to review this draft before I publish it:
[paste draft or point to files]

Raw evidence and logs to reconcile claims against:
[paths to summary.json, verification tables, or raw runs]

Keep this pass read-only. Report Pass 1 (Credibility & Evidence) and Pass 2
(First-60-Seconds Reader Friction) separately, ranked by Blocker vs. Polish.
```

### Audit an X Article, newsletter, or launch announcement

```text
Use the cold-eyes-audit skill on this launch post before I share it with a
mixed audience of everyday AI users and builders. Flag any claims that need
tighter scoping, any accidental jargon or gatekeeping, and any clashing numbers.
Keep my voice intact and suggest minimal fixes only.

[paste draft]
```

### Run only the hostile claim-vs-evidence pass

```text
Use the cold-eyes-audit skill (Pass 1 only) to cross-check every number,
percentage, cost range, and "X of Y" claim in [draft] against [evidence files].
Flag anything not directly supported by the raw files or missing a live control.
```

### Run only the first-60-seconds newcomer pass

```text
Use the cold-eyes-audit skill (Pass 2 only) on [page or draft]. Read it as a
non-technical reader seeing this for the first time. Tell me where you would
hesitate, misunderstand the mechanism, or feel this is not for you.
```

## Install this skill

- **Point-and-click ZIP upload (Claude Web, Desktop, or Cowork — including Free plans):** Download [`cold-eyes-audit.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/cold-eyes-audit.zip), then upload it in **Customize → Skills → + Create skill → Upload a skill**.
- **Any app or agent with local file access** (OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Cursor, Droid, etc.): Paste this prompt:

```text
Install the cold-eyes-audit skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

See the [full installation steps](../../README.md#installation) for manual folder paths and CLI commands.

## How to get a sharper result

- **Always run it in a fresh chat (and re-audit after big edits):** Do not ask the same conversation that just wrote or rewrote your draft to audit it. An AI that spent 20 turns writing a piece suffers from the same author blindness humans do: it remembers what it *meant* to say. Opening a brand-new chat—or running an independent second model/harness on the published page—gives you real cold eyes with zero attachment to the draft.
- **Name the skill explicitly:** While your AI may sometimes pick up `cold-eyes-audit` automatically from its description, saying *"Use the `cold-eyes-audit` skill..."* guarantees it loads the full two-pass playbook across every app and model.
- **Attach your raw evidence files:** Include `summary.json`, benchmark tables, or test transcripts alongside the draft whenever your piece makes quantitative or comparative claims. Without raw artifacts, Pass 1 marks those claims as unverified rather than rubber-stamping them.
- **Pairing with other skills (no auto-chaining):** Neither [GitHub Pages Guide](../github-pages-guide/README.md) nor [Minto](../minto/README.md) automatically calls Cold-Eyes Audit — that is intentional, so every skill stands on its own and quick edits stay fast. The cleanest workflow is two separate steps: build or structure the draft in one chat (with `github-pages-guide` or `minto`), then open a **fresh chat** and run `cold-eyes-audit` right before you publish.

## Origin and license

Distilled by Yusuf Goolamabbas from real-reader reviews, live control tests, and internal plus independent external cold-eyes audits across [Separate Intelligence and Search](https://goolamabbas.github.io/separate-intelligence-and-search/), [Portable LLM Council](https://goolamabbas.github.io/portable-llm-council/), [Curated Skills](https://goolamabbas.github.io/curated-skills/), and adapting those guides into X Articles, newsletters, and messaging posts.

[MIT](LICENSE). Keep the license notice with copies of this skill.

[Read the agent instructions (SKILL.md)](SKILL.md) · [Back to all skills](../../README.md)
