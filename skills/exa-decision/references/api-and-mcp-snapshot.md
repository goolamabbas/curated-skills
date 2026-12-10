# Exa Decisions REST & MCP baseline

Baseline checked **9 December 2026** against
[Exa Decisions](https://exa.ai/docs/search/decisions),
[Exa MCP](https://exa.ai/docs/reference/exa-mcp), and
[Exa Pricing](https://exa.ai/pricing). Live smoke records live in
[`examples/exa-decision-smoke/smoke-results.json`](https://github.com/goolamabbas/curated-skills/blob/main/examples/exa-decision-smoke/smoke-results.json)
(not a benchmark). Live official Exa docs win any conflict.

## REST API (`POST /search`)

- **Endpoint:** `POST https://api.exa.ai/search`
- **Auth header:** `x-api-key: $EXA_API_KEY` (keep keys out of source and logs)
- **SDKs:** Latest Python `exa_py` (`exa.search(..., decisions={"decision_prompt": ..., "questions": ...})`) and JS/TS `exa-js` (`exa.search(query, { decisions: { decisionPrompt, questions } })`); verify installed SDK version supports `decisions` or call `POST /search` directly over HTTP.
- **Search types & pricing (checked 9 December 2026):**
  - `decisions` adds **`$0` extra charge** beyond standard Search pricing (`lite`: `$4/1k`, `auto`: `$7/1k` for up to 10 results—extra results billed at Search rates—`deep`: metered).
  - Free Exa Starter accounts include **$10/month recurring credits + $10 onboarding bonus** (no card required).
  - `lite` serves cached content only and rejects `maxAgeHours` and `subpages`; use `auto` with `maxAgeHours: 0` when live freshness is required.
- **REST highlight capping & pairing `decisions` + `outputSchema`:** Pass `contents: { highlights: { maxCharacters: 250 } }` alongside `outputSchema` (JSON Schema object) and `decisions` in the same `POST /search` (`type: "auto"`) request. The response returns `output.content` (matching your schema), `output.grounding` (field-level source citations), `decisions.answers`, `results`, and `costDollars`. Verified live on 9 December 2026: returned both structured `output.content` and 4 `decisions.answers` in one `$0.007` Auto search call (`2.50 s`, `8,979` bytes).

## Limits and schemas

| Constraint | Documented value |
| --- | --- |
| Questions per request | `1` to `100` (keys: `1–64` chars matching `[A-Za-z0-9_-]+`) |
| Pages judged | Highlights of top retrieved results: at most **20** pages and `<= numResults` |
| `decisionPrompt` | Optional, up to `5,000` chars (`decision_prompt` in Python SDK); `systemPrompt` does not affect decisions |
| Question text caps | `5,000` chars per question; `15,000` chars total across all questions |
| `noul` | Probability `0.0`–`1.0` (`0.5` = coin flip); optional `criteria: { true, false }` |
| `choice` | `2` to `255` options (map of keys to non-empty criteria strings; check option-order sensitivity on boundary cases since Exa embeds Jev); returns `choice`, `probabilities`, `confidence` |
| `score` | `2` to `10` ordered levels (lowest first, indexed from `"0"`); returns weighted `score`, `legend`, `probabilities`, `confidence` |
| `refusal` | Automatic `{ type: "refusal" }` when retrieved pages cannot support an answer (search results still return) |
| Precision | Probabilities, scores, and confidences have at most 4 decimal places |

## Hosted Exa MCP (`web_search_advanced_exa`)

- **Required scoped MCP URL (filters + Decisions, excluding billable `agent_tools`):**
  `https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa`
  (works keyless on direct IPv4; append `&login` for OAuth + `$10/mo` free credits; add `,agent_tools&login` only if intentionally enabling billable `agent_run`).
- **Gotcha:** Bare `https://mcp.exa.ai/mcp` and 1-click Claude/ChatGPT directory connectors omit `web_search_advanced_exa`, and signed-in 1-click connectors expose billable `agent_run` by default.
- **Payload hygiene:** Pass `enableHighlights: true` with `highlightsMaxCharacters: 250` alongside `decisions` to keep MCP responses compact (our live Playwright check returned all 3 scores plus highlights in `5,747` bytes).
- **Note on `web_fetch_exa`:** Defaults to `20,000` chars (`40,000`-byte batch cap split across `urls`); each `offset` continuation bills as a new request.

## Operational errors, retries & compliance (checked 9 December 2026)

- **Client & auth errors (do not retry unchanged):**
  - `401` / `403`: invalid key, missing plan entitlement (e.g., `snapshotAsOf` on Starter), or quota exhaustion—fail closed without retrying.
  - `400`: invalid schema, `lite` + `maxAgeHours`/`subpages`, HIPAA (`INVALID_REQUEST_BODY`), or EU region endpoint (`FEATURE_UNAVAILABLE_IN_REGION`).
- **Transient errors (`429`, `5xx`, network timeouts):** Use bounded exponential backoff respecting `Retry-After`, and keep retries tightly capped because completed searches re-bill standard Search fees (`$0.004`–`$0.007`).
- **Fail-closed parsing:** On any `200` response where `decisions`, `decisions.answers`, or an expected question key is missing—or where `answer.type === "refusal"`—route to escalation or retry retrieval; never coerce missing answers to `0`.
- **Compliance & regions:** Zero Data Retention (ZDR) is supported; Enterprise rollout scheduled mid-December 2026 (recheck live docs on Enterprise contracts); HIPAA and EU region endpoint are not supported.
- **Exa Snapshot (`snapshotAsOf`):** Direct REST API only (Developer tier capped at 100 requests / 5-month window, or Enterprise; Starter returns `403`; not on default MCP).
