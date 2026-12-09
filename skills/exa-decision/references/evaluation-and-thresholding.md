# Evaluation, thresholding, and chat UX

Read this reference when setting production cutoffs, handling refusals or thin
web coverage, combining `decisions` with `outputSchema`, or writing user-facing
chat prompts for Exa MCP.

## Threshold bands and the `evidence_sufficiency` pattern

Because Exa Decisions judges live web highlights, a clean answer requires both
a decisive judgment **and** sufficient retrieved evidence:

1. **Use three decision bands rather than one hard cutoff:**
   - **Auto-pass:** top probability `>= 0.85` (and `evidence_sufficiency >= 2.0`).
   - **Auto-reject:** probability `<= 0.15` (and `evidence_sufficiency >= 2.0`).
   - **Escalate / investigate:** `0.15 < p < 0.85`, low `evidence_sufficiency`, or
     `answer.type === "refusal"`.
2. **Add an explicit `evidence_sufficiency` score (0–3) instead of an `"unknown"` choice option:**
   In our 9 December 2026 live check on a nonexistent company (`Zelquor Photonics`),
   `choice` returned a uniform `0.3333 / 0.3333 / 0.3333` tie with
   `choice: "operating"` and `confidence: 0.3333` (raw top probability), while
   `evidence_sufficiency` scored **`0.02 / 3`** (`level 0: 0.98`). Checking
   `evidence_sufficiency` alongside `confidence` catches empty/unrelated search
   hits immediately.
3. **Never confuse Exa's `confidence` with TypeSafe's direct-API normalization:**
   Although Exa Decisions embeds TypeSafe's Jev model, Exa returned raw top
   probability (`0.3333` on a 3-way tie, `0.91` on a `0.09/0.91` split) in live
   runs—unlike TypeSafe's direct `/v1/systemone` endpoint where a uniform 3-way
   tie normalizes to `0.0`. Set thresholds accordingly on your own labelled set.
4. **Always inspect `results` URLs on consequential actions:**
   High probability over stale or third-party mirrors is still weak evidence.
   Use `includeDomains`, `startPublishedDate`, `category`, and `maxAgeHours: 0`
   to control evidence quality at retrieval time.

## Pairing `decisions` with `outputSchema`

- Put **structured facts** (exact names, URLs, dates, prices, citations) in
  `outputSchema` (Exa returns `output.content` plus per-field `output.grounding`
  citations).
- Put **standardized routing judgments** (yes/no eligibility, category choice,
  ICP fit rubric, evidence sufficiency) in `decisions`.
- Sending both in one `POST /search` (`type: "auto"`) call bills a single
  `$0.007` Auto search with `$0` extra decision fee.

## Backtesting and plain-English chat prompts

- **Point-in-time backtesting:** On Developer/Enterprise REST plans, pair
  `decisions` with `snapshotAsOf` to backtest thresholds against historical web
  state without lookahead bias.
- **Plain-English prompts for MCP/chat users:** Do not make end users type
  `snake_case` JSON keys or `>= 0.85` pseudocode in chat prompts. Let users ask
  in plain English (*"screen these four tools for permissive licenses and active
  maintenance; pass clear matches, rule out clear fails, and flag anything
  uncertain"*) and let the assistant translate that into typed `decisions`
  parameters on `web_search_advanced_exa`.
