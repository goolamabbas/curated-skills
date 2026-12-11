# Gemini Decisions

An agent skill for building and evaluating multimodal applications using Google's Gemini Decisions API (`gemini-decision-1`, `v1beta`) for yes/no (`noul`), choice (`choice`), and rubric-scoring (`score`) judgments across text, images, audio, video, and PDFs. It does not provide API credentials or run live calls without your confirmation.

Covers Google's Gemini Developer API (`v1beta`, `gemini-decision-1`), checked **8 December 2026**; verify live pricing and rate limits if upgrading or after 30 days.

## Install and use

- **Any coding agent or app with local file access** (Claude Code, Codex, OpenCode, Command Code, ChatGPT Desktop, Google Antigravity, Grok Build (formerly Cursor), Droid, etc.): Paste this prompt (omit `for all my projects` to install only in the current project):

```text
Install the gemini-decision skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

- **Claude Web, Desktop, or Cowork ZIP upload:** Works on Claude plans that support custom skill uploads (check Anthropic's current plan availability). First turn on **Settings → Capabilities → Create and edit files** (or organization settings on Team/Enterprise plans), download [`gemini-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/gemini-decision.zip), and upload it in **Customize → Skills → + Create skill → Upload a skill** if you want to explore designs or draft standalone code without local repository access. To inspect or edit an existing codebase, use a coding agent with local file access above.

For manual installation, copy the complete `gemini-decision/` folder (`SKILL.md`, this `README.md`, `LICENSE`, `references/`, and `agents/`) into your application's skills directory, backing up any previous version before replacing it. [SKILL.md](SKILL.md) holds the agent's operating instructions and loads files under `references/` as needed.

Once installed, open your project and ask in plain English:

```text
Use the gemini-decision skill to assess where Gemini Decision 1 could replace
fragile prompt parsing or separate OCR/transcription steps in this project.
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
