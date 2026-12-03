# Originating project lessons

These historical examples explain design choices in two educational sites. They are not required reading, templates, or claims about current deployments.

## Separate intelligence and search

[Visit Separate Intelligence and Search](https://goolamabbas.github.io/separate-intelligence-and-search/).

Over 55+ PRs and multiple reader and cold-eyes reviews, placing an architecture diagram and full provider catalog between the proof and the first action caused non-technical readers to lose momentum, a single domain example alienated readers outside that domain, and a parenthetical custom MCP URL inside 1-click GUI steps misled beginners into thinking they had to paste a URL. Moving to **Hero → Multi-persona proof tabs → Pre-selected starter prompt → Zero-plumbing 1-click setup** fixed conversion while keeping deep reference detail inside expandable sections and companion guides.

Transferable lesson: beat the status quo before explaining architecture, keep 1-click GUI steps free of raw backend URLs, and match navigation and proof examples to the reader's immediate job.

## Portable LLM Council

[Visit Portable LLM Council](https://goolamabbas.github.io/portable-llm-council/).

Reader and hostile-skeptic audits caught four recurring traps: zero above-the-fold visual artifacts of the finished report; audit telemetry leaking onto the landing and sample pages instead of living on a dedicated verification page; blanket table `min-width` rules that passed page-level overflow checks while clipping columns inside grids and phones; and subtle drift between front-door summary numbers, raw run artifacts, and bundled reference pages. Separating outcome, worked example, and verification across three layers — and enforcing automated CI + container-clipping browser QA — resolved them cleanly.

Transferable lesson: lead with a real visual artifact of the payoff, isolate audit telemetry from reader onboarding, audit table containers (not only page width), and reconcile every summary claim against raw artifacts and rendered subpages.

## Curated Skills

[Visit Curated Skills](https://goolamabbas.github.io/curated-skills/).

An early version listed five unrelated skills in one flat two-column grid (leaving an orphan fifth card), opened with a defensive disclaimer box, and asked non-programmers to unzip an entire repository manually. Splitting the catalogue into everyday vs. builder groups, replacing a weak synthetic snippet with a side-by-side live-observed example, and offering verified per-skill ZIP uploads alongside a 1-line install prompt made the site immediately usable for non-programmers without losing developer depth.

A later external audit and mobile QA pass on the `pplx-decision` guide also surfaced two technical lessons: adding `position: relative` to `.table-scroll` stops `.sr-only` external-link spans inside scrolled tables from silently widening mobile viewports past `390px`, and replacing fictional walkthrough fixtures with live-recorded API artifacts plus an uncollapsed first-screen `curl` call eliminates both defensive hedging and fixture-vs-reality drift.

Transferable lesson: group multi-audience catalogues by reader job, verify live app install flows before writing setup steps, assert exact `window.innerWidth === 390` in mobile QA, and back developer walkthroughs with runnable calls and real recorded outputs.

## Apply selectively

Carry over useful principles, not repository URLs, provider-specific content, council methodology, exact colours, or page counts. Do not modify the originating sites as an implicit part of applying these lessons elsewhere.
