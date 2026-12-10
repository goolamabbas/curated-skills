# Perplexity Decisions API baseline

Baseline checked **6 December 2026** for `pplx-decider-v1.3` and
`pplx-decider-flash-v1.3`: models, grouping, pricing, limits, locate, grounding,
errors, and timing observations. This is a dated documentation baseline backed by
small live v1.3 smoke checks (not a benchmark or a promise about future releases).
Preserve explicitly selected versions; check their current contract before
applying this baseline. Upgrading from an earlier version requires threshold and
grouping revalidation.

Sources: [quickstart](https://docs.perplexity.ai/docs/decisions/quickstart.md),
[decisions guide](https://docs.perplexity.ai/docs/decisions/decisions.md),
[endpoint schema](https://docs.perplexity.ai/api-reference/decisions-post.md),
[pricing](https://docs.perplexity.ai/docs/getting-started/pricing.md),
[index](https://docs.perplexity.ai/llms.txt), and
[model-change notices](https://docs.perplexity.ai/docs/resources/changelog.md).

## Evidence limits

- Checked against live Perplexity documentation on **6 December 2026**, with
  live smoke calls against `pplx-decider-v1.3` and `pplx-decider-flash-v1.3`
  (including 5-run stability checks on the starter `curl` and mixed `locate`
  examples) confirming HTTP 200 contract shapes and `usage.tool_calls_details`
  ([recorded smoke artifacts](https://github.com/goolamabbas/curated-skills/blob/main/examples/pplx-decision-smoke/smoke-results.json)).
- Oversized-image behavior, automatic question splitting, high-concurrency rate
  limits, and model quality were not benchmarked on v1.3.
- Fixtures verify request construction and application logic. Measure model quality,
  calibration, cost, and tail latency on your target workload.

State relevant limits once in the task's results; retain inline qualifications
where they change an implementation decision.

## Endpoint and request

`POST https://api.perplexity.ai/v1/decisions`, JSON body, with
`Authorization: Bearer <key>`. A trailing slash returns 404; `x-api-key` is not
accepted and returns 401. Keep credentials outside source and diagnostics.

Required top-level fields: `model`, `state`, `questions`. The schema disallows
unknown top-level fields; the Decisions guide documents a 400 response. `state` is a
string, object, or array, not null. `questions` maps non-empty names to questions;
answers use those names.

Optional `mode: "web_grounding"` adds retrieval before inference. Optional
`max_staleness` (non-negative integer) is accepted for backward compatibility
but currently ignored: it does not check the age of a fetched page or trigger a
crawl. The response can add `search_results`, `fetched_results`, and
`usage.tool_calls_details`. See [web-grounding.md](web-grounding.md) for evidence
handling, failure behaviour and billing; the ordinary answer types remain unchanged.

Omit `temperature`: it is not a documented request field. Do not use it to
control decision variability.

`instructions` may be a string, object, array, or null where the question's
criteria supply its meaning. Outer `criteria` shapes remain type-specific:

| Type | Criteria and requirements | Answer fields |
| --- | --- | --- |
| `noul` | Supply instructions or criteria (or both). Criteria is an object defining `true`/`false`; those definitions may be strings, objects, arrays, or null. Do not rely on empty definitions to convey meaning. | `type`, `noul` (probability of yes); no separate confidence |
| `choice` | Required option-name map; descriptions can be strings, objects, arrays, or null. Null lets the option name carry meaning. | `type`, `choice`, `confidence`, `probabilities` keyed by option |
| `locate` | String instructions describing matching text; criteria and other question members are ignored. String state only, no images; at most 128 total questions (100 with `web_grounding`, where a page URL `state` returns `400`). | `type`, `spans`, each with `text`, `start`, `end`, `score`, plus optional `search_result` index when grounded; see [locate.md](locate.md) |
| `score` | Required ordered array; each level is a string, object, or array, never null. Use at least two meaningful levels. | `type`, `score`, `confidence`, `legend`, `probabilities` |

`score` is the expected zero-based rubric index. `legend` and its probability map
use string keys (`"0"`, `"1"`, ...). Choice/score confidence is not the top
probability or demonstrated accuracy. Distributions sum approximately to one.
Top-level responses contain `model`, `answers`, and
`usage: {input_tokens, output_tokens}` (plus `tool_calls_details` when billable
grounding operations ran). `model` echoes the requested name.

### Confidence calculations

The [Decisions guide](https://docs.perplexity.ai/docs/decisions/decisions#score) and
[schema](https://docs.perplexity.ai/api-reference/decisions-post.md) define:

- `choice`, for `n > 1` options: `(p_top - 1/n) / (1 - 1/n)`,
  where `p_top` is the largest probability.
- `score`, for `n > 1` levels: `max(0, 1 - spread / baseline)`,
  where `m` is the most likely level, `spread = sum(p_i * abs(i - m))`,
  and `baseline = sum(abs(i - m)) / n` across every rubric level.
- One choice option or one score level has confidence 1.

For scores, use numeric level order. The most likely level is not necessarily
the highest rubric level. Tie selection is not specified in these passages;
do not invent a tie rule for an exact consistency check.
TypeSafe's score normalization instead uses distances from the rubric midpoint
for its baseline; see [porting-from-typesafe.md](porting-from-typesafe.md).

## Limits and images

| Constraint | Documented value |
| --- | --- |
| Questions per request | At least one; maximum 100 with web grounding; maximum 128 total if any question is locate (100 if also using `web_grounding`). No universal cap is stated for other ungrounded requests. Context, body and rate limits still apply. |
| Options per choice | 1–255 |
| Levels per score | 1–10; one level always scores zero |
| Input | State, its images, and each individual question must fit under 256K tokens; both v1.3 models split questions that do not fit together |
| Request body | 32 MiB |
| Images | Up to 8 images per request inside `state` (Perplexity docs phrase this as "up to 8 per question"); PNG, JPEG, or WebP data URLs; none with `locate` |
| Image size | Decisions guide specifies at most 2,048 tiles of 32 × 32 pixels (e.g., 1440 × 1440 and 2048 × 1024 fit; 1600 × 1310 returns 504); see the uncertainty below |
| Request rate | 10 requests/second per organization, shared across both models; an additional token limit applies to large bursts |

Place an image part anywhere in state:
`{"type":"image_url","image_url":{"url":"data:image/png;base64,..."}}`.
The API does not fetch HTTP(S) image URLs. State is read as serialized JSON, with
images in place; preserve meaningful ordering.

The locate cap applies to the entire mixed request, not just its locate questions
(128 ungrounded, or 100 when combined with `mode: "web_grounding"`).
Other ungrounded requests still have context, body and rate constraints. Label
stricter batching caps as client policy rather than provider limits.

Both the Decisions guide and the OpenAPI spec limit images to 2,048 tiles of
32 × 32 pixels (stating 1440 × 1440 and 2048 × 1024 fit, while 1600 × 1310
returns `504` after about a minute) and estimate about 1,000 input tokens per
megapixel. Resize images client-side before sending while preserving required
visual detail (oversized-image timeouts were not live-tested on v1.3); check
formats, encoded body size, and total-input limits separately. Treat the
megapixel figure as an estimate and budget from returned `usage.input_tokens`.

## Grouping, models, and billing

Per `SKILL.md`, both v1.3 models evaluate all questions in a request over shared
state (Perplexity notes questions *"can still affect one another a little through
the shared `state`"*). State is billed once per request unless total input
exceeds 256K tokens, in which case the API splits questions into consecutive
**groups**, runs them sequentially (adding latency), and bills state per group.
Returned usage already includes any repetition; there is no explicit split
indicator in the response. State plus any single question that cannot fit
returns `400`. Leave headroom below 256K and keep question sets fixed while
tuning thresholds.

| Model | Alias | USD per million input tokens |
| --- | --- | --- |
| `pplx-decider-v1.3` | `pplx-decider-latest` | 0.02 |
| `pplx-decider-flash-v1.3` | `pplx-decider-flash-latest` | 0.01 |

Output tokens are free; there is no request fee. Aliases follow newer models and
bill at the selected model's rate. Earlier models (`pplx-decider-v1.2`, `pplx-decider-flash-v1.2`, and
`pplx-decider-v1-27b`, with legacy alias `pplx-decider-v1.1-27b`) remain
supported without `locate`. Note that v1.2 models group questions differently:
`pplx-decider-v1.2` lets questions see one another, whereas
`pplx-decider-flash-v1.2` answers each question independently. Aliases and
version routing can change over time; neither an alias nor a versioned name
proves immutable serving identity.

The latest aliases currently select the v1.3 models above; their `perplexity/`
prefixed forms are also accepted. Response `model` echoes the requested name,
not a resolved serving version. Revalidate after model-routing changes.

Compare complete billed usage and quality rather than token rates alone. Both
models bill state once per request unless input overflows 256K tokens. Published
default per-minute token limits are 15 million/minute for Standard and 4
million/minute for Flash, with a default 10 requests/second cap shared across
models; organizations can have custom limits, and public docs do not list
hourly token caps. Inspect `x-ratelimit-limit` on successful responses for your
organization's actual requests-per-second limit. See [evaluation.md](evaluation.md).

With grounding, retrieval charges are separate from inference. Fetched text and
search evidence are already included in input usage (repeating per overflow
group only if total input exceeds 256K tokens). Use `usage.tool_calls_details` (not evidence list length)
to inspect billable search and fetch operation counts. See
[grounding costs](web-grounding.md#account-for-the-full-cost).

## Errors and headers

| Status | Documented interpretation |
| --- | --- |
| 400 | Invalid JSON, fields, model, types, limits, unsupported image URL, invalid `mode` (including null or empty), more than 100 grounded questions, or invalid locate model/state/URL-grounding/count combination |
| 401 | Missing/invalid key or incorrect authentication header |
| 404 / 405 | Wrong path / method; empty body |
| 413 | Body too large |
| 429 | Request/token rate limit; `Retry-After` is seconds |
| 5xx | Service failure or timeout; 504 may contain HTML. The OpenAPI spec notes that images over 2,048 tiles also return 504 after about a minute. |

Branch on HTTP status and use `error.message` for diagnosis. The schema lists both
`invalid_request` and `invalid_request_error`; tolerate both rather than depending
on one `error.type` spelling. Exact message wording is not a stable machine
contract. `error.code` may be a string, number, or null; do not use it as the
dispatch field. Check status and content before parsing JSON.
`x-request-id` is documented on success and most errors, absent on 401,
404, and 504. Successful responses carry `x-ratelimit-limit`, `-remaining`,
`-used`, and `-reset` (Unix seconds).

## Timeout starting values

Preserve the project's timeout policy and choose deadlines from measured
workload latency. Perplexity's Decisions guide uses a 30-second client timeout
in its starter examples, and the
[ticket-triage cookbook](https://docs.perplexity.ai/docs/cookbook/examples/decisions-api-ticket-triage/README.md)
reports 150 to 250 ms for most small requests (590 to 659 input tokens) with
occasional multi-second responses. In our 6 December 2026 smoke checks
([smoke artifacts](https://github.com/goolamabbas/curated-skills/blob/main/examples/pplx-decision-smoke/smoke-results.json)),
5-run ungrounded medians on 99 to 131 input tokens were 0.27 to 0.40 s (single-run
342 to 347 token triage calls took 0.29 to 0.36 s in `smoke-results.json`, and
0.36 to 0.49 s in the simultaneous `pplx-vs-jev-checks.json` run) and a single
grounded call (4,036 tokens) took 0.69 s. The API submits a mixed `locate` + decision request as one
inference call counting `state` once (internal forward-pass count undocumented;
measure latency directly). Large inputs, overflow splitting, web retrieval, and
load can add significant latency. The OpenAPI spec documents a gateway timeout at
about a minute (`504`); increasing the client deadline cannot prevent it.

Measure tail latency on real payload sizes rather than assuming 30 seconds fits
every large request. Use bounded backoff within an overall deadline. For
repeated heavy-request timeouts, reduce input or questions and re-evaluate
changed grouping. See [implementation.md](implementation.md) for failure
handling.
