# Choose between Standard, Flash, and Jev

All three return structured judgments your code can act on directly: a yes/no probability (`noul`), a choice, or a rubric score. Pick starting candidates from the work they need to do, then evaluate actual application decisions on your own labelled examples.

Covers Perplexity's hosted **v1.3** API and TypeSafe's hosted **Jev** API, checked **3 December 2026**. Upgrading from an earlier Perplexity version? Revalidate thresholds and request grouping. No model-quality or latency benchmark was run for this guide; evaluate candidates and thresholds on your own workload.

## Where to start

**Standard and Flash belong to Perplexity; Jev is a separate TypeSafe service.** If you are building with Perplexity and unsure where to begin, evaluate Standard first. Test Flash if you have high volumes of clear, repetitive judgments and want to verify whether it meets your quality bar at lower cost. If you are comparing providers for independent judgments on text—especially several questions over shared state—include Jev.

| Candidate | Consider it when | What to verify |
| --- | --- | --- |
| **Perplexity Standard** (`pplx-decider-v1.3`) | Criteria are nuanced, errors are costly, or several related questions describe one decision. Perplexity recommends it as the default. | Whether the chosen grouping improves outcomes, and whether cost and latency meet your targets. |
| **Perplexity Flash** (`pplx-decider-flash-v1.3`) | You have high volumes of clear, focused judgments. | Whether it meets the same quality bar; a lower token rate must hold up after accounting for review volume and errors. |
| **TypeSafe/Jev** | You want documented question isolation over shared text state, or already use TypeSafe. | Quality on your task, context limits, and provider-specific confidence and version handling. |

Standard and Flash guidance follows the [Perplexity Decisions guide](https://docs.perplexity.ai/docs/decisions/decisions#models); including Jev reflects the question isolation described in the [TypeSafe introduction](https://docs.typesafe.ai/introduction). The categories overlap, and all three can serve the support workflow below.

Both Perplexity v1.3 models share state within each processing group (isolating direct question attention while permitting indirect influence through state), whereas Jev documents independent evaluation against shared state.

## How the requests differ

A **request** is one API call containing state and questions. A **processing group** is the set of questions either Perplexity model evaluates together; a very large request splits into multiple groups.

Consider the support ticket from our walkthrough:

> “After importing a CSV, my saved contacts disappeared. My team cannot work.”

The shared state contains that message and the support policy (possible lost data needs human review; Technical Support owns imports and missing records). Compare two questions: **Does this message require human review under the policy?** and **Which team should own it?**

| What happens | Standard and Flash v1.3 | Jev’s documented design |
| --- | --- | --- |
| What the team question reads | Its own instructions and the shared information. | Its own question and the same shared information, evaluated independently. |
| Does adding the review question matter? | It can. The model interprets the shared information in light of all questions in the group, so the review question can indirectly affect the team answer. | The review question does not supply extra context to the independently evaluated team question. |
| Is the review answer passed to the team question? | No. Questions run together in one processing group, not as sequential steps. | No. Application code combines the independent answers. |

**“Indirect influence” means influence through the model’s internal representation of the shared state.** The customer's original message is unchanged. In v1.3, Perplexity describes state tokens as attending to all questions while each question attends only to state and its own tokens ([Perplexity’s architecture post](https://www.perplexity.ai/hub/blog/perplexity-decider)). Adding a review question can therefore shift how the model represents the ticket for the team question.

Jev documents independent evaluation against shared state ([TypeSafe’s state guide](https://docs.typesafe.ai/concepts/state)), so the team question must carry its full context—message, routing policy, and options—without relying on other questions in the same call.

Keep the question set and grouping fixed while tuning thresholds. If state plus all questions exceeds the input limit, Perplexity splits questions into consecutive groups and bills state again per group (state plus any single question must fit). Leave headroom, re-evaluate whenever grouping changes, and compare grouped vs separate requests whenever question interaction could flip an important action.

For either provider, put shared policy in state and complete meaning in each question. If routing must strictly depend on the review result, enforce that rule in application code or make a second request—never rely on indirect influence to enforce policy.

Question isolation does not guarantee bit-identical probabilities across repeated calls. Measure whether run-to-run variation near your cutoffs changes application actions.

See the [same support workflow across all three](worked-example.md#choose-the-request-layout). These descriptions cover the hosted APIs.

## Inputs, limits, and cost

Prices below are USD per million input tokens; all three hosted services currently have free output tokens.

| Hosted option | Inputs and default context | Input rate and shared state |
| --- | --- | --- |
| Standard v1.3 | Text and images; state plus each question must fit under 256K tokens. Oversized question sets split into consecutive groups. | **$0.02/M**; state billed once per processing group. |
| Flash v1.3 | Text and images; state plus each question must fit under 256K tokens. | **$0.01/M**; state billed once per processing group. |
| Jev 1.13 / 1.14 | Text and images; 64K per request and 32K for state plus each question by default. | **$0.042/M**; TypeSafe describes ingesting state once per multi-question request. Measure returned usage for the complete request. |

Sources: [Perplexity models, grouping, and pricing](https://docs.perplexity.ai/docs/decisions/decisions#models), [TypeSafe models and limits](https://docs.typesafe.ai/models). Jev offers an opt-in 262K-token long-context mode that TypeSafe notes is slower and less accurate, so evaluate it separately rather than assuming default performance. Perplexity image inputs have additional format, tile-count, and body-size limits; see the [API reference](../../skills/pplx-decision/references/api-snapshot.md#limits-and-images).

For **three questions over a 10,000-token state**, state alone costs **$0.0002 on Standard** in one group versus **$0.0001 on Flash** (state-only arithmetic excluding question tokens, overhead, and retries). Tokenization differs across providers, so compare returned `usage.input_tokens`, quality, latency, and human-review workload rather than token rates alone. See the [guide's cost breakdown](guide.md#what-a-small-workflow-might-cost).

For Jev, **10,000 billable state tokens at $0.042/M would cost $0.00042 if counted once**, above both Perplexity figures. TypeSafe documents single-pass state ingestion, though its [API usage definition](https://docs.typesafe.ai/api/system-one#response-usage-input-tokens) does not explicitly state repeated-state billing rules in the checked passages, so verify against returned usage on real payloads.

**High-volume suitability is not a throughput guarantee:** Perplexity's [published default limits](https://docs.perplexity.ai/docs/decisions/decisions#request-limits) are 4 million tokens per minute for Flash versus 15 million for Standard, with 10 requests per second shared across both. Check your account limits early and request increases before scaling up.

### Account for optional web grounding

Standard and Flash both support optional built-in web grounding (`mode: "web_grounding"`). Retrieval runs before inference, and shared-state processing still applies. Fetched page text and search snippets count as input tokens and repeat per processing group on either model. The state-only figures above exclude retrieval charges and evidence tokens. See [where evidence comes from](guide.md#where-does-the-evidence-come-from) and the [grounding reference](../../skills/pplx-decision/references/web-grounding.md).

Because retrieved evidence is shared across the request, changing the grounded question set can change the retrieved sources and shift other answers. Keep both the question set and retrieval configuration fixed while tuning thresholds.

Perplexity also supports [locate text extraction](../../skills/pplx-decision/references/locate.md), returning character-offset spans rather than classification distributions.

## Interpreting the answers

- **Yes/no probability (`noul`)** estimates whether the statement is true. Near `0.5` means uncertainty, not medium urgency. `noul` has no separate `confidence` field.
- **Choice** selects among supplied options. Option coverage matters: a confident choice cannot fix a missing category.
- **Score** averages over ordered rubric levels. The weighted average can hide split uncertainty between extremes, so inspect the full distribution when it matters.
- **Confidence** summarizes a distribution; it is not a measured accuracy rate. Perplexity and TypeSafe normalize `score` confidence differently, so never transfer cutoffs blindly between them.

The [worked example](worked-example.md#turn-answers-into-application-behavior) connects these signals to application rules. Exact formulas, version identity, and migration checks are in the checklist below.

## Practitioner checklist

<details>
<summary>Before building or migrating an integration</summary>

- **Define what you are comparing.** Keep each configuration’s state, questions, and grouping fixed across repeated runs of the same case, and compare candidates on the same held-out cases. Allow documented model-specific request designs when comparing complete workflows, and report those differences. Evaluate grouped requests on both v1.3 models and compare separate requests when interaction matters. The [migration reference](../../skills/pplx-decision/references/porting-from-typesafe.md#reconsider-grouping-first) explains why speculative unused questions matter.
- **Check what each number means.** A score is a probability-weighted rubric index, so the same average can hide different distributions. Both providers' published choice formulas agree for more than one option: `(p_top - 1/n) / (1 - 1/n)`. Their score formulas both normalize probability-weighted distance from the most likely level, but use different baselines: [Perplexity](https://docs.perplexity.ai/docs/decisions/decisions#score) averages distances from the most likely level, while [TypeSafe](https://docs.typesafe.ai/confidence#score) averages distances from the rubric midpoint. On Perplexity’s three-level published example (`spread ≈ 0.2161`), Perplexity’s baseline of 1 gives confidence about **0.78**, while TypeSafe’s baseline of 2/3 gives about **0.68**—so a `0.70` cutoff triggers different actions. See the [API snapshot](../../skills/pplx-decision/references/api-snapshot.md#confidence-calculations) for exact formulas and the single-level case. Never transfer confidence thresholds or custom confidence code across providers without re-evaluating thresholds and **calibration** (how closely predicted probabilities match observed outcomes) on labelled data.
- **Distinguish a requested model name from serving identity.** [TypeSafe's response identifies the version that answered](https://docs.typesafe.ai/models). [Perplexity echoes the requested name](https://docs.perplexity.ai/api-reference/decisions-post), and [aliases or retired version names can route to newer models](https://docs.perplexity.ai/docs/decisions/decisions#previous-versions). Record requested names and evaluation dates, follow changelog notices, and re-evaluate after routing changes.
- **Compare the completed workflow.** Measure errors, review rates, latency, and total billed input at your actual operating thresholds—including repeated state, retries, retrieval, and any generative calls. See the [cost example](guide.md#what-a-small-workflow-might-cost) and [evaluation guidance](../../skills/pplx-decision/references/evaluation.md).
- **Check the operational contract.** Use the [API snapshot](../../skills/pplx-decision/references/api-snapshot.md) and live provider docs. Both Perplexity models split oversized question sets and repeat state per group. Perplexity `locate` requires text-only string state with no images (and works with web grounding over string state, though not a bare page URL `state`); Jev 1.14 lists Box, a different primitive with its own contract.

</details>

## Check your understanding

<details>
<summary>Can an unused fourth question change the first answer?</summary>

Yes. On either Perplexity v1.3 model, adding a question can change how the model internally represents the shared state read by another question—even though the original text is unchanged and no answer is passed between questions. With web grounding, an extra question can also change the shared retrieved evidence. Jev documents independent question evaluation, though repeated calls are still not guaranteed to be numerically identical. Test both interaction and run-to-run stability where they could flip an action.

</details>

<details>
<summary>Does a score of 1 mean the model confidently chose the middle of three levels?</summary>

No. Probabilities `(0, 1, 0)` and `(0.5, 0, 0.5)` both average to 1 on levels 0, 1, and 2: one concentrates all mass on the middle level, while the other splits evenly between extremes. [TypeSafe’s score formula](https://docs.typesafe.ai/confidence#score) gives these confidence values of 1 and 0, respectively. Inspect the distribution whenever extremes carry different costs.

</details>

<details>
<summary>Does the same Perplexity version name in two responses prove the same model served both?</summary>

No. Perplexity echoes the requested name, and a retired version name can route to its replacement. Watch changelog notices and re-evaluate affected workflows.

</details>

[Back to the guide](guide.md) · [Follow the worked example](worked-example.md) · [Choose a prompt](guide.md#choose-a-starting-point)
