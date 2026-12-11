# AGENTS.md Author

Most `AGENTS.md` files stop working after a month—bloating into 400 lines of pasted runbooks, one-off notes, and Prettier rules that coding agents start ignoring. Draft, audit, or prune your project instructions so agents actually follow the rules that matter.

Many coding agents read `AGENTS.md` at the start of a session to learn a repo's build commands, boundaries, and conventions. Use this skill to start a clean `AGENTS.md`, prune an overgrown one, or sort lessons from recent work into the right home using three pruning rules:

1. **Code beats prose:** Drop style rules already enforced by a linter, formatter, or automated test.
2. **Pointers at the right moment:** Move long runbooks into normal docs behind a one-line pointer saying when to read them.
3. **Clear safety gates over constant nagging:** Let agents run routine local edits and tests directly, and gate only high-impact actions like force-pushes, schema drops, or production deploys.

## What belongs where?

Put recurring working rules, hard project constraints, and essential build or test commands in `AGENTS.md`. Keep long architecture docs or runbooks in normal documentation files with a one-line pointer explaining when to read them. Keep temporary progress in task notes or a handoff.

You can override these defaults with your own files and boundaries. Keep in mind that naming a custom file does not guarantee an app will auto-load it.

### What a cleanup looks like (illustrative)

| Before (bloated `AGENTS.md`) | Action | After |
| --- | --- | --- |
| *"Always use 2-space indentation, double quotes, and sorted imports."* (already enforced by Prettier/ESLint) | **Drop** | Removed—the repo's formatter enforces this automatically. |
| 60-line step-by-step production deployment runbook pasted inline | **Move** | Moved to `docs/deploy.md`; replaced with a 1-line pointer (*"Before deploying, read `docs/deploy.md`."*). |
| *"Ask for approval before running any shell command or editing files."* | **Tighten** | *"Run local tests and edits directly; confirm before force-pushes, schema drops, or production deploys."* |

## Copyable examples

Replace any bracketed placeholders (`[path]`) with your repository's real filenames before pasting.

### Audit before editing

```text
Use the agents-md-author skill to audit this project's AGENTS.md.
Recommend which rules to keep, tighten, merge, move, or drop, with reasons.
Check for unnecessary prerequisite reading and repeated approval requests.
Do not change any files yet.
```

### Apply a focused cleanup

```text
Use the agents-md-author skill to clean up this project's AGENTS.md.
Apply the edits, preserve explicit project constraints, and explain substantive
changes. Keep the scope to this file and check any command guidance you change
against the project sources.
```

### Draft guidance from project evidence

```text
Use the agents-md-author skill to draft an AGENTS.md for this project.
Inspect relevant project documentation and scripts. Include only useful recurring
rules and commands supported by the project. Save the draft for my review;
do not change application code or configuration.
```

### Sort lessons into named destinations

```text
Use the agents-md-author skill to review the lessons from this task.
Put durable working rules in AGENTS.md, operational details in [docs/operations.md],
and unresolved findings in [notes/open-issues.md]. Apply the relevant documentation changes.
Keep hypotheses distinct from established lessons and add reading pointers
only where they help future work.
```

## Install this skill

- **Any coding agent or app with local file access** (Claude Code, Codex, OpenCode, Command Code, ChatGPT Desktop, Google Antigravity, Grok Build (formerly Cursor), Droid, etc.): Paste this prompt (omit `for all my projects` to install only in the current repository):

```text
Install the agents-md-author skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

- **Claude Web, Desktop, or Cowork ZIP upload:** Works on Claude plans that support custom skill uploads (check Anthropic's current plan availability). First turn on **Settings → Capabilities → Create and edit files** (or organization settings on Team/Enterprise plans), download [`agents-md-author.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/agents-md-author.zip), and upload it in **Customize → Skills → + Create skill → Upload a skill** if you want to review a pasted `AGENTS.md` in Claude Web, or use Cowork / synced Claude Code. To inspect and edit a local repository directly, use a coding agent with local file access above.

See the [full installation steps](https://goolamabbas.github.io/curated-skills/#installation) for manual folder paths and CLI commands.

## How to get a better result

Name the target file or project, say whether you want recommendations first or direct edits, and list any hard rules that must stay untouched.

For every rule, the skill checks whether it has recurring value, whether it belongs in code (a test, script, or hook) rather than prose, whether pointers fire at the right task moment, and whether upkeep cost is justified. It also checks completion and approval rules so agents neither pause unnecessarily during authorized work nor spin in unbounded review-and-fix loops, while preserving explicit safety gates.

## What to expect

Audits return specific `keep / tighten / merge / move / drop` recommendations with target destinations and concrete reasons. Cleanup runs update the file, verify any referenced commands against project scripts without running destructive or deploy commands, and summarize what moved or changed.

Skip this skill for ordinary prose edits or routine session summaries that do not affect standing instructions.

## Origin

An original skill maintained by Yusuf Goolamabbas as part of this collection. It emphasizes user-chosen destinations, evidence-backed conventions, task-moment reading pointers, prose-vs-code discipline, and clear completion boundaries. The prose-vs-code test, task-moment fire-point routing, unbounded review-loop check, single-source `@AGENTS.md` loading checks, and post-task root-cause taxonomy were inspired in part by [Paweł Huryn](https://x.com/PawelHuryn)'s [`agent-instructions`](https://github.com/phuryn/product-engineering/tree/main/agent-harness/skills/agent-instructions) and [`retro`](https://github.com/phuryn/product-engineering/tree/main/agent-harness/skills/retro) skills (MIT).

The skill authors `AGENTS.md` (flagging conflicts if sibling tool-specific files like `CLAUDE.md` exist) and checks the active app's loading rules rather than assuming one tool's behavior.

## License

[MIT](LICENSE). Keep the license notice with copies of this skill.

[Read the agent instructions (SKILL.md)](SKILL.md) · [Back to all skills](https://goolamabbas.github.io/curated-skills/#skills)
