# Choose between Perplexity, TypeSafe/Jev, Gemini, and Exa

All four decision surfaces return structured probabilities your code can act on directly (`noul`, `choice`, `score`). Pick by **input modality and retrieval needs**: **Perplexity Standard/Flash (`v1.3`)** for low-cost supplied text/image judgments, `locate` spans, or optional web grounding; **TypeSafe/Jev (`1.14`)** for independent parallel text/image evaluation, versioned serving IDs, or `Box` detection; **Google Gemini Decision 1 (`gemini-decision-1`)** for **native audio, video, and PDF** inputs or up to 1,000 isolated questions ([Gemini guide](../gemini-decision/guide.md)); and **Exa Decisions** (powered by Jev inside Exa Search) when every decision must be grounded in **live filtered web search** (`domain`, `date`, `category`, `maxAgeHours`, `outputSchema`) in one call ([Exa guide](../exa-decision/guide.md)).

Covers Perplexity **v1.3** and TypeSafe **Jev** (checked **6 December 2026**), Google **Gemini Decision 1 (`v1beta`)** (checked **8 December 2026**), and **Exa Decisions** (checked **9 December 2026**). No independent multi-model benchmark was run for this guide; evaluate candidates and thresholds on your own labelled cases.

## Where to start

| Candidate | Strongest fit | What to verify on your workload |
| --- | --- | --- |
| **Perplexity Standard** (`pplx-decider-v1.3`) | Default Perplexity starting point: `$0.02/M`, 256K default context, 15M TPM default limit, plus Perplexity-only `mode: "web_grounding"` and `locate` text-span extraction. | Accuracy on hard or ambiguous cases, tail latency, and whether adding or removing questions shifts shared-state answers. |
| **Perplexity Flash** (`pplx-decider-flash-v1.3`) | High-volume, well-scoped Perplexity workloads at `$0.01/M` (half of Standard) once Standard sets a quality baseline. | That accuracy holds without raising human-review volume, and that traffic fits Flash's lower `4M` TPM default limit. |
| **TypeSafe/Jev** (`jev-1.14.0`) | Independent parallel text/image evaluation (such as speculative fan-out), versioned serving IDs in every response, `Box` image-region detection, or existing TypeSafe stacks (`$0.042/M`, 64K/32K default or opt-in 262K). | Accuracy on your labelled cases, whether inputs fit default 64K/32K limits (or need the opt-in 262K header), and TypeSafe's midpoint score-confidence baseline. |
| **Gemini Decision 1** (`gemini-decision-1`) | Native **audio, video, PDF**, and image decisions with zero separate OCR/ASR, up to 1,000 strictly isolated questions, alphabetical key-order invariance, and a no-cost AI Studio prototyping tier (`$0.10/M` paid, 256K context; [Gemini guide](../gemini-decision/guide.md)). | `low` vs. `medium` media resolution cost/accuracy, `noul` bounds (`0.01`–`0.99`), raw top-probability `confidence`, and HTTP `400` safety-block handling. |
| **Exa Decisions** (`POST /search` + MCP `web_search_advanced_exa`) | Live **filtered web-grounded** decisions (up to 100 Jev questions judged from top 20 highlights) paired with `outputSchema` extraction at **`$0` extra** over Search (`$4–$7/1k`, `$10/mo` free credits; [Exa guide](../exa-decision/guide.md)). | `decisionPrompt` domain pinning, `evidence_sufficiency` gating alongside `confidence` and `refusal`, and ZDR/HIPAA/EU gates. |

### Vendor benchmarks vs. self-verifiable properties

Separate **vendor-run benchmarks** (which you cannot easily replicate) from **basic API behaviors** you can verify directly on your own inputs in a handful of calls.

In Perplexity's [12 November 2026 release post](https://www.perplexity.ai/hub/blog/perplexity-decider), Perplexity reported the following head-to-head comparisons against Jev 1.14:

| Metric (Perplexity-reported) | Standard v1.3 | Jev 1.14 | Caveat |
| --- | :---: | :---: | --- |
| Agreement with frontier LLM judges (1M production requests) | 93.98% | 93.35% | LLM-judge agreement on Perplexity's sampled traffic, not human-verified ground truth. |
| Repeat variability on identical inputs | 0% changes | 1.88% changes | Vendor-run serving stability test. |
| Flips under label or option reordering | 0.27% | 2.69–4.84% | Vendor-run prompt-sensitivity test. |

Treat headline accuracy benchmarks as starting evidence only. By contrast, mechanical properties are trivial to check yourself on whichever provider you evaluate:

- **Question independence (2 calls):** Send Question A alone, then send Question A batched with extra unrelated or conflicting questions over the exact same `state`, and compare the returned probabilities.
- **Repeat & option-order stability (a few calls):** Replay identical requests and permute choice option ordering on a small sample of your own boundary cases.

#### Recorded live sanity checks (6–8 December 2026)

Running those checks live across `pplx-decider-v1.3` and `jev-1.14.0` (6 December 2026; [`pplx-vs-jev-checks.json`](https://github.com/goolamabbas/curated-skills/blob/main/examples/pplx-decision-smoke/pplx-vs-jev-checks.json)) plus `gemini-decision-1` (8 December 2026; repeat stability and option-order checks recorded in [`examples/gemini-decision-smoke/smoke-results.json`](https://github.com/goolamabbas/curated-skills/blob/main/examples/gemini-decision-smoke/smoke-results.json), and question independence observed in a separate 8 December live check—now also built into [`scripts/run-gemini-smoke.mjs`](https://github.com/goolamabbas/curated-skills/blob/main/scripts/run-gemini-smoke.mjs)) on our support-triage policy and a borderline mixed ticket (`n = 1` per permutation, `5` repeat runs; small smoke check, not a benchmark) showed:

| Check | `pplx-decider-v1.3` | `jev-1.14.0` | `gemini-decision-1` |
| --- | --- | --- | --- |
| **Question independence** (`human_review` solo vs. 3q normal / 4q steering batch) | `0.4275` solo vs. `0.6166` (3q) / `0.6212` (4q) (**`+0.19`** shift) | `0.82` solo vs. `0.82` (3q) / `0.84` (4q) (`0.00` normal; `+0.02` steering, within its `0.01`–`0.02` repeat jitter) | **`0.927644`** across solo, 3q, and 4q (**`0.000000`** shift, observed live 8 Dec; not yet in `smoke-results.json`) |
| **Repeat stability** (5 identical 3q calls) | **5/5 identical** (`0.616565`, span `0.000000`) | `0.01` span on `human_review` (`0.83`–`0.84`), `0.02` on `urgency`; 0 flips | **5/5 identical values** (`0.927644`, span `0.000000`) |
| **Choice option-order sensitivity** (3 permutations of `team`) | 0 flips (`technical`: `0.8437`–`0.8966`, span `0.053`) | 0 flips (`technical`: `0.95`–`0.97`, span `0.02`) | 0 flips, **bit-identical** (`technical`: `0.640272`, span `0.000000` via alphabetical sort) |

## How the requests differ

A **request** is one API call containing state and questions. On Perplexity v1.3, state is processed once per request (splitting into consecutive **groups** only if total input exceeds 256K tokens).

Consider a support ticket asking two questions over the same message and policy: **Does this message require human review?** and **Which team should own it?**

| What happens | Standard and Flash v1.3 | Jev (1.13 / 1.14) |
| --- | --- | --- |
| What each question reads | Its own instructions and the shared state ([grouping docs](https://docs.perplexity.ai/docs/decisions/decisions#grouping-questions)). | Its own question and the shared state, evaluated in parallel ([TypeSafe state guide](https://docs.typesafe.ai/concepts/state)). |
| Can adding another question affect the answer? | Slightly. Perplexity notes questions *"can still affect one another a little through the shared `state`"* ([grouping docs](https://docs.perplexity.ai/docs/decisions/decisions#grouping-questions)). | Evaluated independently across questions ([TypeSafe state guide](https://docs.typesafe.ai/concepts/state)); verify with the 2-call check above if strict isolation matters. |
| Is one answer passed to the next question? | No. Questions run together in one request, not as sequential steps. | No. Application code combines the answers. |

Perplexity describes state tokens as attending to all questions in the request while each question attends only to state and its own tokens ([architecture post](https://www.perplexity.ai/hub/blog/perplexity-decider)). Keep the question set fixed while tuning thresholds, put shared policy in `state` with complete non-overlapping criteria in each question, and enforce routing rules in application code—never rely on implicit interaction to enforce policy.

If state plus all questions exceeds 256K tokens on Perplexity, the API splits questions into consecutive groups and bills state per group (state plus any single question must fit). Leave headroom below 256K and compare grouped vs separate requests only if interaction could change an important action.

See the [same support workflow across Perplexity, TypeSafe/Jev, and Gemini](worked-example.md#choose-the-request-layout). These descriptions cover the hosted APIs.

## Inputs, limits, and cost

Token-billed services below (Perplexity, TypeSafe/Jev, and Gemini) are priced in USD per million input tokens with `$0` output tokens; Exa Decisions is billed per 1,000 searches (`$0` extra beyond Search).

| Hosted option | Inputs and default context | Input rate and shared state |
| --- | --- | --- |
| Standard v1.3 | Text and images; state plus each question must fit under 256K tokens (oversized question sets split into groups). | **$0.02/M**; state billed once per request (or per group on overflow). |
| Flash v1.3 | Text and images; state plus each question must fit under 256K tokens. | **$0.01/M**; state billed once per request (or per group on overflow). |
| Jev 1.13 / 1.14 | Text and images; 64K per request and 32K for state plus each question by default (opt-in 262K via header). | **$0.042/M**; state billed once per batched request ([parallel-questions cookbook](https://docs.typesafe.ai/cookbooks/parallel_questions.md)). |
| Gemini Decision 1 (`gemini-decision-1`) | Text, images, **audio, video, and PDFs**; 256K (`262,144`) tokens, up to 1,000 isolated questions. | **$0.10/M** (plus no-cost AI Studio prototyping tier); shared `input` billed once, zero OCR/ASR fees ([Gemini docs](https://aistudio.google.com/docs/decisions-api)). |
| Exa Decisions (`POST /search` / MCP) | Live **filtered web highlights** (top `<= 20` retrieved pages, 1–100 Jev questions; optional `outputSchema`). | **`$0` extra** beyond Exa Search (`Lite` `$4/1k`, `Auto` `$7/1k` for up to 10 results; extra results billed at Search rates; `$10/mo` free credits; [Exa docs](https://exa.ai/docs/search/decisions)). |

Sources: [Perplexity models, grouping, and pricing](https://docs.perplexity.ai/docs/decisions/decisions#models), [TypeSafe models and limits](https://docs.typesafe.ai/models), [Gemini Decisions API](https://aistudio.google.com/docs/decisions-api), and [Exa Decisions](https://exa.ai/docs/search/decisions). Long contexts get slower and can lose accuracy on **any** model; TypeSafe defaults to 64K/32K and makes 262K opt-in via the `TypeSafe-Danger-Zone-Long-Context: true` header with an explicit warning, while Perplexity and Gemini allow 256K by default. Evaluate long-document workloads separately on whichever provider you test. Perplexity image inputs have additional format, tile-count, and body-size limits; see the [API reference](../../skills/pplx-decision/references/api-snapshot.md#limits-and-images).

For **three questions over a 10,000-token text state**, shared context alone costs **$0.0002 on Standard**, **$0.0001 on Flash**, **$0.00042 on Jev**, and **$0.001 on Gemini Decision 1** (context-only arithmetic excluding question tokens, overhead, and retries; for audio/video/PDF workloads, Gemini avoids separate ASR/OCR charges). Tokenization differs across providers, so compare actual returned `usage.input_tokens`, quality, latency, and human-review workload rather than token rates alone. See the [guide's cost breakdown](guide.md#what-a-small-workflow-might-cost).

**High-volume suitability is not a throughput guarantee:** Perplexity's [published default limits](https://docs.perplexity.ai/docs/decisions/decisions#request-limits) are 4 million tokens per minute for Flash versus 15 million for Standard, with 10 requests per second shared across both. Check your account limits early and request increases before scaling up.

### Account for optional web grounding

Standard and Flash both support optional built-in web grounding (`mode: "web_grounding"`). Retrieval runs before inference, and fetched text plus search snippets count as input tokens (repeating per group only on overflow). Because retrieved evidence is shared across the request, changing the grounded question set can change retrieved sources; keep both the question set and retrieval configuration fixed while tuning thresholds. See [where evidence comes from](guide.md#where-does-the-evidence-come-from) and the [grounding reference](../../skills/pplx-decision/references/web-grounding.md).

Perplexity also supports [locate text extraction](../../skills/pplx-decision/references/locate.md), returning character-offset spans rather than classification distributions.

## Interpreting the answers

- **Yes/no probability (`noul`)** estimates whether the statement is true. Near `0.5` means uncertainty, not medium urgency. On Perplexity, TypeSafe/Jev, and Exa, `noul` has no separate `confidence` field; Gemini also returns `confidence = max(noul, 1 - noul)`.
- **Choice** selects among supplied options. Option coverage matters: a confident choice cannot fix a missing category.
- **Score** averages over ordered rubric levels. The weighted average can hide split uncertainty between extremes, so inspect the full distribution when it matters.
- **Confidence** differs across providers—never transfer cutoffs blindly between them: **Gemini Decision 1** and **Exa Decisions** (observed live on `choice` and `score`) return raw top-outcome probability (`max(probabilities)`; Gemini also returns `max(noul, 1 - noul)` on `noul`), **Perplexity** normalizes `score` confidence against average distance from the most likely level, and **TypeSafe/Jev** (direct `/v1/systemone`) normalizes `score` confidence against distance from the rubric midpoint. On Exa, pair high top probability with an `evidence_sufficiency` rubric and handle `{ type: "refusal" }`. Always verify calibration on your own labelled data before locking cutoffs.

The [worked example](worked-example.md#turn-answers-into-application-behavior) connects these signals to application rules. Exact formulas, version identity, and migration checks are in the checklist below.

## Practitioner checklist

<details>
<summary>Before building or migrating an integration</summary>

- **Define what you are comparing.** Keep each configuration’s state, questions, and layout fixed across runs, and compare candidates on the same held-out cases. Allow documented model-specific request designs when comparing complete workflows, and report those differences. The [migration reference](../../skills/pplx-decision/references/porting-from-typesafe.md#reconsider-grouping-first) explains why speculative unused TypeSafe fan-out questions should be pruned when porting.
- **Check what each number means.** Both providers' choice confidence formulas agree for more than one option: `(p_top - 1/n) / (1 - 1/n)`. Their score formulas both normalize probability-weighted distance from the most likely level, but use different baselines: [Perplexity](https://docs.perplexity.ai/docs/decisions/decisions#score) averages distances from the most likely level, while [TypeSafe](https://docs.typesafe.ai/confidence#score) averages distances from the rubric midpoint. On Perplexity’s three-level published example (`spread ≈ 0.2161`), Perplexity’s baseline of 1 gives confidence about **0.78**, while TypeSafe’s baseline of 2/3 gives about **0.68**—so a `0.70` cutoff triggers different actions. See the [API snapshot](../../skills/pplx-decision/references/api-snapshot.md#confidence-calculations) for exact formulas.
- **Distinguish a requested model name from serving identity.** [TypeSafe's response identifies the version that answered](https://docs.typesafe.ai/models). [Perplexity echoes the requested name](https://docs.perplexity.ai/api-reference/decisions-post), and [aliases or retired version names can route to newer models](https://docs.perplexity.ai/docs/decisions/decisions#previous-versions). Record requested names and evaluation dates, follow changelog notices, and re-evaluate after routing changes.
- **Compare the completed workflow.** Measure errors, review rates, latency, and total billed input at your operating thresholds—including retries, retrieval, and any generative calls. See the [cost example](guide.md#what-a-small-workflow-might-cost) and [evaluation guidance](../../skills/pplx-decision/references/evaluation.md).
- **Check the operational contract.** Use the [API snapshot](../../skills/pplx-decision/references/api-snapshot.md) and live provider docs. Perplexity `locate` requires text-only string state with no images (and works with web grounding over string state, though not a bare page URL `state`); Jev 1.14 lists Box, a different primitive with its own contract.

</details>

## Check your understanding

<details>
<summary>Can an unused fourth question change the first answer?</summary>

It can, slightly. Perplexity notes that questions in one request *"can still affect one another a little through the shared `state`"* (and with web grounding, an extra question can change the shared retrieved evidence). Neither vendor publishes a task-specific magnitude; prune speculative unused questions and test whether adding or dropping questions affects actions on your own cases.

</details>

<details>
<summary>Does a score of 1 mean the model confidently chose the middle of three levels?</summary>

No. Probabilities `(0, 1, 0)` and `(0.5, 0, 0.5)` both average to `1` on levels `0`, `1`, and `2`: one concentrates all probability on the middle level, while the other splits evenly between extremes. Under [Perplexity’s score-confidence formula](https://docs.perplexity.ai/docs/decisions/decisions#score), `(0, 1, 0)` has `spread = 0` (confidence `1.0`), whereas `(0.5, 0, 0.5)` has `spread = 1.0` against `baseline = 1.0` (confidence `0.0`). Inspect the distribution whenever extremes carry different costs.

</details>

<details>
<summary>Does the same Perplexity version name in two responses prove the same model served both?</summary>

No. Perplexity echoes the requested name, and a retired version name can route to its replacement. Watch changelog notices and re-evaluate affected workflows.

</details>

[Back to the guide](guide.md) · [Follow the worked example](worked-example.md) · [Choose a prompt](guide.md#choose-a-starting-point)
