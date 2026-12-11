# Install skills from Curated Skills

Instructions for the AI assistant receiving an installation request for one or more skills from `https://github.com/goolamabbas/curated-skills`.

Available skills in this repository:

- `minto` — Structure drafts, memos, and proposals around a clear answer and supporting logic.
- `xray` — Analyze public news for incentives, evidence, competing explanations, and forecasts.
- `cold-eyes-audit` — Run a pre-publication audit (hostile claim-vs-evidence check, first-60-seconds reader friction, plus an optional Agent Skill pack check) on any public draft.
- `agents-md-author` — Draft, audit, or prune `AGENTS.md` project instructions.
- `github-pages-guide` — Build or refine educational GitHub Pages sites from repository content.
- `pplx-decision` — Build, evaluate, or port applications using Perplexity Decisions (`/v1/decisions`).
- `gemini-decision` — Build and evaluate multimodal decision-model apps using Google's Gemini Decisions API (`gemini-decision-1`).
- `exa-decision` — Build web-grounded decision workflows using Exa Decisions (`POST /search` `decisions` + `outputSchema` and hosted Exa MCP `web_search_advanced_exa`).

Each skill installs instructions and reference material only. None of these skills install runtime packages, create accounts, store credentials, or run paid API calls.

## Choose the skill and destination scope

1. Identify which skill(s) the user requested (`minto`, `xray`, `cold-eyes-audit`, `agents-md-author`, `github-pages-guide`, `pplx-decision`, `gemini-decision`, `exa-decision`, or all eight). If the user did not name a skill, ask which skill they want before downloading.
2. Honor the scope requested by the user or project instructions:
   - Treat **"for all my projects"** (or "globally" / "personally") as a personal installation for the **current application** only (do not write into every application on the machine).
   - For project-only installation, use the current application's project skills folder:
     - Claude Code: `<project>/.claude/skills/<skill>`
     - Codex / ChatGPT Desktop: `<project>/.agents/skills/<skill>`
     - OpenCode: `<project>/.opencode/skills/<skill>` (also discovers `<project>/.agents/skills/<skill>` and `<project>/.claude/skills/<skill>`)
     - Command Code: `<project>/.commandcode/skills/<skill>` (or `<project>/.agents/skills/<skill>`)
     - Google Antigravity: `<project>/.agents/skills/<skill>`
   - For personal (all-projects) installation, consult the current application's documented personal skills directory:
     - Claude Code: `~/.claude/skills/<skill>`
     - Codex / ChatGPT Desktop: `~/.agents/skills/<skill>`
     - OpenCode: `~/.config/opencode/skills/<skill>` (also discovers `~/.agents/skills/<skill>` and `~/.claude/skills/<skill>`)
     - Command Code: `~/.commandcode/skills/<skill>` (also discovers `~/.agents/skills/<skill>`)
     - Google Antigravity: `~/.gemini/config/skills/<skill>`
   - If scope is unspecified inside an open project, prefer project scope and state that choice clearly (or ask if the user asked for an everyday writing/reading skill like `minto`, `xray`, or `cold-eyes-audit` where personal scope may be preferred). If no project is open, install personally or confirm first.
3. If a sandbox blocks writes to the chosen directory, request permission for that specific path using the application's normal prompt. Do not disable sandbox protections, switch scope silently, or alter global settings to work around a blocked write.

## Obtain and verify the release package

1. Resolve the latest stable published GitHub release of `goolamabbas/curated-skills` (exclude draft and prerelease entries). Do not silently install a lone `SKILL.md` or an untagged `main` checkout.
2. Download `<skill>.zip` and `SHA256SUMS` from that release into a temporary directory using `gh release download`, the GitHub Releases API, or ordinary HTTPS (`https://github.com/goolamabbas/curated-skills/releases/latest/download/<skill>.zip` and `.../SHA256SUMS`).
3. Verify the SHA-256 checksum of `<skill>.zip` against the matching entry in `SHA256SUMS` (same-repo hashes verify download integrity, not independent code signing). Stop and report if an asset is missing, the release is unreachable, or the checksum does not match.
4. Inspect archive entries before extracting: reject absolute paths, `..` traversal, and symlinks escaping the folder. Confirm the ZIP unpacks a single top-level `<skill>/` folder containing `SKILL.md` and `LICENSE` (plus any bundled `references/` or `agents/` subfolders).

## Install safely

1. Check whether `<destination>/<skill>` already exists (including symlinks). If it exists, compare its files with the verified package:
   - If every file already matches, report that the skill is already up to date and make no changes.
   - If it differs, back up the existing folder **outside** active skill-discovery directories (for example, in a timestamped backup folder under `/tmp/` or a user-specified backup directory). Preserve local customizations and ask before overwriting uncertain custom edits.
2. Install the complete verified `<skill>/` folder. On updates, replace the folder cleanly rather than overlay-merging so removed files do not linger.
3. Compare the installed file list and contents against the extracted release package. Report the release tag, exact destination path, SHA-256 verification status, and any backup location.

## Verify discovery separately

Check that the application discovers the installed skill (via its skill list or in a fresh chat/session). Watch for duplicate skill names in another scope so a personal copy is not mistaken for a project copy or vice versa. If the app needs a fresh chat or reload to pick up the new skill, tell the user.

File equality confirms installation, not discovery or runtime execution. Do not run web searches or paid API calls merely to verify installation.

If the current environment has no local filesystem access (such as a web-only chat), state that limitation and point the user to the verified `<skill>.zip` download on [GitHub Releases](https://github.com/goolamabbas/curated-skills/releases/latest) so they can upload it directly in Claude on plans that support custom skill uploads (check Anthropic's current plan availability; after enabling **Settings → Capabilities → Create and edit files**, or organization settings on Team/Enterprise plans, open **Customize → Skills → + Create skill → Upload a skill**).
