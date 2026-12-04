# Extract matching text with locate

Covers Standard and Flash **v1.3**, checked **4 December 2026** against the
[Decisions guide](https://docs.perplexity.ai/docs/decisions/decisions#locate)
and [endpoint](https://docs.perplexity.ai/api-reference/decisions-post).
A mixed `locate` + `noul` request was verified across 5 runs each on both
Standard (`pplx-decider-v1.3`) and Flash (`pplx-decider-flash-v1.3`; see
[smoke artifacts](https://github.com/goolamabbas/curated-skills/blob/main/examples/pplx-decision-smoke/smoke-results.json)).
Long-input extraction, grounding offsets, and quality benchmarks were not run.

**SDK note:** As of `perplexityai` `0.50.0` (Python) and
`@perplexity-ai/perplexity_ai` `0.45.0` (TypeScript), generated SDK types cover
only `noul`, `choice`, and `score`—not `locate`, `mode`, or `search_results`.
Use raw HTTP for `locate` requests, or cast explicitly, and recheck on SDK
upgrades.

## Choose extraction deliberately

Use `locate` to identify exact text spans: named entities, relevant phrases,
personal information or answers already present in text. Use `choice` to select
among supplied candidates, and `noul` or rubric `score` to judge information.
Extraction does not establish truth, authorize actions or explain internal reasoning.

## Construct a compatible request

- Use `pplx-decider-v1.3`, `pplx-decider-flash-v1.3`, or their `-latest` aliases.
- State must be a string. Object/array state and images are unsupported when any
  question is locate. Preserve the exact string used for source mapping.
- Set `type: "locate"` and string `instructions` describing what to find. Other
  question members, including criteria, are ignored; omit them.
- Mix locate with noul, choice and score if useful, but cap the entire request
  at 128 questions (or 100 when combined with `mode: "web_grounding"`). Context
  and body limits still apply.
- Built-in web grounding (`mode: "web_grounding"`) works with `locate` over
  string `state`, returning spans from either `state` or retrieved search
  snippets. However, a page URL `state` with `locate` and `web_grounding`
  returns `400` with `param: "state"`. Compatibility errors can use
  `type: "invalid_request"` or `invalid_request_error`; branch on HTTP status,
  not exact messages.

For extracting from a specific web page, retrieve its text separately, retain
its URL and retrieval time, and pass a saved text snapshot as string `state`. Do
not send a bare URL expecting `locate` to fetch it. See
[web-grounding.md](web-grounding.md) for evidence-path choices.

## Validate and map the response

Each locate answer has `type: "locate"` and `spans`, possibly empty. Each span
contains `text`, `start`, `end`, and `score`, plus an optional integer
`search_result` when `mode: "web_grounding"` matched text inside search
evidence. Offsets count Unicode characters; `end` is exclusive. When
`search_result` is absent, `start`, `end`, and `text` refer to `state`; when
`search_result` is present, validate `0 <= search_result < len(search_results)`
and resolve `start`, `end`, and `text` against `search_results[search_result].snippet`
instead of `state`. In Python, `target[start:end]` must equal `text`.

Validate the required answer ID/type, spans array, target string (`state` or
the indexed `search_results` snippet), integer bounds
`0 <= start < end <= len(target)`, exact substring agreement and a finite numeric
score. A missing/malformed answer is unavailable, not an empty successful result.
The docs describe higher scores as more certain, but do not establish calibrated
correctness probabilities. Do not confuse span score with the rubric `score`
primitive or invent a provider-side threshold field.

JavaScript indexes strings by UTF-16 code units. For Unicode-character offsets,
use code points, for example `Array.from(state).slice(start, end).join('')`,
and test emoji/non-BMP cases. Combining characters still occupy separate code
points; do not normalize or change whitespace between request and highlighting.
Preserve multiple matches by position, including repeated identical text. Do not
assume ordering, overlap or uniqueness guarantees that the contract does not give.

If the app redacts spans, validate against the original snapshot, merge overlapping
ranges according to application policy, and apply edits from the end backwards
so earlier offsets stay valid. Test the resulting text independently.

## Evaluate the application

An empty list means the model found no match, not proof none exists. For PII,
measure missed entities before using results to redact or release text; a high
score on detected entities does not measure recall.

Use labelled spans to measure precision, recall and exact boundaries. Include
absent entities, repeated text, multiple matches, Unicode and misleading content.
Evaluate partial-overlap metrics only if the application accepts partial spans.
Test classification-only versus mixed locate requests before assuming other
judgments remain unchanged. Keep synthetic fixtures distinct from live quality tests.

Locate training used inputs up to 8K tokens and evaluation up to 32K. Longer input
is accepted, but extraction quality there is not measured in the cited docs.
For long documents, evaluate chunking and boundary misses; map local offsets back
to the exact source and deduplicate overlapping chunk results by source position.
