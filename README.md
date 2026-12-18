# Curated Skills

Practical AI skill playbooks selected, adapted, and maintained by Yusuf Goolamabbas.

Most "prompt libraries" break the moment you need them — you copy a 300-word prompt out of a notes app, forget the one guardrail that keeps AI from inventing numbers, and lose everything when you switch apps. An Agent Skill is a small folder of plain-text instructions — no executable code, no tracking, no extra account — that loads once and travels across every AI app you use. Every skill stands on its own; install only the ones you want.

Browse the [Curated Skills website](https://goolamabbas.github.io/curated-skills/) for before-and-after examples, guided walkthroughs, and step-by-step setup, or follow new playbooks and workflow notes on [Substack](https://goolamabbas.substack.com/).

## Everyday writing & critical reading

Useful for any founder, analyst, writer, or team member — no coding required.

| Skill | What it helps you do | Guide | Verified ZIP |
| --- | --- | --- | --- |
| **Minto** | Turn a rambling email, memo, or pitch into a clear top-down argument with supporting proof and flagged assumptions. | [Use Minto](skills/minto/README.md) | [`minto.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/minto.zip) |
| **Xray** | Look past a news headline by separating **benefiting from causing** and **truth from placement** — asking what actually changed, who benefits, and what could happen next without assuming a conspiracy. | [Use Xray](skills/xray/README.md) | [`xray.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/xray.zip) |
| **Cold-Eyes Audit** | Never audit your own draft in the same AI chat. Pressure-test your guide, README, article, or launch post in a fresh chat through separate passes: hostile claim-vs-evidence verification, first-60-seconds reader friction, plus an optional Agent Skill pack check. | [Use Cold-Eyes Audit](skills/cold-eyes-audit/README.md) | [`cold-eyes-audit.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/cold-eyes-audit.zip) |

## Agent & site craft

For teams maintaining coding-agent instructions and clear educational documentation sites.

| Skill | What it helps you do | Guide | Verified ZIP |
| --- | --- | --- | --- |
| **AGENTS.md Author** | Draft, audit, or prune `AGENTS.md` project rules so coding agents actually follow them. | [Use AGENTS.md Author](skills/agents-md-author/README.md) | [`agents-md-author.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/agents-md-author.zip) |
| **GitHub Pages Guide** | Turn a repository into a clear, readable educational website on GitHub Pages. | [Use GitHub Pages Guide](skills/github-pages-guide/README.md) | [`github-pages-guide.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/github-pages-guide.zip) |

## Decision models

Which judgments in your app could you express as a fixed set of choices? Three sibling playbooks for yes/no, choice, and rubric judgments across supplied text, native media, and live filtered web search.

| Skill | What it helps you do | Guide | Verified ZIP |
| --- | --- | --- | --- |
| **Perplexity Decisions** | Compare all four decision-model surfaces and build apps using Perplexity's Decisions API (`noul`, `choice`, `score`, `locate`). | [Use Perplexity Decisions](docs/pplx-decision/guide.md) | [`pplx-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/pplx-decision.zip) |
| **Gemini Decisions** | Check spoken claims against slides and test Gemini Decision 2 on text, images, audio, video and PDFs. | [Use Gemini Decisions](docs/gemini-decision/guide.md) | [`gemini-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/gemini-decision.zip) |
| **Exa Decisions** | Compare options against the same requirements, check supporting passages and decide what needs review. Includes examples for chat and code. | [Use Exa Decisions](docs/exa-decision/guide.md) | [`exa-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/exa-decision.zip) |

## Installation

Skills are plain-text playbooks. They install no runtime packages and require no extra accounts or API keys to install (calling external APIs such as Perplexity Decisions, Gemini Decisions, or Exa Decisions from code you build still uses your own API key).

### Option 1: Point-and-click ZIP upload (Claude Web, Desktop, or Cowork)

Works on Claude plans that support custom skill uploads (check Anthropic's current plan availability), or any app that accepts single-skill ZIP uploads.

1. In Claude, turn on **Settings → Capabilities → Create and edit files** (or organization settings on Team/Enterprise plans).
2. Download the verified `.zip` for the skill you want from the table above (do not unzip it).
3. Open **Customize → Skills**, click **+** → **+ Create skill** → **Upload a skill**, and upload the `.zip` file.
4. Start a chat and ask in plain English (for example, `Use the minto skill to tighten this draft`).

### Option 2: Paste a 1-line install prompt (any app or agent with local file access)

Works in OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Google Antigravity, Grok Build (formerly Cursor), Droid, and any other app that supports Agent Skills:

```text
Install the minto skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

Swap `minto` for `xray`, `cold-eyes-audit`, `agents-md-author`, `github-pages-guide`, `pplx-decision`, `gemini-decision`, `exa-decision`, or `all eight skills`. Keep `for all my projects` for everyday skills so they follow you across folders; omit it to install only inside the current project. Your assistant downloads the verified release ZIP and checks [`SHA256SUMS`](https://github.com/goolamabbas/curated-skills/releases/latest/download/SHA256SUMS) automatically (same-repo hashes verify download integrity, not independent code signing).

### Manual folder copy & CLI shortcuts

- **Command Code CLI:** `cmd skills add goolamabbas/curated-skills --skill minto --global` (installs directly from the repository rather than the checksummed release ZIP)
- **Manual copy:** Unzip the skill's `.zip` and copy the complete folder (`SKILL.md`, `LICENSE`, `README.md`, and any `references/` or `agents/` subfolders) into your app's skills directory:
  - Claude Code: `~/.claude/skills/` (personal) or `.claude/skills/` (project)
  - Codex / ChatGPT Desktop: `~/.agents/skills/` (personal) or `.agents/skills/` (project)
  - OpenCode: `~/.config/opencode/skills/` (personal) or `.opencode/skills/` (project; also discovers `.agents/skills/` and `.claude/skills/`)
  - Command Code: `~/.commandcode/skills/` (personal) or `.commandcode/skills/` (project; also discovers `.agents/skills/`)
  - Google Antigravity: `~/.gemini/config/skills/` (personal) or `.agents/skills/` (project)
- Back up any existing copy before replacing it. Downloading `SKILL.md` alone is not a complete installation.

## Usage

Once installed, ask in plain language:

```text
Use the minto skill to improve this draft for [audience]:
[paste draft]
```

Each skill guide includes copy-paste prompts and what to expect.

## Origins & License

Each skill guide records its upstream origin and adaptations; see [ATTRIBUTION.md](ATTRIBUTION.md). Attribution does not imply endorsement by the original author.

Licensed under [MIT](LICENSE). Third-party images are excluded. See [image credits](ATTRIBUTION.md#third-party-images). Every skill folder includes its own copy of `LICENSE` so it travels with standalone installations.
