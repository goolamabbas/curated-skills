# GitHub Pages Guide

Turn a repository into a clear, readable GitHub Pages website that explains why your project matters, shows how it works, and gets visitors to a useful next step.

Use it for explanatory guides, skill collections, and documentation sites. It pairs editorial reading flow with practical maintenance: deriving pages from your maintained source files, checking links and mobile layouts locally, and verifying live deployments.

## When it helps

- A strong repository is hard for newcomers to understand from a raw README.
- A collection needs clear use cases, concrete examples, and smooth installation paths.
- A multi-page guide needs coherent navigation and consistent terminology.
- You want a layout or UX cleanup without rewriting approved wording or duplicating maintained source files.

Keep small typo or link fixes small. This skill is for educational and documentation sites, not full web apps or a single prescribed visual theme.

### Live sites built with this approach

- [Separate Intelligence and Search](https://goolamabbas.github.io/separate-intelligence-and-search/) — single-topic persuasive guide with multi-persona proof tabs, pre-selected starter prompts, and progressive disclosure.
- [Portable LLM Council](https://goolamabbas.github.io/portable-llm-council/) — three-layer site separating landing payoff, worked sample output, and dedicated verification evidence.
- [Curated Skills](https://goolamabbas.github.io/curated-skills/) — multi-audience catalogue grouping everyday and builder skills with per-skill guides derived from maintained Markdown.

## Copyable examples

### Explain a repository

```text
Use the github-pages-guide skill to create an educational site from this repository.
Help newcomers understand the problem it solves, see a concrete example,
and find the setup instructions. Reuse the maintained content.
Prepare a local preview for review; do not publish yet.
```

### Showcase a skill collection

```text
Use the github-pages-guide skill to build a site for this skill collection.
Visitors should understand each skill's purpose, find an example to try,
and install quickly. Use the individual READMEs as the maintained source.
Optional visual references: [URLs, or remove this line].
Prepare a local preview first.
```

### Improve an existing site

```text
Use the github-pages-guide skill to improve this site's mobile navigation
and copy buttons. Preserve approved wording and the existing design.
Inspect the relevant interactions and show me the local result.
```

### Publish an approved change

```text
Use the github-pages-guide skill to publish the approved changes to this
repository's GitHub Pages site. Use the existing deployment workflow,
verify the live result, and report the URL and any remaining limitations.
```

## Install this skill

- **Any coding agent or app with local file access** (Claude Code, Codex, OpenCode, Command Code, ChatGPT Desktop, Google Antigravity, Grok Build (formerly Cursor), Droid, etc.): Paste this prompt (omit `for all my projects` to install only in the current repository):

```text
Install the github-pages-guide skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

- **Claude Web, Desktop, or Cowork ZIP upload:** Works on Claude plans that support custom skill uploads (check Anthropic's current plan availability). First turn on **Settings → Capabilities → Create and edit files** (or organization settings on Team/Enterprise plans), download [`github-pages-guide.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/github-pages-guide.zip), and upload it in **Customize → Skills → + Create skill → Upload a skill** if you want to plan site structure or draft page copy in Claude Web, or use Cowork / synced Claude Code. To inspect a local repo, run builds, and deploy to GitHub Pages, use a coding agent with local file access above.

See the [full installation steps](https://goolamabbas.github.io/curated-skills/#installation) for manual folder paths and CLI commands.

## What to provide

Share the repository, who the site is for, and what you want visitors to understand or do. Include any visual references, approved copy, or pages that should stay untouched, and say whether you want recommendations, a local preview, or live publication.

## What to expect

A site shaped around the reader's journey, with single-source content, working copy controls, and verified links and responsive layouts (loaded conditionally from [implementation notes](references/implementation.md) and [project lessons](references/project-lessons.md) when needed). Publication runs also check the live GitHub Pages deployment and report the final URL and any remaining limits.

Pairing with [Minto](https://goolamabbas.github.io/curated-skills/skills/minto/index.html) (for major argument restructuring) or [Cold-Eyes Audit](https://goolamabbas.github.io/curated-skills/skills/cold-eyes-audit/index.html) (for a pre-launch beginner-UX and claim-vs-evidence pass) is helpful, but completely optional.

## Origin and license

Developed by Yusuf Goolamabbas from building [Separate Intelligence and Search](https://goolamabbas.github.io/separate-intelligence-and-search/), [Portable LLM Council](https://goolamabbas.github.io/portable-llm-council/), and [Curated Skills](https://goolamabbas.github.io/curated-skills/).

[MIT](LICENSE). Keep the license notice with copies of this skill.

[Read the agent instructions (SKILL.md)](SKILL.md) · [Back to all skills](https://goolamabbas.github.io/curated-skills/#skills)
