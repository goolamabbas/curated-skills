# Gemini Decisions

Find judgments inside existing LLM workflows and test whether Gemini Decision 2 can handle them directly. The skill helps design, implement and evaluate checks on text, photos, slides, recordings, video and PDFs. It also covers migration from Decision 1.

The guide includes eight narrated slide checks and a direct API comparison with Gemini 4 Neon High and Low covering verdicts, response time and cost. Installation supplies instructions. Live calls need separate API access.

## Install and use

- **Any coding agent or app with local file access** (Claude Code, Codex, OpenCode, Command Code, ChatGPT Desktop, Google Antigravity, Grok Build (formerly Cursor), Droid, etc.): Paste this prompt (omit `for all my projects` to install only in the current project):

```text
Install the gemini-decision skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

- **Claude Web, Desktop, or Cowork ZIP upload:** Works on Claude plans that support custom skill uploads (check Anthropic's current plan availability). First turn on **Settings → Capabilities → Create and edit files** (or organization settings on Team/Enterprise plans), download [`gemini-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/gemini-decision.zip), and upload it in **Customize → Skills → + Create skill → Upload a skill** if you want to explore designs or draft standalone code without local repository access. To inspect or edit an existing codebase, use a coding agent with local file access above.

For manual installation, copy the complete `gemini-decision/` folder (`SKILL.md`, this `README.md`, `LICENSE`, `references/`, and `agents/`) into your application's skills directory, backing up any previous version before replacing it. [SKILL.md](SKILL.md) holds the agent's operating instructions and loads files under `references/` as needed.

Once installed, open your project and ask in plain English:

```text
Use the gemini-decision skill to find one judgment in our current LLM workflow
and one useful check we skip. Compare Gemini Decision 2 with what we do today.
Keep this pass read-only and do not make live API calls.
```

## Full guide and companion pages

The complete reader guide, live multimodal examples (PDF, photo, audio, video), and four-surface comparison live on the Curated Skills website:

- [Gemini Decisions guide](https://goolamabbas.github.io/curated-skills/skills/gemini-decision/)
- [Choose between Perplexity, TypeSafe/Jev, Gemini, and Exa](https://goolamabbas.github.io/curated-skills/skills/pplx-decision/model-comparison.html)
- [Support triage worked example across Perplexity, Jev, and Gemini](https://goolamabbas.github.io/curated-skills/skills/pplx-decision/worked-example.html)

## Origin and license

Authored and maintained by Yusuf Goolamabbas as part of [Curated Skills](https://goolamabbas.github.io/curated-skills/), grounded in Google's official Gemini Decisions API documentation and live multimodal checks. This is an independent guide, not an official Google publication.

Licensed under [MIT](LICENSE).
