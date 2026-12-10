---
name: pplx-decision
description: >-
  Build, port, evaluate, or explore applications using Perplexity Decisions
  (`/v1/decisions`, `pplx-decider` models) for calibrated yes/no (`noul`),
  multiple-choice (`choice`), rubric (`score`), `locate` text-span extraction,
  and optional `web_grounding`. Use for Perplexity decision-model integrations,
  project-fit assessments, and TypeSafe/Jev-to-Perplexity migrations; not for
  native audio/video/PDF decisions (use `gemini-decision`), live filtered web
  search decisions (use `exa-decision`), general Perplexity search, or
  TypeSafe-only work.
---

# Build with Perplexity Decisions

Start from the user-visible behavior and identify the semantic judgments
it requires. Keep deterministic rules and execution in application code.
Preserve the user's stack and requested scope.

This skill’s baseline is hosted **v1.3**, checked **6 December 2026**. Preserve an
explicitly selected model; verify its contract rather than silently upgrading it.
For an upgrade, revalidate thresholds and request grouping.

## Choose the relevant guidance

- To investigate opportunities in an existing project, read
  [project-opportunities.md](references/project-opportunities.md).
- To implement or troubleshoot an integration, read
  [implementation.md](references/implementation.md).
- To compare models, validate thresholds, or measure a workflow, read
  [evaluation.md](references/evaluation.md).
- To migrate a TypeSafe/Jev workflow, read
  [porting-from-typesafe.md](references/porting-from-typesafe.md).
- To extract matching text spans, read [locate.md](references/locate.md) for
  text-only inputs, source offsets, compatibility, and evaluation.
- To use public web evidence, read
  [web-grounding.md](references/web-grounding.md) to choose between built-in
  grounding and application-managed retrieval.

Load only what the task needs. Audit when assessing project fit or when
unresolved architecture affects the work; concrete integrations need no
mandatory audit.

## Documentation and baseline

Start from [api-snapshot.md](references/api-snapshot.md) (checked **6 December 2026**).
Fetch live Perplexity documentation when the task depends on current pricing,
rate limits, or a model newer than v1.3, when the API returns an unexpected `400`,
or when this baseline is more than 30 days old. Live docs win any conflict:

- Index: https://docs.perplexity.ai/llms.txt
- Quickstart: https://docs.perplexity.ai/docs/decisions/quickstart.md
- Decisions guide: https://docs.perplexity.ai/docs/decisions/decisions.md
- Request/response schema: https://docs.perplexity.ai/api-reference/decisions-post.md

If Markdown retrieval fails, try the HTML page without `.md`.

## Preserve the important distinctions

- **Primitives:** Use `noul` for yes/no probability, `choice` for an option,
  `score` for an ordered rubric, and `locate` for exact text spans. `noul` has
  no separate `confidence` field (near 0.5 means uncertainty, not medium
  intensity), and a `locate` span score is not a rubric score or correctness
  probability.
- **Instructions vs. criteria:** Keep `instructions` focused on the judgment to
  evaluate against `state`, and put label definitions, `true`/`false` edge
  cases, and ordered rubric levels into `criteria` (or shared `state` when
  multiple questions rely on the same policy); `locate` ignores `criteria`.
- **Probabilities and thresholds:** Perplexity describes these as calibrated
  probabilities; confirm calibration on your own labelled data before locking
  thresholds. Keep `confidence` distinct from the probability of the selected
  answer. Store raw probabilities alongside verdicts so thresholds can be retuned
  without re-querying.
- **Shared state and grouping:** Both v1.3 models evaluate all questions in one
  request over shared state, isolating direct question attention while permitting
  small indirect influence through state (Perplexity notes questions "can still
  affect one another a little through the shared `state`"). Keep question sets
  fixed while tuning thresholds. State is billed once per request unless input
  exceeds 256K tokens, in which case the API splits questions into consecutive
  groups and bills state per group.
- **SDK coverage:** As of `perplexityai` 0.50.0 (Python) and
  `@perplexity-ai/perplexity_ai` 0.45.0 (TypeScript), generated SDK types cover
  only `noul`, `choice`, and `score`, with no `mode`, `locate`, or
  `search_results`. Use raw HTTP (or explicit casts) for `locate` and
  `web_grounding`, and recheck on SDK upgrades.
- **Evidence and execution:** Choose the evidence path deliberately (supplied
  state, built-in `web_grounding`, or application-managed retrieval) and check
  evidence sufficiency separately from model probabilities. Keep generated prose,
  permissions, and action execution in separate code.

## Complete the requested work

For exploration, deliver grounded opportunities and a decisive next experiment.
For implementation, complete the requested integration and verify affected
behavior within the available environment.

Verify request schemas, thresholds, and error handling with offline unit tests
first. Ask before making live paid API calls (stating expected spend) or
deploying. State what was inspected, implemented, and tested, distinguishing
live API results from mocked tests and unmeasured proposals.
