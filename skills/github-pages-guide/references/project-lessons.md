# Originating project lessons

These historical examples explain design choices across three educational sites. They are optional context, not templates or claims about current deployments.

## Separate intelligence and search

[Visit Separate Intelligence and Search](https://goolamabbas.github.io/separate-intelligence-and-search/).

Across 55+ PRs and multiple reader and cold-eyes reviews, placing an architecture diagram and full provider catalog between the proof and the first action caused non-technical readers to lose momentum, a single domain example alienated readers outside that domain, and a parenthetical custom MCP URL inside 1-click GUI steps misled beginners into thinking they had to paste a URL. Moving to **Hero → Multi-persona proof tabs → Pre-selected starter prompt → Zero-plumbing 1-click setup** fixed conversion while keeping deep reference detail inside expandable sections and companion guides.

Transferable lesson: beat the status quo before explaining architecture, keep 1-click GUI steps free of raw backend URLs, and match navigation and proof examples to the reader's immediate job.

## Portable LLM Council

[Visit Portable LLM Council](https://goolamabbas.github.io/portable-llm-council/).

Reader and hostile-skeptic audits caught four recurring traps: zero above-the-fold visual artifacts of the finished `.html` report; audit telemetry (like clean-room `"0 tool calls"` notes and `found / declined / missed` counts) leaking onto landing pages instead of living on a dedicated verification page with `evidence/*/summary.json` reconciliation; blanket `min-width: 580px` table rules that passed page-width checks while clipping columns on phones; and subtle drift between front-door summary numbers (`6 → 15`), raw run artifacts, and bundled reference pages. Separating outcome, worked example, and verification across three layers—and enforcing automated CI plus container-clipping browser QA—resolved them cleanly.

Transferable lesson: lead with a real visual artifact of the payoff, isolate audit telemetry from reader onboarding, audit table containers (not only page width), and reconcile every summary claim against raw artifacts and rendered subpages.

## Curated Skills

[Visit Curated Skills](https://goolamabbas.github.io/curated-skills/).

An early version listed five unrelated skills in one flat two-column grid (leaving an orphan fifth card), opened with a defensive disclaimer box, and asked non-programmers to unzip an entire repository manually. Splitting the catalogue into everyday vs. builder groups, replacing weak synthetic snippets with live-observed outputs, and offering verified per-skill ZIP uploads alongside a 1-line install prompt made the site usable for non-programmers without losing developer depth.

Later external audits and mobile QA on `pplx-decision` and the builder skills surfaced three more concrete catches: adding `position: relative` to `.table-scroll` stops `position: absolute` `.sr-only` spans inside scrolled tables from expanding mobile viewports past `390px`; asserting exact `window.innerWidth === 390` catches silent Chrome mobile zoom-out; and replacing fictional walkthrough fixtures with live-recorded API artifacts plus an uncollapsed first-screen `curl` eliminates both defensive hedging and fixture-vs-reality drift.

Transferable lesson: group multi-audience catalogues by reader job, verify live app install flows before writing setup steps, assert exact `window.innerWidth === 390` in mobile QA, and back developer walkthroughs with runnable calls and real recorded outputs.

## Apply selectively

Carry over useful principles, not repository URLs, provider-specific content, council methodology, exact colours, or page counts. Do not modify the originating sites as an implicit part of applying these lessons elsewhere.
