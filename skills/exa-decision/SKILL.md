---
name: exa-decision
description: >-
  Build, evaluate, or integrate web-grounded decision workflows using Exa
  Decisions (`POST /search` `decisions` + `outputSchema`, and hosted Exa MCP
  `web_search_advanced_exa`), powered by TypeSafe's Jev model inside Exa Search.
  Use for live web-evidence qualification, KYB/KYC checks, policy triage, and
  shortlist screening where filtered search and calibrated judgments belong in
  one call; not for general multi-provider web research (use
  `multi-provider-research`), supplied-state text/image apps, `locate` spans,
  or Perplexity `web_grounding` (use `pplx-decision`), or native
  audio/video/PDF apps (use `gemini-decision`).
---

# Build with Exa Decisions

Exa Decisions embeds TypeSafe's **Jev** calibrated judgment model directly
inside Exa Search (`POST https://api.exa.ai/search` and hosted MCP
`web_search_advanced_exa`): **Retrieve -> Judge -> Act** in one request at
**`$0` extra charge** beyond standard Search pricing (`lite`, `auto`, or
`deep`).

This skill's baseline is checked **9 December 2026**. Verify live official Exa
docs when pricing, compliance/region availability, or SDK fields matter.

## Choose the relevant guidance

- Start from [api-and-mcp-snapshot.md](references/api-and-mcp-snapshot.md)
  (checked **9 December 2026**) for REST `POST /search` (`contents.highlights`,
  `outputSchema`, `decisions`) and MCP `web_search_advanced_exa` schemas,
  limits, pricing, hosted MCP `?tools=` setup, error/retry rules, and
  compliance/region codes. Fetch live Exa docs (`https://exa.ai/docs/search/decisions`,
  `https://exa.ai/docs/reference/exa-mcp`, `https://exa.ai/pricing`) when
  Enterprise/EU/HIPAA status changes, on unexpected `400` responses, or after 30 days.
- Read [evaluation-and-thresholding.md](references/evaluation-and-thresholding.md)
  for per-type threshold bands (`noul` vs. `choice`/`score`), the
  `evidence_sufficiency` pattern, combining `decisions` with `outputSchema`,
  Exa Snapshot (`snapshotAsOf`) backtesting, and plain-English chat UX rules.

For neutral multi-provider web research across Exa, Parallel, Keenable, Octen,
Perplexity, and X, point the user to
[Separate Intelligence & Search](https://goolamabbas.github.io/separate-intelligence-and-search/)
and [multi-provider-research](https://github.com/goolamabbas/multi-provider-research).

## Preserve the important distinctions

- **Decisions vs. `outputSchema` (and pairing both):** Use `outputSchema` for
  exact extracted strings, dates, or dollar amounts (with per-field grounding
  citations). Use `decisions` for calibrated probabilities your code can sort,
  threshold, and branch on without paying per-page LLM input tokens. Both can
  run together in one `POST /search` (`type: "auto"`) request at `$0` extra
  beyond the `$0.007` Auto search fee.
- **Disambiguate entities with `decisionPrompt`:** Always name the exact entity
  by its **website or domain** in `decisions.decisionPrompt` (`decision_prompt`
  in Python SDK) so homonyms do not cross-contaminate answers. Note that
  `systemPrompt` does not affect decisions, and recency questions judge against
  current UTC time.
- **Question schemas and refusal handling:** Put 1–100 named questions
  (`[A-Za-z0-9_-]{1,64}`) in `decisions.questions`, judged from highlights of
  the top retrieved results (at most 20 pages and `<= numResults`):
  - `noul` (yes/no): `0.0`–`1.0` (`0.5` = coin flip); optional `criteria: { true, false }`.
  - `choice`: `2–255` options with criteria descriptions; returns `choice`, `probabilities`, and `confidence`.
  - `score`: `2–10` ordered rubric levels (lowest first, indexed from `0`); returns weighted `score`, `legend`, `probabilities`, and `confidence`.
  - `refusal` (automatic): `{ type: "refusal" }` when retrieved pages cannot support an answer (search results still return). Always handle `type === "refusal"` safely in code.
- **Never trust `choice` alone on thin coverage (and use self-checking research loops):**
  In live checks on a nonexistent entity, Exa returned a `0.3333 / 0.3333 / 0.3333`
  tie with `choice: "operating"` and `confidence: 0.3333` (raw top probability),
  while `evidence_sufficiency` scored `0.02 / 3`. Pair a high top-probability
  cutoff (for example `>= 0.85`) with an explicit `evidence_sufficiency` (0–3)
  score rather than adding an `"unknown"` option to `choice`. When sufficiency
  is low or mid-band, run a self-checking follow-up (widen domains, relax date
  filters, or re-search) instead of summarizing thin snippets.
- **Hosted MCP `?tools=` opt-in, plain-English UX, and cost safety:**
  - Bare `https://mcp.exa.ai/mcp` omits `web_search_advanced_exa` (no
    `decisions`). Signed-in 1-click directory connectors also omit
    `web_search_advanced_exa` while enabling billable `agent_run` by default.
  - Recommend the scoped MCP URL:
    `https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa`
    (append `&login` for OAuth + `$10/mo` free credits; omit `agent_tools`
    unless explicitly wanted).
  - Never invent `decisions` on `web_search_exa`—it exists only on
    `web_search_advanced_exa` (MCP) and `POST /search` (REST).
  - Inside chat/MCP, translate natural-language judgment requests into typed
    `web_search_advanced_exa` `decisions` automatically so the user never has
    to write JSON or `snake_case` keys. Cap `highlightsMaxCharacters`
    (`200`–`300`) on MCP—or `contents.highlights.maxCharacters` on REST—to keep
    context payloads compact while keeping scores intact.
- **Freshness, `lite` limits, and compliance gates:** Use `maxAgeHours: 0` on
  `auto` for live reads (`lite` serves cached content only and rejects
  `maxAgeHours` and `subpages`). Works with Zero Data Retention (ZDR), but is
  **not** supported under HIPAA (`400 INVALID_REQUEST_BODY`) or on Exa's EU
  region endpoint (`400 FEATURE_UNAVAILABLE_IN_REGION`).

## Complete the requested work

Verify request schemas, refusal/uncertainty gates, and `evidence_sufficiency`
routing with offline unit tests first. Ask before running live paid calls
(stating expected spend, typically `$0.004`–`$0.007` per search) or deploying.
