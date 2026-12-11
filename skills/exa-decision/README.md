# Exa Decisions

An agent skill for building web-grounded decision workflows with Exa Decisions (`POST /search` `decisions` + `outputSchema`, and hosted Exa MCP `web_search_advanced_exa`), powered by TypeSafe's Jev model inside Exa Search. It does not provide API credentials or run live calls without your confirmation.

Covers Exa Decisions on REST (`POST /search`) and hosted Exa MCP, checked **9 December 2026**. For neutral multi-provider web research across Exa, Parallel, Keenable, Octen, Perplexity, and X, see [Separate Intelligence & Search](https://goolamabbas.github.io/separate-intelligence-and-search/) and [multi-provider-research](https://github.com/goolamabbas/multi-provider-research).

## Install and use

- **Any coding agent or app with local file access** (Claude Code, Codex, OpenCode, Command Code, ChatGPT Desktop, Google Antigravity, Grok Build (formerly Cursor), Droid, etc.): Paste this prompt (omit `for all my projects` to install only in the current project):

```text
Install the exa-decision skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

- **Claude Web, Desktop, or Cowork ZIP upload:** Works on Claude plans that support custom skill uploads (check Anthropic's current plan availability). First turn on **Settings → Capabilities → Create and edit files** (or organization settings on Team/Enterprise plans), download [`exa-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/exa-decision.zip), and upload it in **Customize → Skills → + Create skill → Upload a skill** if you want to design Exa Decisions schemas or use hosted Exa MCP without local repository access. To edit an existing codebase, use a coding agent with local file access above.

For manual installation, copy the complete `exa-decision/` folder (`SKILL.md`, this `README.md`, `LICENSE`, `references/`, and `agents/`) into your application's skills directory, backing up any previous version before replacing it. [SKILL.md](SKILL.md) holds the agent's operating instructions and loads files under `references/` as needed.

Once installed, ask in plain English:

```text
Use the exa-decision skill to design a POST /search request combining
outputSchema and decisions for qualifying [entity/workflow] from live web
evidence, with an evidence_sufficiency gate and offline unit tests first.
```

## Full guide and companion pages

- [Exa Decisions guide](https://goolamabbas.github.io/curated-skills/skills/exa-decision/)
- [Four-surface decision comparison (Perplexity, TypeSafe/Jev, Gemini, Exa)](https://goolamabbas.github.io/curated-skills/skills/pplx-decision/model-comparison.html)
- [Separate Intelligence & Search](https://goolamabbas.github.io/separate-intelligence-and-search/) (neutral multi-provider search guide & MCP setup)

## Origin and license

Authored and maintained by Yusuf Goolamabbas as part of [Curated Skills](https://goolamabbas.github.io/curated-skills/), grounded in Exa's official Decisions and MCP documentation and live 9 December 2026 verification runs. Independent guide, not an official Exa or TypeSafe publication.

Licensed under [MIT](LICENSE).
