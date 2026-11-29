# Perplexity Decisions

An agent skill for building, evaluating, and migrating applications that use Perplexity Decisions. Use it to identify suitable judgments, implement judgments and text-span extraction, or port a TypeSafe/Jev workflow. It does not provide general Perplexity search or API credentials.

Covers Perplexity v1.3. Upgrading from an earlier version? Revalidate thresholds and request grouping.

## Install and use

- **Point-and-click ZIP upload (Claude Web, Desktop, or Cowork — including Free plans):** Download [`pplx-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/pplx-decision.zip) and upload it in **Customize → Skills → + Create skill → Upload a skill**.
- **Any app or agent with local file access** (OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Cursor, Droid, etc.): Paste this prompt (omit `for all my projects` to install only in the current project):

```text
Install the pplx-decision skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

For manual installation, copy the entire `pplx-decision/` folder (`SKILL.md`, this `README.md`, `LICENSE`, and `references/`) into your application's skills directory, backing up any previous version before replacing it so obsolete files do not remain. The full reader guide, model comparison, and worked example live on the website, outside the installable skill.

Example request:

```text
Use the pplx-decision skill to assess this project for useful decision-model
integrations. Recommend a focused experiment. Do not change files or make
live API calls yet.
```

[SKILL.md](SKILL.md) contains the agent's operating instructions and selects the references needed for each task.

## Guides and examples

- [Full guide and copyable prompts](https://goolamabbas.github.io/curated-skills/skills/pplx-decision/index.html)
- [Choose between Standard, Flash, and Jev](https://goolamabbas.github.io/curated-skills/skills/pplx-decision/model-comparison.html)
- [Support decision worked example](https://goolamabbas.github.io/curated-skills/skills/pplx-decision/worked-example.html)

## Origin and license

Adapted by Yusuf Goolamabbas for Perplexity Decisions, inspired by [TypeSafe's Jev skill](https://github.com/typesafe-ai/skills/blob/main/skills/typesafe-ai/SKILL.md) and [ryana's Jevify prompt](https://github.com/ryana/jevify/blob/87a9ef3674f111c74bb33cccd3bfa56bd0c4a15c/README.md). This is an independent adaptation, not an official Perplexity or TypeSafe publication.

[MIT](LICENSE). Keep the license notice with redistributed copies.
