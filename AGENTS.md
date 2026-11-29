# Curated Skills — Repo Rules

- **Audience & voice:** Write for everyday AI users (non-programmers using Claude, ChatGPT Desktop, OpenCode, Command Code, or any Agent Skills app) as well as builders. Keep prose plain, confident, and free of defensive hedging or insider jargon.
- **Verify live before claiming:** Check external URLs, plan availability, and app skill-directory paths against official documentation before writing or updating onboarding copy.
- **Single sources of truth:** Skill guides live in `skills/*/README.md` (and `docs/pplx-decision/*.md` for `pplx-decision`); installation rules live in `install.md`. Never edit `_site/` directly.
- **Markdown gotcha:** Never put paired single tildes (`~...~`) on the same line; GFM renders them as `<del>` strikethroughs (write `about ...`).
- **Build & QA:** Run `cd site && npm ci --ignore-scripts && npm run build`. Verify 0 broken internal links/anchors, 0 `<del>` tags in `_site/**/*.html`, and clean desktop + mobile layouts before opening a PR.
- **Skill packaging:** Keep each skill folder name identical to its `SKILL.md` frontmatter `name`, and keep `LICENSE` inside every skill folder. Run `python3 scripts/package-skills.py` to generate deterministic per-skill `.zip` files and `SHA256SUMS` in `dist/` for GitHub Releases.
- **Preserve historical records:** Do not modify `examples/pplx-question-grouping/` or `records/pplx-question-grouping/` unless explicitly asked.
- **Shipping workflow:** Work on a feature branch, open a PR, merge via `gh pr merge --merge --delete-branch`, and confirm the GitHub Pages workflow deploys cleanly. Do not enable GitHub's repo-level "Automatically delete head branches" setting.
