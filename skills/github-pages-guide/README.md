# GitHub Pages Guide

Turn a repository into a clear, readable GitHub Pages website that explains why your project matters, shows how it works, and gets visitors to a useful next step.

Use it for explanatory guides, skill collections, and documentation sites. It pairs editorial reading flow with practical maintenance: deriving pages from your maintained source files, checking links and mobile layouts locally, and verifying live deployments.

## When it helps

- A strong repository is hard for newcomers to understand from a raw README.
- A collection needs clear use cases, concrete examples, and smooth installation paths.
- A multi-page guide needs coherent navigation and consistent terminology.
- You want a layout or UX cleanup without rewriting approved wording or duplicating maintained source files.

Keep small typo or link fixes small. This skill is for educational and documentation sites, not full web apps or a single prescribed visual theme.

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
Use these sites as visual references: [URLs].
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

- **Point-and-click ZIP upload (Claude Web, Desktop, or Cowork — including Free plans):** Download [`github-pages-guide.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/github-pages-guide.zip), then upload it in **Customize → Skills → + Create skill → Upload a skill**.
- **Any app or agent with local file access** (OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Cursor, Droid, etc.): Paste this prompt (omit `for all my projects` to install only in the current repository):

```text
Install the github-pages-guide skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

See the [full installation steps](../../README.md#installation) for manual folder paths and CLI commands.

## What to provide

Share the repository, who the site is for, and what you want visitors to understand or do. Include any visual references, approved copy, or pages that should stay untouched, and say whether you want recommendations, a local preview, or live publication.

## What to expect

A site shaped around the reader's journey, with single-source content, working copy controls, and verified links and responsive layouts. Publication runs also check the live GitHub Pages deployment and report the final URL and any remaining limits.

The optional `agents/` metadata provides a display label for apps that support it; other apps simply ignore it. Pairing with [Minto](../minto/README.md) (for major argument restructuring) or [Cold-Eyes Audit](../cold-eyes-audit/README.md) (for a pre-launch beginner-UX and claim-vs-evidence pass) is helpful, but completely optional.

## Origin and license

Developed by Yusuf Goolamabbas from building the [Separate Intelligence and Search](https://goolamabbas.github.io/separate-intelligence-and-search/) and [Portable LLM Council](https://goolamabbas.github.io/portable-llm-council/) sites.

[MIT](LICENSE). Keep the license notice with copies of this skill.

[Read the agent instructions (SKILL.md)](SKILL.md) · [Back to all skills](../../README.md)
