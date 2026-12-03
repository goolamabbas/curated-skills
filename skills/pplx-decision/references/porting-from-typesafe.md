# Port a TypeSafe or Jev workflow

Preserve the application's intended decisions, not merely its JSON structure.
Read the actual request builder, answer consumer, thresholds, and tests before
choosing changes. A migration request does not require a separate whole-project
opportunity audit.

## Verify both contracts

Consult the current [TypeSafe API](https://docs.typesafe.ai/api/system-one.md), installed SDK
types, and [Perplexity schema](https://docs.perplexity.ai/api-reference/decisions-post.md).
Use the [Perplexity baseline](api-snapshot.md) as a dated fallback. Verify both
providers' field names, criteria shapes, limits, and missing-answer behavior.

## Reconsider grouping first

TypeSafe's [state guide](https://docs.typesafe.ai/concepts/state.md) describes
independent question evaluation, and its
[fan-out guide](https://docs.typesafe.ai/patterns/fan-out.md) encourages
speculative branch questions whose unused results code ignores. On Perplexity
v1.3, direct question attention is isolated while Perplexity notes questions
"can still affect one another a little through the shared `state`" (see
`SKILL.md`). When porting speculative TypeSafe fan-out branches, prune unused
questions rather than assuming zero interaction, and never rely on question
ordering to enforce policy—keep enforcement in code.

Group questions about the same state when useful; compare separate requests when
interaction could alter important decisions. Put complete policy and evidence in
state and complete meaning in each question. A branch requiring new evidence or
an earlier answer belongs in a later stage. Grounded speculative questions can
also change the shared retrieved evidence. Keep request composition fixed during
comparison and retune policy on the target model.

Preserve the existing evidence path unless changing it is part of the migration.
Perplexity's optional web grounding adds public retrieval before evaluation; it is
not required for porting supplied-state judgments. Enabling it changes evidence,
cost, latency and reproducibility, so evaluate that as a separate design change.
See [web-grounding.md](web-grounding.md).

## Recalculate state, capacity, and cost

Client-side candidate fan-out repeats the shared context actually sent to each
request. Keep only relevant state without discarding necessary relationships;
N candidates need not mean N copies of the entire original state. Consider a
cheap prefilter before model scoring when quality permits.

Account for requests per user action, shared organizational traffic, retries,
concurrency, and input-token bursts using the [current limits](api-snapshot.md#limits-and-images).
Do not transfer TypeSafe batching latency or billing assumptions. Compare the
whole path using [evaluation.md](evaluation.md), including any retrieval and
generative work that remains.

## Adapt transport and interpretation

Use `client.decisions.create()` in `perplexityai>=0.44.0` /
`@perplexity-ai/perplexity_ai>=0.39.0` for plain `noul`/`choice`/`score`
calls, or a thin HTTP wrapper. As of `0.50.0` (Python) and `0.45.0`
(TypeScript), generated SDK types omit `mode`, `locate`, and `search_results`,
so use raw HTTP or explicit casts for grounding and extraction.

Put complete question meaning in instructions rather than relying on IDs or
other questions. Keep question order fixed when comparing runs.

Use meaningful choice-option names, particularly when their descriptions are null.
Structured instructions can clarify definitions and exclusions, but preserve each
primitive's outer criteria shape.

Treat response similarities as interface conveniences, not calibrated equivalence.
Noul has no separate confidence; choice/score confidence is distinct from the
selected probability. TypeSafe [publishes its confidence formulas](https://docs.typesafe.ai/confidence).
Perplexity's [published choice formula](https://docs.perplexity.ai/docs/decisions/decisions#score)
matches TypeSafe's for more than one option. Their score formulas normalize
distance differently: Perplexity's baseline is the average distance of all levels
from the most likely level; TypeSafe's is measured from the rubric midpoint.
Both are normalized. Perplexity's three-level example has spread about 0.2161:
dividing by 1 gives confidence about 0.78, while TypeSafe's baseline of 2/3 gives
about 0.68. See the [exact Perplexity formulas](api-snapshot.md#confidence-calculations).
Matching formulas do not establish matching predictions or calibration;
reevaluate probability and confidence thresholds on the target provider and model.
Check score-index meaning, string probability keys, answer
IDs, and required values explicitly. Follow [implementation.md](implementation.md)
for invalid responses, splitting, image checks, and retry handling.

For extraction, Perplexity [locate](locate.md) requires a string state and no
images (it works with `mode: "web_grounding"` over string state, though not a
bare URL `state`). Jev’s Box primitive is not an interchangeable text-span
contract; inspect the actual source workflow before mapping types.

## Establish behavioral equivalence or an intentional change

Compare old and new application outcomes on independently labeled cases. Include
unused speculative questions, candidate-set changes, missing context, and cases
near action boundaries. Reevaluate thresholds even if names and numeric ranges
match. Measure end-to-end cost and latency under realistic shared capacity.

Report preserved and changed behavior, test results, and outstanding measurements.
Respect the requested review/deployment boundary and existing inference budget.
