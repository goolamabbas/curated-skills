# Changelog

## v0.14.0

- Minto is now the only featured skill and download. Its package is unchanged. AGENTS.md Author has been retired from the public collection. Its former guide address explains the change.

## v0.13.0

- Removed the Perplexity and Gemini decision skills from the collection and downloads. The decision guides, technical references and examples remain at their existing web addresses. Minto and AGENTS.md Author are unchanged.

## v0.12.0

- Retired the standalone Exa Decisions skill from installation and release downloads. Its tutorial, developer references and recorded examples remain available. Updated the Search link and removed retired skill recommendations from Gemini and Perplexity.

## v0.11.0

- Retired Xray and Cold-Eyes Audit from the directory and current downloads. Earlier versions remain in Git. Old guide links lead to retirement notices.

## v0.10.0

- Retired GitHub Pages Guide from the collection and current downloads. The [last published version](https://github.com/goolamabbas/curated-skills/tree/v0.9.1/skills/github-pages-guide) remains in Git. Existing guide links explain the retirement.

## v0.9.1

- AGENTS.md Author keeps inferred permissions out of drafts and distinguishes receiving a rule from acting on it. The guide follows one homepage edit through a working miniature site.

## v0.9.0

- Try Cold-Eyes Audit on a discarded Minto draft. Compare a fresh reader’s takeaway with the author’s goal, then try the two messages on your own draft.
- The skill now separates necessary fixes from optional suggestions and revisits the first reading when you explain your aim. Evidence checks and guidance for API guides and skill packages remain available.

## v0.8.6

- Compare Gemini Decision 2 and Gemini 4 Neon High and Low across 72 direct API calls. The narrated charts show round one. Published timings and usage cover all three rounds.
- The Gemini skill now checks that cost and latency comparisons measure the same work, including reasoning tokens and the cost of adding a check to an existing call.

## v0.8.5

- Try eight narrated charts in the Gemini Decisions guide. Compare recorded Gemini Decision 2 and Gemini 4 Neon judgments and see how a publishing tool could flag a discrepancy.
- The Gemini skill now helps builders find repeated checks, compare an existing workflow and migrate from Decision 1. Updated probability bounds, rating confidence, video support and grouping guidance. Preserved the original Decision 1 results.

## v0.8.4

- **Exa Decisions** now covers plain-English comparisons and software workflows. The guide follows a fictional room search from a hire listing to a separate access guide. The skill preserves earlier findings and checks source scope before acting on a score.
- Corrected Exa confidence, highlight length and region guidance. The historical thresholds are a comparison example. Added offline response checks and clarified which data the live verification script saves.

## v0.8.3

- **`agents-md-author` cross-layer deduplication (`skills/agents-md-author/SKILL.md`):** Extended `Future value & bloat smells` to flag dated model-specific workarounds and rules already guaranteed by user-global or harness-native defaults across every harness working in a repo—while explicitly warning not to drop a shared rule just because one harness covers it natively.
- **Cross-harness `AGENTS.md` audit (`AGENTS.md`):** Added concrete editorial guardrails (avoiding insider slang like `"receipts"` and reserving `"interactive"` for input-driven features), added a concise `Independent judgment` rule, clarified `docs/*/guide.md` (`guideSource`) routing, pruned stale check/packaging inventories already enforced and explained by scripts, and noted that `scripts/run-decision-smoke.mjs` refreshes only the Jev comparison (`examples/pplx-decision-smoke/README.md` covers the remaining Perplexity examples).

## v0.8.2

- **Sharper hero & per-skill hooks (`README.md`, `site/build.mjs`, `skills/{cold-eyes-audit,xray,agents-md-author}/README.md`):**
  - Replaced the catalogue and homepage openers with the plain-English "why prompt libraries break → portable plain-text Agent Skills" framing, and led the Decision Models track with *"Stop asking prose generators for brittle JSON when you just need a calibrated score."*
  - Elevated the fresh-chat blind-spot insight to the top of `cold-eyes-audit`, surfaced **benefiting is not causing** and **truth is separate from placement** in `xray`'s opener and card, and opened `agents-md-author` with the 1-month bloat pattern plus its three pruning rules.
- **Cross-repo freshness, app onboarding parity & Substack link (`README.md`, `install.md`, `site/build.mjs`, all 8 `skills/*/README.md`, all 3 `docs/*/guide.md`):**
  - Updated companion-guide links in `xray` and `cold-eyes-audit` to **`Keep Your AI. Upgrade How It Searches.`** with 5-minute hosted MCP setup wording and direct `multi-provider-research` links.
  - Harmonized supported app lists and manual folder tables across the repo to use `Grok Build (formerly Cursor)`, add `Google Antigravity` (`~/.gemini/config/skills/` personal, `.agents/skills/` project), and align Claude's custom-skill-upload plan-tier caveat across every install block.
  - Added a `Substack` link (`https://goolamabbas.substack.com/`) to the site footer and README intro.

## v0.8.1

- **Homepage audience jump links (`site/build.mjs`, `site/style.css`):** Added a subtle `"Jump to:"` pill bar in the hero (`Everyday writing & reading ↓`, `Agent & site craft ↓`, `Decision models & APIs ↓`) wired to semantic group anchors (`#skills-everyday`, `#skills-craft`, `#skills-decisions`), with `>= 44px` mobile tap targets so builders can skip straight to craft or decision-model skills without disturbing the everyday Minto before-and-after flow.
- **Selective skill deduplication (`skills/agents-md-author/`, `skills/pplx-decision/`):**
  - Trimmed `skills/agents-md-author/SKILL.md` from `1,297` to `994` words (`-23%`) by collapsing 3–4× repeated statements while preserving every distinct rule, destination table, prose-vs-code test, fire-point routing, root-cause taxonomy, pasted-text fallback, and observable loader check.
  - Deduplicated repeated SDK-typing, grouping, and error-parsing paragraphs across `skills/pplx-decision/references/{implementation,locate,porting-from-typesafe,web-grounding}.md` to point to `api-snapshot.md` as the single canonical source.

## v0.8.0

Full-collection quality, standalone ZIP portability, and site-engineering upgrade addressing the 10 December 2026 Antigravity whole-repo cold-eyes audit:

- **All 8 skills — standalone ZIP portability & onboarding parity:** Replaced all 16 escaping `../` and `../../` relative links across 5 skill `README.md` files (`minto`, `xray`, `cold-eyes-audit`, `agents-md-author`, `github-pages-guide`) with canonical site URLs (self-contained in standalone ZIPs and automatically rewritten to relative same-tab links on GitHub Pages); aligned Claude Team/Enterprise organization-settings caveats across all 8 skills.
- **Decision skills (`exa-decision`, `gemini-decision`, `pplx-decision`):**
  - `exa-decision`: Replaced unreachable `<= 0.15` auto-reject threshold on `choice`/`score` with per-type bands, documented REST `contents.highlights.maxCharacters` + `outputSchema` request/response contracts, added `401`/`403`/`429`/`5xx`/fail-closed operational rules, removed the unrecorded `"65%"` / `"23 KB"` MCP baseline claim, and deduplicated doc-refresh guidance.
  - `gemini-decision`: Split non-retryable HTTP `401`/`402`/`403` from retryable `429`/`5xx`, fixed JS `@google/genai` `apiVersion: "v1beta"` option casing in `SKILL.md`, updated audio fixture clip duration (`12-second clips`), added `exa-decision` exclusion, and updated `README.md` to the 4-surface comparison.
  - `pplx-decision`: Fixed Python `DecisionsClient` (`_acquire_slot()` sleeps outside `self._lock`, `ReadTimeout`/`504` retries gated on non-grounded calls to avoid double-billing, guarded `resp.json()`, raises on unexpected `4xx`, captures `x-request-id`), added explicit live-call spend guard and symmetric sibling exclusions to `SKILL.md`, and separated 5-run medians from single-run latencies in `references/api-snapshot.md`.
- **Everyday & craft skills (`minto`, `xray`, `cold-eyes-audit`, `agents-md-author`, `github-pages-guide`):**
  - Resolved 4 instruction conflicts (`minto` short-draft rewrite shortcut vs. review-only scope; `xray` `predict` access to `references/strategic-analysis.md` + offline date fallback; `agents-md-author` observable loader check + pasted-text fallback + negative trigger clause; `github-pages-guide` download vs. jump arrow separation + browser-skip/non-disk fallback + negative trigger clause).
  - De-overfitted `cold-eyes-audit` (`model/harness` -> `model or app`, split 84–97w bullets, clarified `verified defect` across Passes 1–3, aligned Pass 3 auto-trigger wording, trimmed `agents/openai.yaml` `short_description` to `59` chars).
- **Site, QA, CI & evidence reconciliation (landed in PRs #31–#32 and hardened here):** Fixed raw Markdown leaking in guide hero subtitles/meta tags, cleaned HTML-entity heading slugs (`-amp-`/`39`), fixed GitHub 404 `[MIT](LICENSE)` links, reconciled smoke fixture citations and latencies, upgraded workflows to Node 24 actions, and hardened both `scripts/check-site.mjs` and `scripts/package-skills.py` to enforce standalone skill-folder link containment, metadata/YAML validity, image/anchor/duplicate-ID checks, and zero leaked Markdown.

## v0.7.2

- Reorganize `docs/exa-decision/guide.md` around a curiosity-first mental model and add the self-checking research-loop pattern to `skills/exa-decision/SKILL.md`:
  - **Guide reading order (`docs/exa-decision/guide.md`):** Leads with "search as a decision primitive" (`Retrieve → Judge → Act`, System One Jev vs. System Two LLM), the **five classes of questions** it unlocks (including self-checking research loops), and plain-English hosted MCP usage before the direct API `curl` (tucking the full 60-line dual-request `curl` into a clean `<details>` block while keeping all live 9 December smoke receipts, engineering rules, and 4-surface comparison intact).
  - **Skill update (`skills/exa-decision/SKILL.md`):** Added the self-checking research-loop pattern (re-search/widen domains on low `evidence_sufficiency`) and reinforced plain-English-to-`decisions` translation for MCP chat sessions (`730` words total).

## v0.7.1

- Fold five field-tested upgrades into `skills/cold-eyes-audit/` (`SKILL.md` kept tight within its existing word budget, synced with `README.md`):
  - **Pass 1 (`X -> Y` symmetry & public evidence labels):** Require matching units, denominators, time windows, and execution setups across comparison badges, and verify that every cited public log, transcript, or receipt exists at its public URL and matches its label (`"raw log"` vs. `"verification summary"`).
  - **Pass 2 (test-artifact framing, rendered/OG parity & post-pivot drift):** Flag headlines, subheads, or tab labels that lead with specific lab benchmarks instead of the universal question class; inspect `<title>`, `og:*`, `og:image`, rendered HTML (for leaked Markdown syntax), and tab wrapping on web pages; and spot-check inner pages, metadata, and starter prompts for fossilized wording after a positioning pivot.

## v0.7.0

- Add **`exa-decision`** as the 8th curated skill and third sibling in the Decision Models family, covering web-grounded calibrated judgments via Exa Decisions (`POST /search` `decisions` + `outputSchema`, and hosted Exa MCP `web_search_advanced_exa`, powered by TypeSafe's Jev model):
  - **Installable skill (`skills/exa-decision/`):** Added `SKILL.md`, `README.md`, `LICENSE`, `agents/openai.yaml`, `references/api-and-mcp-snapshot.md`, and `references/evaluation-and-thresholding.md` covering Retrieve -> Judge -> Act craft, pairing `decisions` with `outputSchema`, `decisionPrompt` domain disambiguation, `evidence_sufficiency` gating (catching uniform choice ties on nonexistent entities), hosted MCP `?tools=` opt-in (avoiding accidental billable `agent_run`), `highlightsMaxCharacters` payload hygiene, and ZDR/HIPAA/EU gates.
  - **Reader guide, live smoke checks & runner (`docs/exa-decision/guide.md`, `examples/exa-decision-smoke/`, `scripts/run-exa-smoke.mjs`):** Verified live on 9 December 2026: dual `POST /search` (`auto`, `decisions` + `outputSchema` in one `$0.007` call), nonexistent-entity thin-coverage check (`0.3333` tie + `evidence_sufficiency = 0.02`), and compact hosted MCP Playwright check (`5,747` bytes), with clean cross-links back to [Separate Intelligence & Search](https://goolamabbas.github.io/separate-intelligence-and-search/) and [multi-provider-research](https://github.com/goolamabbas/multi-provider-research).
  - **Four-surface comparison & balanced `3 + 2 + 3` homepage (`docs/pplx-decision/{model-comparison.md,guide.md}`, `docs/gemini-decision/guide.md`, `site/build.mjs`, `site/og-card.png`, `README.md`, `install.md`, `ATTRIBUTION.md`, `AGENTS.md`):** Added Exa Decisions to the cross-provider comparison, grouped the 8 skills into **Everyday (3)**, **Agent & site craft (2)**, and **Decision models (3)**, and refreshed `site/og-card.png` for all 8 skills.

## v0.6.0

- Add **`gemini-decision`** as the 7th curated skill (3 everyday + 4 builder), covering Google's natively multimodal Gemini Decisions API (`gemini-decision-1`, `v1beta`):
  - **Installable skill (`skills/gemini-decision/`):** Added `SKILL.md`, `README.md`, `LICENSE`, `agents/openai.yaml`, `references/api-snapshot.md`, and `references/multimodal-and-evaluation.md` covering `input` Content blocks, `true_description`/`false_description` `noul` bounds (`0.01`–`0.99`), alphabetical `choice` key sorting, raw top-probability `confidence`, `low` vs. `medium` resolution budgeting, and HTTP `400` safety-block handling.
  - **Reader guide & live multimodal fixtures (`docs/gemini-decision/guide.md`, `examples/gemini-decision-smoke/`):** Generated and tested self-contained MIT-licensed fixtures live against `gemini-decision-1` on 8 December 2026: 1-page A4 draft invoice PDF (`low` vs. `medium`), customer-return mug photo + JSON (`low` vs. `medium`), two raw M4A voicemails (zero transcription step), public MP4 video clip, and the 3 shared support-triage tickets + question-independence, repeat-stability, and option-order checks.
  - **Three-provider comparison (`docs/pplx-decision/{model-comparison.md,guide.md,worked-example.md}`):** Expanded the decision-model comparison and 3-ticket walkthrough to cover Perplexity v1.3, TypeSafe/Jev 1.14, and Gemini Decision 1 side by side with recorded live numbers and all three `confidence` definitions.
  - **Site, packaging & social card (`site/build.mjs`, `site/og-card.png`, `README.md`, `install.md`, `ATTRIBUTION.md`):** Registered `gemini-decision`, switched the 4 builder cards to a balanced 2x2 grid (`cards-2`), added Python/JavaScript copy buttons, published `gemini-decision` media assets in `_site/skills/gemini-decision/assets/`, and refreshed `site/og-card.png` for all 7 skills.

## v0.5.18

- Synchronize all live Perplexity Decisions v1.3 and TypeSafe/Jev 1.14 smoke checks and baseline dates to **6 December 2026**:
  - Re-ran all 10 Perplexity v1.3 smoke checks (`examples/pplx-decision-smoke/smoke-results.json`, including 5/5 identical repeats on the starter `curl` and mixed `locate` Standard/Flash examples) and updated `examples/pplx-decision-smoke/README.md`.
  - Reconciled every displayed latency, token count, and probability in `docs/pplx-decision/guide.md`, `docs/pplx-decision/worked-example.md`, and `skills/pplx-decision/references/api-snapshot.md` directly against the 6 December 2026 live outputs, and aligned baseline check dates across `skills/pplx-decision/{SKILL.md,README.md,references/api-snapshot.md,references/locate.md,references/web-grounding.md}`.

## v0.5.17

- Replace the blanket `"Require equal caveats on every vendor's claims"` rule in `skills/cold-eyes-audit/SKILL.md` with **Apply symmetric framing, not false equivalence**: flags asymmetric hedging (`"X documents/claims..."`), pinning general phenomena only on the candid vendor who documented them, and false equivalence between opaque vendor benchmarks and cheap, directly testable tool or API behaviors.

## v0.5.16

- Add live side-by-side `pplx-decider-v1.3` vs. `jev-1.14.0` verification records (`examples/pplx-decision-smoke/pplx-vs-jev-checks.json`) and a reproducible opt-in runner (`scripts/run-decision-smoke.mjs`, documented in `AGENTS.md` for future vendor updates and audits):
  - **`docs/pplx-decision/model-comparison.md`:** Added a recorded live sanity-check table covering question independence (`+0.19` borderline batch shift on Perplexity vs. `0.00` normal / `+0.02` steering on Jev), 5-run repeat stability (`0.000000` span on Perplexity vs. `0.01`–`0.02` span and 0 flips on Jev), and 3-permutation option-order sensitivity (0 flips on both).
  - **`docs/pplx-decision/worked-example.md`:** Added live `jev-1.14.0` rows alongside Standard and Flash across all three support tickets, documenting actual billed `input_tokens` (`604`–`609` vs. `342`–`347`), versioned serving IDs (`jev-latest` -> `jev-1.14.0`), and live proof of the 2x score-confidence baseline difference (`0.25` vs. `0.50` on the same urgency distribution).

## v0.5.15

- Incorporate peer review feedback from the TypeSafe/Jev team on `pplx-decision` comparison fairness and testability:
  - **Symmetric factual voice (`docs/pplx-decision/model-comparison.md`, `guide.md`, `worked-example.md`):** Removed asymmetric `"TypeSafe documents that..."` / `"Jev's documented design"` hedging where Perplexity's documented contract specs were stated as plain facts.
  - **Long-context fairness (`docs/pplx-decision/model-comparison.md`):** Clarified that long contexts slow down and can lose accuracy on *any* model rather than implying long-context degradation is unique to Jev (noting TypeSafe's 64K/32K default and opt-in `TypeSafe-Danger-Zone-Long-Context: true` 262K header vs. Perplexity's 256K default).
  - **Concrete "Where to start" tables (`docs/pplx-decision/model-comparison.md`, `guide.md`):** Replaced vague fit criteria with concrete rates, default context/TPM limits, provider-specific primitives (`web_grounding`/`locate` vs. independent parallel fan-out, versioned serving IDs, `Box`), and specific verification checks.
  - **Benchmarks vs. self-verifiable properties (`docs/pplx-decision/model-comparison.md`, `skills/pplx-decision/references/evaluation.md`):** Separated opaque vendor accuracy benchmarks from trivially testable API behaviors, adding concrete 2–4 call sanity checks for question independence, repeat stability, and option-order sensitivity on either provider.

## v0.5.14

- Fold three targeted craft polishes (inspired in part by Paweł Huryn's MIT-licensed `product-engineering` skills) across `cold-eyes-audit`, `minto`, and `agents-md-author`, with explicit attribution in each skill guide and `ATTRIBUTION.md`:
  - **`cold-eyes-audit` (`SKILL.md`, `README.md`):** Added a real-reader impact requirement before labeling any item a **Blocker** and a two-round stop-patching rule when the same section keeps triggering blockers (inspired by `independent-review`).
  - **`minto` (`SKILL.md`, `README.md`):** Added an explicit rule to preserve the writer's concrete examples, numbers, and distinctive phrasing when restructuring rough notes, voice memos, or drafts (inspired by `work-humanizer`).
  - **`agents-md-author` (`SKILL.md`, `README.md`):** Added a five-way post-task root-cause classification (missing rule, unrouted existing rule, missing tool/script, misleading skill advice, or one-off) before adding standing instructions (inspired by `retro`).

## v0.5.13

- Strengthen `agents-md-author` with four compact, stack-agnostic craft upgrades (inspired in part by Paweł Huryn's MIT-licensed `agent-instructions` skill):
  - **Prose vs. code (`skills/agents-md-author/SKILL.md`):** Added an explicit check for rules that depend on working memory at decisive moments, recommending tests, scripts, schema checks, or hooks (and fixing bugs in code rather than documenting workarounds).
  - **Task-moment routing:** Sharpened pointer guidance so links fire at the task moment where a rule must change a decision rather than under generic topic headings.
  - **Unbounded review-loop check:** Extended completion-boundary audits to flag rules like "fix every real issue" or "stop only when bots are green" without a priority threshold or round cap.
  - **Loading and drift checks:** Added single-source `@AGENTS.md` import guidance when `CLAUDE.md` also exists, framework-generated file awareness, top-of-file placement for byte-capped harnesses, and fresh-session quote verification.
  - **Docs and attribution (`skills/agents-md-author/README.md`, `ATTRIBUTION.md`):** Updated the guide summary and credited Paweł Huryn's MIT-licensed `product-engineering` repository.

## v0.5.12

- Align `cold-eyes-audit`'s external verification rule with tool-agnostic best-available search:
  - **`skills/cold-eyes-audit/SKILL.md`:** Tightened the live-verification gate so external factual assertions (URLs, pricing, plan tiers, or live documentation claims) are verified using the strongest web search or research tools available in the current environment while staying standalone and tool-agnostic.
  - **`skills/cold-eyes-audit/README.md`:** Added one concise bullet under `## How to get a sharper result` pointing readers who audit drafts with external facts to [Choose Your AI. Choose How It Searches.](https://goolamabbas.github.io/separate-intelligence-and-search/) and its [optional research-routing skill](https://goolamabbas.github.io/separate-intelligence-and-search/#optional-skill).

## v0.5.11

- Connect `xray` to optional external search tooling without hard-coupling `SKILL.md`:
  - **`skills/xray/README.md`:** Added a prominent **Pair Xray with stronger search (optional)** section right after installation linking to [Choose Your AI. Choose How It Searches.](https://goolamabbas.github.io/separate-intelligence-and-search/) and its [optional research-routing skill](https://goolamabbas.github.io/separate-intelligence-and-search/#optional-skill) for readers who want free external MCP search connectors (Parallel, Exa, Keenable) behind `xray`.
  - **`skills/xray/SKILL.md`:** Kept the skill tool-agnostic while nudging agents to use the strongest web search or research tools available in the current environment.

## v0.5.10

- Clarify the `instructions` vs. `criteria` mental model in `pplx-decision`:
  - Added a concise **Instructions vs. criteria** subsection and 4-type summary table (`noul`, `choice`, `score`, `locate`) to `docs/pplx-decision/guide.md` explaining how `instructions` frames the question while `criteria` defines the answer space and rubric across Perplexity Decisions, TypeSafe/Jev, and Parallel Decisions (using Perplexity's verified schema limits and linking to the live worked example).
  - Added a matching **Instructions vs. criteria** design rule to `skills/pplx-decision/SKILL.md` so coding agents keep questions separate from label definitions and rubric boundaries.

## v0.5.9

- Apply three targeted generalization polishes to `skills/cold-eyes-audit/SKILL.md` based on out-of-distribution testing across non-AI drafts:
  - **Severity calibration:** Added an explicit definition of **Blocker** vs. **Polish** so missing policy details or plausible unsupported first-party statements stay **Polish** unless a headline claim depends on them.
  - **Zero skill-internal chatter or non-finding padding:** Expanded the empty-pass rule to prohibit mentioning inapplicable passes/checks (such as Pass 3 or tool-comparison rules on general drafts) and itemizing unchecked details that are not findings.
  - **General-audience Pass 2 wording:** Broadened Pass 2 gatekeeping language from developer-specific phrasing to insider jargon, unexpanded acronyms, and buried actions or deadlines.

## v0.5.8

- Apply homepage conversion, honesty, and skill-craft refinements from the whole-site external audit (which returned 0 Blockers and 0 Highs):
  - **Mobile-first homepage flow (`site/build.mjs`):** Tightened the hero lead paragraph and moved the Minto Before & After proof section directly below the hero (**Hero → Proof → 6 Skills → Install**) so phone visitors from Telegram or X hit concrete proof on the first scroll.
  - **Social link preview card (`site/og-card.png`, `site/build.mjs`):** Added a 1200×630 branded `og-card.png` and `og:image` / `twitter:card` meta tags across all pages.
  - **Honest Claude plan & Minto proof copy (`site/build.mjs`, `README.md`, `skills/{minto,xray,cold-eyes-audit,pplx-decision}/README.md`):** Removed unverified `"including Free plans"` claims where Anthropic's Help Center and Developer Docs conflict, added the `Create and edit files` prerequisite to `skills/pplx-decision/README.md`, noted organization settings for Team/Enterprise, clarified ChatGPT web upload availability and Command Code repo-direct install, and tightened Minto's proof note to `"without inventing new facts or numbers"`.
  - **In-browser MIT license links (`site/build.mjs`):** Rewrote `[MIT](LICENSE)` links on rendered website pages to point to `LICENSE.html` instead of triggering an extensionless download.
  - **De-overfitted skills & missing guardrails (`cold-eyes-audit`, `agents-md-author`, `github-pages-guide`, `xray`):** Reordered `cold-eyes-audit` Pass 1 so universal checks lead, removed past-project specifics from `SKILL.md`, added explicit "do not pad empty passes" and live-check rules, and clarified Pass 3 triggering; added `tighten` to `agents-md-author`'s audit taxonomy (`keep / tighten / merge / move / drop`), required reporting whether the active app loads the file (or what shadows it), and clarified original provenance; scoped skill-catalogue onboarding rules in `github-pages-guide` and added first-time GitHub Pages setup guidance to `references/implementation.md`; and simplified opaque tool-access wording in `xray/SKILL.md`.

## v0.5.7

- Address all findings from the three-pass cold-eyes audit of the everyday skills (**`minto`**, **`xray`**, **`cold-eyes-audit`**) and shared onboarding:
  - **`minto` (`skills/minto/README.md`, `SKILL.md`, `references/visual-output.md`, `site/build.mjs`):** Removed the unshown generic-control claim from the homepage Before & After section (keeping the visible single observed run honest and self-verifying), made `site/build.mjs` section extraction resilient to heading order, moved `## Before and after` above `## Copyable examples`, added the mandatory Claude `Create and edit files` prerequisite, glossed SCQ and replaced `"Markdown diagnosis"` with `"structured diagnosis"`, aligned `SKILL.md` research authorization with `README.md`, tightened short-draft output guidance, and allowed inline diagrams in `visual-output.md`.
  - **`xray` (`skills/xray/README.md`, `SKILL.md`, `references/strategic-analysis.md`):** Added the mandatory Claude `Create and edit files` prerequisite, added a compact illustrative **Sample output** before `## Copyable examples`, surfaced the paste-full-text URL caveat above prompts, generalized Prompt 4's milestone placeholder, inlined the 89-word `forecasting.md` into `SKILL.md` (retiring the tiny extra file), removed competing-hypotheses duplication from `strategic-analysis.md`, broke up dense `SKILL.md` bullets, and added per-mode shape cues.
  - **`cold-eyes-audit` (`skills/cold-eyes-audit/README.md`, `SKILL.md`, `references/developer-and-skills.md`, `agents/openai.yaml`):** Fixed `"How the two passes work"` above a 3-row table and synced `"two-pass"` phrasing across `README.md`, `install.md`, `site/build.mjs`, and `openai.yaml`; rewrote the everyday overview table in plain non-coder English (moving Pass 3 to a concise note below); added the mandatory Claude prerequisite and an illustrative **Example output** box; put the X Article/newsletter prompt first; trimmed `SKILL.md` to about 800 words of universal principles by extracting developer/API and broadened general Agent Skill checks into conditional `references/developer-and-skills.md`; and added `judgment call` to Output tags.
  - **Shared onboarding (`install.md`, `README.md`):** Added the mandatory `Create and edit files` prerequisite to the Claude Web fallback in `install.md:55` and synced the same-repo SHA-256 integrity note in root `README.md:48`.

## v0.5.6

- Address all findings from the three-pass cold-eyes audit of **`agents-md-author`**, **`github-pages-guide`**, and shared onboarding:
  - **`agents-md-author` (`skills/agents-md-author/README.md`, `SKILL.md`):** Put the 1-line coding-agent install prompt first, added the mandatory Claude `Create and edit files` prerequisite and local-repo scope to ZIP upload, added an illustrative before-and-after trim table near the top, bracketed example destination paths, added the `keep / merge / move / drop` read-only audit output contract to `SKILL.md`, refined sibling `CLAUDE.md` conflict inspection, and added concrete bloat-smell checks.
  - **`github-pages-guide` (`skills/github-pages-guide/README.md`, `SKILL.md`, `references/*`, `ATTRIBUTION.md`):** Fixed the stale `"two educational sites"` count to `"three"` (and added `Curated Skills` to `README.md` and `ATTRIBUTION.md`), put coding-agent install first with the mandatory Claude prerequisite on ZIP upload, added a 3-site live showcase near the top, deduplicated cross-file repetition between `SKILL.md` and `references/implementation.md`, broke up dense 115–184-word paragraphs into crisp scannable bullets, generalized repo-specific examples into `project-lessons.md`, and sharpened `.table-scroll` / `String.prototype.replace` technical notes.
  - **Shared site, CSS & onboarding (`site/build.mjs`, `site/style.css`, `install.md`):** Emitted `<link rel="canonical">` and clean directory URLs (stripping trailing `index.html`) in `site/build.mjs`, made 2-column tables responsive (`min-width: 0`) site-wide in `site/style.css`, synced the homepage `"to install"` API-key qualifier with `README.md`, added Claude's `Ultra` tier (checked 4 December 2026), added a 1-line same-repo SHA-256 integrity disclosure, added `.claude/skills/<skill>` to OpenCode's project-level compatibility note, labelled `Install the ...` code blocks as `Install prompt`, and pointed bottom `Back to all skills` links to `#skills` on the site.

## v0.5.5

- Incorporate live API verification and DevRel feedback from Andrew Madson (Head of Developer Relations at Perplexity):
  - **Exact `curl` payload parity (`docs/pplx-decision/guide.md`, `examples/pplx-decision-smoke/`):** Ran the exact 1-field `triage_policy` `curl` payload 5 times on `pplx-decider-v1.3` (`131` input tokens, `noul: 0.9974`, `422 ms` median, 5/5 identical) so the displayed `curl` and recorded artifact match byte-for-byte.
  - **Deterministic `locate` example (`docs/pplx-decision/guide.md`, `examples/pplx-decision-smoke/`):** Replaced the fragile symptom-extraction snippet with `"Order 48213 shipped to Lisbon on 4 March."` (`city` + `shipped`), verified 5/5 identical on both `pplx-decider-v1.3` (`99` tokens, `379 ms` median) and `pplx-decider-flash-v1.3` (`99` tokens, `272 ms` median).
  - **Parallel comparison accuracy (`docs/pplx-decision/guide.md`):** Qualified `"without per-answer source mapping"` to apply to `noul`, `choice`, and `score`, noting that Perplexity `locate` spans matched in search snippets do carry a `search_result` index into `search_results`.
  - **Authoritative v1.2 grouping, mixed `locate`, and rate-limit clarifications (`skills/pplx-decision/references/api-snapshot.md`):** Documented that `pplx-decider-v1.2` lets questions see each other while `pplx-decider-flash-v1.2` answers each independently; noted that mixed `locate` + decision requests run as one inference call counting `state` once; and clarified that 10 RPS / per-minute token caps are org defaults and `x-ratelimit-limit` reports your organization's actual RPS limit.
  - **Hardened Python reference client (`skills/pplx-decision/references/implementation.md`):** Replaced opt-in `call_decisions` with a thread-safe `DecisionsClient` that always enforces the default 10 RPS throttle and bounds both per-call timeouts and `Retry-After` waits under an explicit `total_deadline_s`.
- Refine **Cold-Eyes Audit** (`skills/cold-eyes-audit/SKILL.md` and `README.md`) to explicitly check universal negative claims against newly added feature sections, verify displayed request snippets match logged artifacts byte-for-byte, and code-review bundled skill snippets for production bugs.

## v0.5.4

- Upgrade **Cold-Eyes Audit** (`skills/cold-eyes-audit/SKILL.md` and `README.md`) with lessons from the `pplx-decision` internal + Perplexity Computer external audit loop:
  - Add symmetric vendor skepticism (applying equal caveats to every vendor's benchmark and architectural claims) and primary SDK/package type verification plus live-fixture consistency checks to Pass 1.
  - Add runnable first-screen proof checks for programmer/API guides, defensive over-hedging checks, and check-date drift checks to Pass 2.
  - Add an optional **Pass 3: Agent-Skill Pack Effectiveness** lens covering cross-file repetition, conflicting local-snapshot vs live-fetch directives, and production-steering code examples, plus fresh re-audit guidance after substantive rewrites.
- Upgrade **GitHub Pages Guide** (`skills/github-pages-guide/references/implementation.md` and `project-lessons.md`) with the `.table-scroll { position: relative; }` containing-block fix (preventing `position: absolute` `.sr-only` spans on external links inside scrolled tables from expanding mobile viewports past `390px`) and explicit `window.innerWidth === 390` + `documentElement.scrollWidth <= clientWidth` mobile browser QA assertions.

## v0.5.3

- Apply external audit findings from Perplexity Computer across `docs/pplx-decision/*`, `skills/pplx-decision/*`, and `site/build.mjs`:
  - **Real live v1.3 walkthrough & artifacts:** Fix the overlapping `review` option in `docs/pplx-decision/worked-example.md` (`technical`, `billing`, `unclear`), replace fictional teaching fixtures with real live `pplx-decider-v1.3` and `pplx-decider-flash-v1.3` outputs across all three tickets, and publish the 9 redacted request/response records (with `x-request-id`s) in `examples/pplx-decision-smoke/`.
  - **First-screen runnable `curl` & sharper hook:** Add an uncollapsed `curl` request + real live response right under the opening section of `docs/pplx-decision/guide.md`, add an opt-in live smoke step to the starter prompt, lead the homepage card (`site/build.mjs`) and guide hero with Perplexity Decisions' own outcome, and trim remaining inline hedging.
  - **Balanced model comparison:** Quote Perplexity's `"a little"` shared-state wording, add a clearly attributed table of Perplexity's vendor-reported agreement and stability figures with balanced caveats for both vendors, state a clear default recommendation (`Standard -> Flash -> Jev`), switch the score-confidence quiz to Perplexity's formula, and link TypeSafe's `parallel_questions.md` single-pass state billing.
  - **First-party patterns & SDK craft:** Add a **Rerank candidates with `noul`** subsection in `guide.md`, quote Perplexity's second-decimal threshold-margin rule, document storing raw probabilities and the Python SDK's default `max_retries=2`, and warn agents across `SKILL.md` and references that `perplexityai` `0.50.0` / `@perplexity-ai/perplexity_ai` `0.45.0` do not yet type `mode`, `locate`, or `search_results`.
  - **Leaner Agent Skill:** Invert `SKILL.md` so agents start from `api-snapshot.md` and fetch live docs on explicit triggers, deduplicate cross-cutting rules across references, remove the unbacked hosted `"separate forward passes"` phrase, replace the defensive probability-sum validator in `implementation.md` with a practical Python HTTP client (timeout, `Retry-After`, bounded retries, 10 RPS throttling), standardize `"request"` vs overflow `"group"`, and fix minor links in `api-snapshot.md`.

## v0.5.2

- Address all Pass 1 (credibility) and Pass 2 (reader-friction) findings from the cold-eyes audit of `pplx-decision` (`docs/pplx-decision/*`, `skills/pplx-decision/*`, `site/build.mjs`, `README.md`):
  - Replace `"using calibrated probabilities"` with `"using structured probabilities"` on the website homepage card (`site/build.mjs`) and clarify in `README.md` that calling external APIs like Perplexity Decisions still requires your own API key.
  - Remove uncited staff-correspondence image remarks, unverified hourly token caps (`900M/h`, `240M/h`), and unlinked latency timings from `skills/pplx-decision/references/api-snapshot.md` and `implementation.md`, replacing them with live-verified Perplexity docs and cookbook timings (checked 3 December 2026).
  - Run live v1.3 smoke checks (`noul`, `choice`, `score`, `locate`, and `mode: "web_grounding"` on `pplx-decider-v1.3` and `pplx-decider-flash-v1.3`) confirming HTTP 200 payloads, `usage.tool_calls_details`, and a real Standard vs Flash threshold-sensitivity callout in `docs/pplx-decision/worked-example.md`.
  - Reorder `docs/pplx-decision/guide.md` so developers reach **Install this skill** and **Choose a starting point** within the first minute, put the 1-line coding-agent install prompt first (honestly scoping the Claude Web ZIP upload), add `agents/` to manual install lists, update redirecting TypeSafe `/api` links to `/api/system-one`, fold repetitive defensive disclaimers into crisp page-level scope notes, move the Parallel comparison into a collapsed note, and deduplicate repeated check dates.
- Add `audits/` to `.gitignore` so local pre-publication audit archives stay out of Git and the build system.

## v0.5.1

- Add newcomer usage tips to `skills/cold-eyes-audit/README.md`: run the audit in a fresh chat to avoid author blindness, name `cold-eyes-audit` explicitly for reliable loading, attach raw evidence files, and pair it as a separate second step after `github-pages-guide` or `minto` (since skills do not auto-chain).
- Add a same-chat safeguard to `skills/cold-eyes-audit/SKILL.md` so an agent asked to audit a draft it wrote earlier in the same thread warns the user that a fresh chat gives sharper cold eyes and audits strictly from what is on the page.

## v0.5.0

- Add **Cold-Eyes Audit** (`cold-eyes-audit`), a lean cross-format pre-publication skill (Everyday writing & critical reading) that runs two separate outside-reader passes — a hostile claim-vs-evidence audit against raw artifacts and a first-60-seconds reader-friction pass — on guides, READMEs, X Articles, newsletters, and launch posts.
- Upgrade **GitHub Pages Guide** (`SKILL.md`, `references/implementation.md`, `references/project-lessons.md`) with battle-tested lessons from `separate-intelligence-and-search` and `portable-llm-council`:
  - Lead with the cost of the status quo (**Hero → Proof → First Action** before architecture or catalogs), show one real visual artifact of the payoff early, enforce 3-layer progressive disclosure, use compact multi-persona proof tabs jumping to pre-selected starter prompts, keep raw backend URLs out of 1-click GUI steps, put prerequisites/OS caveats/download links in Step 1, and maintain cross-page plan-gate, reference-doc, `install.md`, and patch-version parity.
  - Encode container-level `.table-scroll` clipping assertions and 3+ column mobile card stacking, zero-dependency Markdown and wrapped-HTML renderer hardening, automated pre-merge static & browser QA checks (`1280px` + `390px`), and honest installer pinning, same-repo checksum, and clean-room isolation disclosures.
- Update the homepage to a balanced 3 + 3 grid (3 Everyday + 3 Builder skills) and update `README.md`, `install.md`, and `ATTRIBUTION.md`.

## v0.4.0

- Sync the `pplx-decision` skill and reader guides (`SKILL.md`, `references/*`, and `docs/pplx-decision/*`) with live Perplexity Decisions hosted documentation checked on 30 November 2026:
  - Document `locate` support with `mode: "web_grounding"` over string `state` (including the `search_result` snippet index on `LocateSpan`, the 100-question grounded cap, and `400` on bare URL `state`).
  - Update URL fetch pricing from `$0.001` to `$0.0005` per successful fetch (`$0.0035` for 1 fetch + 3 searches).
  - Reflect Perplexity's changelog correction that `max_staleness` is accepted for backward compatibility but currently ignored.
  - Document `usage.tool_calls_details` (`search_web.invocation` and `fetch_url.invocation`) for grounded requests.
  - Document official Python (`perplexityai>=0.44.0`) and TypeScript (`@perplexity-ai/perplexity_ai>=0.39.0`) `client.decisions.create()` SDK support (noting `mode` still uses `extra_body` / object spread).
  - Update broken `docs/decisions/quickstart#...` deep links to the new `docs/decisions/decisions#...` reference page and refresh image-token and legacy-alias notes.
- Make onboarding wording inclusive across all Agent Skills apps (`PR #3`).

## v0.3.0

- Refine `github-pages-guide` (`SKILL.md`, `references/implementation.md`, and `references/project-lessons.md`) to encode proven reader-first hero framing, multi-audience catalogue grouping, non-programmer onboarding order, global vs. project scope checks, screen-reader-only new-tab labels, GFM paired-tilde `<del>` QA checks, and CSS Grid mobile overflow prevention.
- Refine `xray` (`SKILL.md`) with plain-English trigger phrasing and remove the legacy eight-lens checklist so mode-driven outputs stay concise.
- Refine `minto` (`SKILL.md`) with everyday memo/proposal/email trigger phrasing and fold the suggested opener into short full rewrites instead of repeating it.
- Update the redirected Parallel Decisions docs link in `skills/pplx-decision/references/web-grounding.md`.
- Add uniform `agents/openai.yaml` display metadata to `minto`, `xray`, `agents-md-author`, and `pplx-decision` (matching `github-pages-guide`).

## v0.2.0

- Overhaul the GitHub Pages site for everyday AI users and builders: sharper hero value proposition, Everyday vs. Builder skill grouping (eliminating the orphan 5th card), side-by-side live-observed Minto before-and-after example (29 November 2026), plain-English glossary, and balanced closing CTAs.
- Add non-programmer onboarding with per-skill verified release ZIPs (`<skill>.zip` + `SHA256SUMS`), a deterministic packaging script (`scripts/package-skills.py`), and a root `install.md` supporting safe SHA-256 verified installs and personal/project scope rules.
- Fix duplicate prompts and orphaned opening paragraphs across skill guides, fix `SKILL.html` and `references/*.html` breadcrumbs to link back to their parent skill guide, add `LICENSE.html`, unminify and clean `site/style.css`, and add copy buttons for commands and JSON blocks.
- Expand Perplexity Decisions usage prompts for project assessment, a known integration, and a new project with supplied state and questions; keep agent instructions unchanged.

- Credit the TypeSafe Jev skill and ryana’s Jevify prompt as inspirations for the MIT-licensed Perplexity adaptation.
- Add Perplexity Decisions (`pplx-decision`) with its original instructions and five references, a reader guide, and a catalogue entry.
- Update collection introductions and installation choices for five skills.

- Make the Pages Guide’s consistency check explicit: search related source/template occurrences and read changed rendered prose.

- Correct installation copy, download behavior, attribution naming, and duplicate guide setup content; add basic sharing metadata.
- Anchor Xray assessments to an as-of date and trim overlapping Pages Guide wording.

- Strengthen GitHub Pages Guide with generic reader-comprehension checks, proportionate scope, dependent-documentation checks, and page-identity guidance.

- Clarify website introductions, skill names, and complete-folder installation.
- Add an illustrative Minto before-and-after example shared by the guide and homepage.
- Keep AGENTS.md Author focused on AGENTS.md and remove misleading or incidental references.

- Add GitHub Pages Guide, with portable usage examples and conditional implementation references.
- Add an educational GitHub Pages site generated from the collection guides.

## v0.1.0

Initial collection:

- Minto for argument review, restructuring, and complete draft revisions.
- Xray for public-news analysis, incentives, competing explanations, and conditional forecasts.
- agents-md-author for creating and maintaining standing agent instructions.
- Individual guides with portable invocation examples, use cases, and limitations.
- MIT licensing, upstream attribution, and permission to publish the Minto and Xray adaptations.
