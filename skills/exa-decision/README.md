# Exa Decisions

Ask an assistant to compare options, verify what each source says and flag gaps that could change your choice. Builders can use the same approach to design and test a workflow with Exa Search.

The Exa connection supplies Decisions. This optional skill teaches an assistant when to use it, how to check answers and when a direct lookup is enough. It adds no credentials or spending permission. You can use Exa Decisions through a compatible connection without installing this skill.

## Install and use

- **Any coding agent or app with local file access** (Claude Code, Codex, OpenCode, Command Code, ChatGPT Desktop, Google Antigravity, Grok Build (formerly Cursor), Droid, etc.): Paste this prompt (omit `for all my projects` to install only in the current project):

```text
Install the exa-decision skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

- **Claude Web, Desktop, or Cowork ZIP upload:** Works on Claude plans that support custom skill uploads (check Anthropic's current plan availability). First turn on **Settings → Capabilities → Create and edit files** (or organization settings on Team/Enterprise plans), download [`exa-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/exa-decision.zip), and upload it in **Customize → Skills → + Create skill → Upload a skill** if you want to design Exa Decisions schemas or use hosted Exa MCP without local repository access. To edit an existing codebase, use a coding agent with local file access above.

For manual installation, copy the complete `exa-decision/` folder (`SKILL.md`, this `README.md`, `LICENSE`, `references/`, and `agents/`) into your application's skills directory, backing up any previous version before replacing it. [SKILL.md](SKILL.md) holds the agent's operating instructions and loads files under `references/` as needed.

Once installed, ask in plain English:

```text
Compare these venues for Saturday hire and step-free access to the named room.
Keep a link for each finding. If the listing is silent, tell me what the
operator says elsewhere. Leave unresolved requirements open.
```

For builders, see the [REST and MCP fields](references/api-and-mcp-snapshot.md) and [evaluation guidance](references/evaluation-and-thresholding.md). For general provider selection, see [multi-provider-research](https://github.com/goolamabbas/multi-provider-research).

## Full guide and companion pages

- [Exa Decisions guide](https://goolamabbas.github.io/curated-skills/skills/exa-decision/)
- [Four-surface decision comparison (Perplexity, TypeSafe/Jev, Gemini, Exa)](https://goolamabbas.github.io/curated-skills/skills/pplx-decision/model-comparison.html)
- [Separate Intelligence & Search](https://goolamabbas.github.io/separate-intelligence-and-search/) (neutral multi-provider search guide & MCP setup)

## Origin and license

Authored and maintained by Yusuf Goolamabbas as part of [Curated Skills](https://goolamabbas.github.io/curated-skills/), grounded in Exa's official Decisions and MCP documentation and live 9 December 2026 verification runs. Independent guide, not an official Exa or TypeSafe publication.

Licensed under [MIT](LICENSE).
