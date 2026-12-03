# From a customer message to an actionable support decision

A support application needs to decide who should handle a message, whether a person must review it, and how urgently to place it in the queue. This walkthrough shows how to design those judgments with Perplexity Standard, Flash, or TypeSafe/Jev, then use code to control what happens next.

Covers Perplexity's hosted **v1.3** API and TypeSafe's **Jev** API, checked **3 December 2026**. Upgrading from an earlier Perplexity version? Revalidate thresholds and request grouping.

**Scope note:** The messages, policy, probabilities, and cutoffs in the walkthrough tables below are illustrative teaching fixtures rather than a benchmark. The complete 3-question Perplexity request payload was smoke-tested live against Standard v1.3 and Flash v1.3 on 3 December 2026 to verify the API contract (results shown in the optional callout below).

## Start with the application policy

Our fictional product is a contact manager. Technical Support handles product failures and missing records; Billing handles charges, refunds, and invoices. A Review queue handles unclear ownership. Possible lost data and insufficient information require human review. An urgency rubric determines queue priority, independently of which team owns the case.

The application may suggest a team or flag a ticket. It does not automatically contact a customer, issue a refund, or confirm that data was actually lost. Those are separate actions with their own evidence and permissions.

## Supply the evidence as state

State is what the model can inspect. Include the customer's words, relevant product facts, and the triage policy, distinguishing reported claims from verified facts. In production, retrieval might add account details or incident status; a decision model does not look them up by itself. Perplexity's optional web grounding can fetch public evidence (such as a public status page), while private account records require an authorised data source. See [where evidence comes from](guide.md#where-does-the-evidence-come-from).

| Customer message | What this case teaches |
| --- | --- |
| “Please send the invoice for last month's subscription. Everything is working.” | Clear billing ownership; no reported disruption. |
| “After importing a CSV, my saved contacts disappeared. My team cannot work.” | Technical ownership and an urgent review for possible lost data. The report is not proof that records were deleted. |
| “Something changed after yesterday. Can you fix it?” | Insufficient information: request clarification through a reviewed workflow rather than inventing a cause. |

## Ask three focused questions

Each judgment has a specific job in the application:

| Question | Type | How the application uses it |
| --- | --- | --- |
| Does this message require human review under the supplied policy? | `noul` | Decide whether a person must inspect the ticket before any automatic route. |
| Which team should own this ticket? | `choice` | Suggest Technical Support, Billing, or Review. |
| What urgency does the reported disruption justify? | `score` | Prioritize the queue using the defined rubric, not the customer's tone alone. |

Define the rubric as **0: routine request, no reported disruption; 1: work is impaired, with no reported lost data or complete blockage; 2: possible lost data or work is blocked**. These are business definitions, not universal meanings of urgency. When evidence is insufficient, the human-review question takes precedence; a numeric urgency answer does not fill in missing facts.

<details>
<summary>Inspect the complete Perplexity Standard request body</summary>

Request body following the [documented Perplexity request structure](https://docs.perplexity.ai/docs/decisions/decisions#basic-usage) (smoke-tested live on `pplx-decider-v1.3` and `pplx-decider-flash-v1.3` on 3 December 2026; HTTP 200, `313` input tokens):

```json
{
  "model": "pplx-decider-v1.3",
  "state": {
    "product": "A contact manager",
    "customer_message": "After importing a CSV, my saved contacts disappeared. My team cannot work.",
    "triage_policy": {
      "human_review": "Required for possible lost data, unclear ownership, or insufficient information to triage. A clear routine request with enough information does not require review.",
      "technical": "Product failures, imports, and missing records",
      "billing": "Charges, refunds, and invoices",
      "priority": "Possible lost data or blocked work takes highest priority. Treat the message as a report, not a verified incident."
    }
  },
  "questions": {
    "human_review": {
      "type": "noul",
      "instructions": "Does this message require human review under the supplied triage policy?"
    },
    "team": {
      "type": "choice",
      "instructions": "Which team should own this ticket under the supplied policy? Choose review if ownership is unclear.",
      "criteria": {
        "technical": "Product failures, imports, or missing records",
        "billing": "Charges, refunds, or invoices",
        "review": "Ownership is unclear, outside these categories, or needs clarification"
      }
    },
    "urgency": {
      "type": "score",
      "instructions": "What urgency does the reported disruption justify under the supplied policy?",
      "criteria": [
        "Routine request, no reported disruption",
        "Work is impaired, with no reported lost data or complete blockage",
        "Possible lost data or work is blocked"
      ]
    }
  }
}
```

</details>

## Choose the request layout

Keep the same policy and evidence available to every question. Starting layouts across the three candidates:

| Option | Layout for this example | Why |
| --- | --- | --- |
| **Standard** | One request with state and all three related questions, within one processing group. | The questions share explicit policy and state. Indirect influence through shared state remains, so evaluate the combined design. |
| **Hosted Flash** | One request with the same state and all three questions, within one processing group. | Flash v1.3 shares state; evaluate quality and total cost against Standard. |
| **Jev** | One TypeSafe request with text state and three focused questions. | Questions are evaluated independently against shared state. Combine their answers in application code. |

For Flash, send the same request with `model` set to `pplx-decider-flash-v1.3`. On both Perplexity v1.3 models, each question reads its own instructions and the shared state, while the model interprets that state in light of all questions in the group—so the human-review question can indirectly affect the team judgment without rewriting the message or passing answers sequentially.

Jev documents independent question evaluation: the team question sees the message and routing policy without the review question supplying extra context. Under either design, application code must enforce that a suggested team cannot bypass required human review. See [the side-by-side explanation](model-comparison.md#how-the-requests-differ).

For Jev, follow the [TypeSafe API and SDK documentation](https://docs.typesafe.ai/introduction/quickstart) for endpoint, credentials, and schema validation. Switching between Perplexity and Jev requires revisiting grouping, confidence handling, and thresholds rather than swapping a model string.

These layouts follow [Perplexity's grouping guidance](https://docs.perplexity.ai/docs/decisions/decisions#grouping-questions) and the [TypeSafe state guide](https://docs.typesafe.ai/concepts/state).

## Turn answers into application behavior

Suppose the application receives the following illustrative fixture for the missing-contacts message:

| Signal | Illustrative value | Meaning |
| --- | --- | --- |
| Human-review probability | `0.90` | Strong signal that a person should review the ticket under the policy. |
| Team choice probabilities | Technical `0.90`; Billing `0.02`; Review `0.08` | Technical has the largest probability among the supplied options. |
| Urgency probabilities | Level 0: `0.05`; Level 1: `0.15`; Level 2: `0.80` | Most mass is on possible lost data or blocked work. |
| Expected urgency score | `1.75` | `0 × 0.05 + 1 × 0.15 + 2 × 0.80`; a weighted average over the rubric, not a confidence value. |

A demonstration policy with unvalidated starting cutoffs might work as follows:

1. If a required answer is unavailable or malformed, route the ticket to Review; never treat a failure as a negative answer.
2. If human-review probability is **0.20 or higher**, or the selected team is Review, require a person. The deliberately low cutoff prioritizes catching review cases at the expense of extra manual review.
3. Otherwise, allow an automatic team route only when its top probability is **at least 0.85**. Send other cases to Review.
4. If level-2 urgency probability is **at least 0.50**, flag high priority within its queue. Otherwise use the expected urgency score as a queue-ordering hint.

Under these rules, code sends the ticket for **high-priority human review** with **Technical Support as the suggested owner**. The `0.90` team probability cannot bypass required human review, and a person still investigates what happened to the contacts.

<details>
<summary>What happened in a single live v1.3 smoke check (Standard vs Flash)</summary>

Sending the exact 3-question JSON above on 3 December 2026 (`313` input tokens each; `n = 1`, not a benchmark) shows why per-model threshold tuning matters:

- **Standard v1.3** (`0.48 s`): `human_review = 0.98`, `team = review (0.82)` vs `technical (0.18)`, `urgency = 2.00` (level 2: `0.997`).
- **Flash v1.3** (`0.28 s`): `human_review = 0.40`, `team = technical (0.95)` vs `review (0.05)`, `urgency = 1.99` (level 2: `0.995`).

Under the rules above, **both** models trigger high-priority human review—but notice that Flash returned `human_review = 0.40`. A naive `0.50` cutoff would have auto-routed Flash without human review, while Standard leaned toward `team = review` because the policy overlapped human review with possible lost data. Real payloads reveal policy ambiguities and cutoff sensitivity immediately.

</details>

### Follow all three messages through the rules

Using illustrative fixtures across all three tickets (urgency distributions list levels 0, 1, and 2 in order; team figures show the selected option's probability):

| Message | Illustrative signals | Outcome under the demo rules |
| --- | --- | --- |
| Invoice request: “Please send the invoice for last month's subscription. Everything is working.” | Review **0.05**; team **Billing, 0.93**; urgency **(0.95, 0.04, 0.01)**, score **0.06**. | Automatic Billing route: review is below 0.20, Billing exceeds 0.85, and level-2 probability is below 0.50. No high-priority flag; queue-ordering score 0.06. |
| Unclear request: “Something changed after yesterday. Can you fix it?” | Review **0.10**; team **Review, 0.90**; urgency **(0.60, 0.30, 0.10)**, score **0.50**. | Human review because **Review is the selected team**, even though review probability is below 0.20. No high-priority flag; score 0.50 is only a queue hint, not evidence of missing facts. |
| Missing contacts: “After importing a CSV, my saved contacts disappeared. My team cannot work.” | Review **0.90**; team **Technical, 0.90**; urgency **(0.05, 0.15, 0.80)**, score **1.75**. | High-priority human review: review probability exceeds 0.20 and level-2 probability exceeds 0.50. Technical remains the suggested owner. |

The unclear-request fixture makes the two judgments disagree on purpose, showing that the Review-team rule still requires a person. To see how the review cutoff trades off workload, raise only the invoice fixture's review probability from `0.05` to `0.25`: a `0.20` cutoff routes it to a person, whereas a `0.50` cutoff allows automatic Billing routing.

Probability, confidence, and urgency are distinct signals. A `noul` value near `0.5` means uncertainty about yes/no. A middle urgency score can mean moderate disruption or a split between extremes. Confidence summarizes the distribution using provider-specific formulas; see [Choose between Standard, Flash, and Jev](model-comparison.md#interpreting-the-answers).

## Evaluate the workflow

Three messages teach the design; they cannot validate it. Before relying on automatic routing:

- Assemble representative messages labelled under your actual policy, covering ambiguous ownership, routine requests, urgent cases, and missing context. Resolve label disagreements before evaluating predictions.
- Use development cases to refine state, questions, and cutoffs. Freeze each candidate workflow, then score it on held-out messages against your existing workflow and simpler rules.
- Measure missed review cases, wrong automatic routes, human-review fraction, urgent cases assigned low priority, tail latency, and total workflow cost. Report consequential error categories separately from overall averages.
- Evaluate grouped layouts on both Perplexity models and Jev’s independent questions on the same held-out set, tuning each workflow to the same quality and review-capacity targets rather than reusing identical cutoffs.
- Repeat cases near thresholds to check action stability, keeping repeats separate from independent examples.

Measure actual billed usage—including repeated state and retries—before choosing on cost. State your sample size and remaining uncertainty rather than claiming rare errors have been ruled out from a small test set.

## Which model would we try first here?

**Start by evaluating Standard with all three related questions in one request.** Review, team ownership, and urgency are facets of the same support decision, making grouped Standard a sensible baseline under Perplexity's guidance.

Test **Flash** next to check whether it meets your quality bar and review-capacity target at lower cost; use returned usage and the [cost illustration](guide.md#what-a-small-workflow-might-cost) alongside measured quality.

Include **Jev** if you want to compare an alternative provider that evaluates these text questions independently against shared state in one request, or already use TypeSafe. Keep policy explicit in state so each question stands on its own, and compare quality, latency, review workload, and total cost.

For optional source-text highlighting, see [the locate example](guide.md#extract-matching-text-with-locate). It uses a separate string state because `locate` does not accept this walkthrough’s object state.

## Build a small version

Start with a small UI or CLI that accepts a message, displays suggested ownership and urgency, and explains the application's review decision. Test action rules and error paths offline with saved fixtures first, then evaluate live model quality within an agreed dataset and spending limit.

[Use the filled-in build prompt](guide.md#a-filled-in-example) or [plan an evaluation](guide.md#evaluate-an-existing-workflow). The Perplexity skill handles the Perplexity implementation; TypeSafe's own docs cover Jev integration.

[Back to the guide](guide.md) · [Choose between Standard, Flash, and Jev](model-comparison.md)
