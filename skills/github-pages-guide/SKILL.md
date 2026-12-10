---
name: github-pages-guide
description: Build or refine educational GitHub Pages sites from repository content. Use for explanatory guides, skill catalogues, and documentation sites where reading flow and source fidelity matter; not for full web apps, and keep small typo or link fixes lightweight.
---

# GitHub Pages Guide

Help readers understand the subject and reach a useful next step. Adapt the site to its audience, maintained content, and existing visual conventions. Inspect only what the requested change needs, and preserve approved copy during layout-only changes.

## Shape the reader journey

- **Lead with why it matters:** Open Sentence 1 with the sharpest reader payoff (or the silent cost of the status quo), not a defensive disclaimer strip or slogan. Flow **Hero → Proof → First Action** before architecture, telemetry, or deep reference detail.
- **Match structure to the job:**
  - *Explanatory guides:* Use progressive disclosure when evidence is deep (outcome on the landing page, worked example on a sample page, detailed verification on a dedicated page).
  - *Multi-audience catalogues:* Group items by audience or reader job rather than dumping unrelated entries into one flat grid or leaving awkward orphan cards.
  - *Reference and developer guides:* Put a real artifact or runnable example early so builders can verify the payoff in the first minute.
- **Remove onboarding friction:**
  - Put prerequisites, OS caveats, and direct download links visibly in Step 1 rather than buried in collapsed drawers.
  - Order setup paths for the primary audience: lead with GUI or zero-terminal steps when non-programmers are included, and lead with local CLI or coding-agent setup for developer-only repos.
  - When documenting a skill or tool catalogue, match personal vs. project install scope to the reader's job and keep raw backend URLs out of 1-click GUI steps.
  - When one proof example alienates other personas, use compact persona tabs or clearly labelled entry points that jump straight to ready-to-paste starter prompts.

## Write for readability

- Give each section one clear job. Cut repeated explanations, defensive caveats, and redundant summary strips that repeat adjacent cards.
- Write plain, confident prose without textbook hedging or insider jargon. Tighten or replace weak passages rather than bolting on walls of text.
- Use consistent names, headings, and directional indicators (`→` another site page, `↓` or `↑` on-page jump, `↗` external source, and an explicit download label or distinct icon such as `⤓` for file downloads).
- Keep top navigation to 3–4 single-line internal anchors; drop links duplicating the primary hero CTA, and avoid cold jumps to raw GitHub when an on-page value or install section exists.
- Treat reference sites as visual direction, not templates to copy. Choose typography, contrast, and responsive layouts for legibility without imposing a fixed palette.

## Protect source fidelity

- **Single source of truth:** Derive repeated prompts, tables, commands, and guides from maintained repository files rather than separately edited copies. Do not introduce a new framework when the repo's existing build works.
- **Reconcile on every change:** When a name, procedure, version, or capability changes, search maintained sources, rendered reference subpages, and installation docs so no contradictions remain.
- **Verify live before claiming:** Check external URLs, plan tiers, pricing, and app onboarding steps against current official docs. State plan-gated limits consistently wherever they apply.
- **Keep evidence honest:** Preserve dates, attribution, licenses, and clear boundaries between illustrative fixtures, live outputs, and editorial summaries. Cite exact tested versions beside historical benchmarks, and note clearly when a docs-only patch wraps earlier test artifacts. An editorial edit does not count as fresh verification.

## Finish the authorized task

- **Honor scope:** For preview-only requests, build, inspect, fix defects, and deliver a working local preview without publishing. For authorized publication, finish deployment and live verification without adding extra approval pauses.
- **Review before shipping:** Read changed rendered passages as continuous prose and walk the page as the intended visitor. For major launches or persuasive guides, pair with `cold-eyes-audit` (or `minto` for structural rewrites) as an optional separate pass, then stop once concrete blockers are resolved.
- **Verify and report:** Check source fidelity, links, and responsive layouts proportionately (see [references/implementation.md](references/implementation.md)). When planning structure or drafting copy without local repository access, deliver concrete recommendations and copy clearly marking build/browser checks as not run. Report the local or live URL, what changed, checks run, and any remaining limitations.

## Conditional references

- Read [implementation.md](references/implementation.md) when changing links, Markdown/CSS rendering, copy controls, installers/checksums, GitHub Pages deployment, or QA checks.
- Read [project-lessons.md](references/project-lessons.md) only when concrete historical examples would clarify a design trade-off.
