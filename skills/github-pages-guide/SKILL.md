---
name: github-pages-guide
description: Build or refine educational GitHub Pages sites from repository content. Use for explanatory guides, skill catalogues, and documentation sites where reading flow and source fidelity matter.
---

# GitHub Pages Guide

Help readers understand the subject and take a useful next step. Adapt the site to its audience, maintained content, and existing visual conventions. Inspect only what the requested change needs; preserve approved copy during layout-only changes.

## Choose the reader journey

Lead Sentence 1 of the opening with the sharpest "why this matters" insight, make clear who the site is for and what readers can do here, and land a clear payoff instead of cutting off abruptly or opening with a defensive disclaimer strip. Prefer concrete descriptions to slogans. When persuading readers to adopt a new habit or tool, the real competitor is the status quo ("the default is good enough"): lead with the silent cost of the status quo, then flow **Hero → Proof → First Action** before architecture diagrams, telemetry, or full catalogs. Choose an information structure suited to the task:

- Introductions explain the idea with enough context, concrete examples, and honest boundaries to make the next action meaningful. Enforce 3-layer progressive disclosure when evidence is deep: outcome on the landing page, worked example on a sample page, and detailed telemetry or confounds on a dedicated verification page.
- Catalogues help visitors choose a relevant item quickly. When a collection spans distinct audiences (such as everyday users and developers), group items by audience or job rather than dumping unrelated entries into one flat grid or leaving awkward orphan cards.
- Reference pages prioritize lookup and navigation; procedures follow dependencies.

Show one real visual artifact of the finished payoff early (in the hero or worked example) and order sample outputs by reader payoff rather than run speed. When a single proof alienates other reader personas, use a compact 2–3 tab switcher (keeping page height flat) whose call to action jumps straight to a visible, pre-selected, ready-to-paste starter prompt rather than forcing beginners to invent placeholders or dig into collapsed drawers.

Provide a complete, friction-free route to the reader's first useful action. When non-programmers are part of the audience:
- Put GUI, 1-click, or verified package-upload paths ahead of terminal or manual steps (tucking CLI, custom endpoints, and manual paths inside collapsible `<details>` drawers). Keep raw backend URLs and deprecated legacy endpoints completely out of primary 1-click GUI steps so non-coders never think they need to paste a URL.
- Put prerequisites, OS caveats, and direct app download links visibly in Step 1 (never buried in a collapsed later drawer), and tell non-coders how to open any saved output file (such as an `.html` report).
- Check whether agent install prompts for general-purpose skills default to project-only or personal/global scope (for example, `"for all my projects"`) so everyday users do not lose the setup when switching folders.

Put warm, concrete definitions where they help without stalling momentum before the primary call to action. Choose page count, navigation, and calls to action from the content rather than copying another site’s sequence.

For explanatory arguments, group supporting ideas beneath clear conclusions, check logical order and evidence, and preserve justified uncertainty. Use the Minto skill when explicitly requested or when a substantial argument needs its fuller method, and the Cold-Eyes Audit skill when a public guide needs a separate beginner-UX and claim-vs-evidence review; neither is a dependency for ordinary copy, layout changes, or a working site.

## Reader experience

Give each section one clear job. Cut repeated explanations, defensive caveats, and redundant summary strips that repeat what sits directly above or below them (especially numbered badges that collide on mobile). Write plain, confident prose that articulates why the project is valuable rather than underselling it with textbook hedging or insider jargon. When improving an existing section, tighten or replace prose rather than bolting on walls of text.

Use consistent names and headings that help readers predict the content. Prefer a relatable, audience-appropriate example when it explains more than extra prose; distinguish illustrative examples from observed results. Add search, filtering, or interactive builders only when a reader need justifies their implementation and upkeep.

Treat reference sites as visual direction, not permission to copy their claims, branding, or content. Reuse approved project conventions; otherwise choose typography, spacing, contrast, and responsive layouts for legibility. Avoid imposing a fixed palette or page template.

## Navigation and links

Keep top navigation to 3–4 clean, single-line internal anchors. Drop links that duplicate the primary hero call to action, and avoid cold jumps straight to raw GitHub repositories from top nav or bottom CTA cards when an on-page value or install section exists. Link rendered source or reference subpages back to their parent guide rather than blindly to the site root.

Match link wording and directional arrows consistently (`→` another site page, `↓` or `↑` on-page jump, `↗` external source, `↓` download). Ordinary internal navigation and section links stay in the same tab. Prefer the site's rendered edition for reading, with separately labelled repository source links where useful.

Follow the user's preference or a consistent existing convention for external links. Without one, use normal same-tab navigation unless readers need a supporting resource alongside the current page. Use `rel="noopener noreferrer"` with `target="_blank"`, and keep `(opens in a new tab)` labels screen-reader-only rather than visually cluttering cards, prose, or footers. Preserve downloads, fragments, and non-web links.

## Maintained content

Identify the authoritative content and existing build approach before changing the site. Derive repeated prompts, tables, commands, and outputs from their maintained source where practical. Avoid separately maintained copies that can drift. When a name, term, label, procedure, packaging, or supported behavior changes, search maintained sources and templates for related occurrences and reconcile affected guides, examples, and links. Prefer links to authoritative procedures over repeated copies. Source content may be Markdown, structured records, templates, or another project format; do not introduce a new framework just to use this skill.

Verify external claims, URLs, plan availability, pricing, and tool onboarding steps against current official documentation before writing or revising them. State plan-gated boundaries consistently on every page, card, or prompt that relies on them. Whenever front-door evidence or setup changes, audit rendered reference subpages and `install.md` for contradictions; cite the exact tested version next to historical benchmark numbers, and add one plain sentence when a docs-only patch wraps earlier test artifacts. Keep presentation copy distinguishable from source material. Preserve dates, attribution, licenses, limitations, and the distinction between fictional scenarios, actual outputs, and editorial summaries. An editorial or visual revision does not establish fresh factual verification. Make clear what verification dates cover, and do not imply that one observed example establishes broader compatibility or reliability. Flag missing or conflicting source material rather than silently inventing it.

## Finish the authorized task

Infer scope and completion from the request. For a preview-only task, finish the implementation, inspect it, fix relevant problems, and provide a working local preview without publishing. For authorized publication, continue through deployment and live verification without an extra approval pause. Earlier publication approval does not override a later preview-only request.

Use incremental previews when requested or useful to resolve design uncertainty; do not impose approval for each page on an authorized whole-site task. Before completion, read the changed rendered passages as continuous prose, then follow the pages as the intended visitor: can they identify the purpose, understand unfamiliar terms, and reach the intended action without contradictory instructions or unnecessary detours? For public launches or persuasive guides, run two separate cold-eyes passes (beginner first-60-seconds UX and skeptical claim-vs-evidence check) before shipping, then stop synthetic auditing once concrete blockers are fixed. Successful builds and link checks do not establish editorial consistency. Check source fidelity, links, and interactions proportionately. Correct misleading content and broken journeys before optional enhancements; stop once the authorized outcome is verified rather than expanding a modest guide into a comprehensive product. Report the URL, material limitations, and whether the result is local or published.

## Conditional references

- Read the relevant sections of [implementation.md](references/implementation.md) for link handling, copy controls, anchors, Markdown/CSS pitfalls, accessibility, GitHub Pages deployment, and publication checks.
- Read [project-lessons.md](references/project-lessons.md) only when examples of the originating design decisions would help. Those examples do not prescribe a new site's design.
