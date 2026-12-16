# From a customer message to an actionable support decision

A support application needs to decide who should handle a message, whether a person must review it, and how urgently to place it in the queue. This walkthrough shows how to design those three judgments across Perplexity Standard, Flash, TypeSafe/Jev, and Gemini Decision 1, then use code to turn returned probabilities into safe actions.

Covers Perplexity's hosted **v1.3** API and TypeSafe's **Jev** API (checked **6 December 2026**) plus Google's **Gemini Decision 1** (`v1beta`, checked **10 December 2026**). **Scope note:** Every number below is a **real live output** (`n = 1` per message/model, not a benchmark; recorded in [`examples/pplx-decision-smoke/smoke-results.json`](https://github.com/goolamabbas/curated-skills/blob/main/examples/pplx-decision-smoke/smoke-results.json), [`pplx-vs-jev-checks.json`](https://github.com/goolamabbas/curated-skills/blob/main/examples/pplx-decision-smoke/pplx-vs-jev-checks.json), and [`examples/gemini-decision-smoke/smoke-results.json`](https://github.com/goolamabbas/curated-skills/blob/main/examples/gemini-decision-smoke/smoke-results.json)). Starting cutoffs are demonstration rules that still require validation on your own labelled dataset.

## Start with the application policy

Our contact manager routes support tickets under a clear, non-overlapping policy:

- **Team ownership:** Technical Support handles product failures, imports, and missing records (even when human review is also required); Billing handles charges, refunds, subscriptions, and invoices; `unclear` applies only when ownership cannot be determined from the message.
- **Human review:** Required for possible lost data, unclear ownership, or insufficient information to triage. A clear routine request with enough information does not require review.
- **Urgency rubric:** Ordered 0–2 independently of which team owns the case.

Keeping team ownership separate from human review is essential: if your team options include a catch-all `"review"` label overlapping the escalation policy, the model can route urgent technical tickets away from Technical Support.

The application may suggest a team or flag a ticket. It never automatically replies to a customer, issues a refund, or confirms that data was actually lost.

## Supply the evidence as state

Include the customer's words, product context, and triage policy in `state`, distinguishing reported claims from verified facts. In production, retrieval might add account details or incident status; Perplexity's optional web grounding can fetch public evidence (like a status page), while private account records need an authorised data source ([where evidence comes from](guide.md#where-does-the-evidence-come-from)).

| Customer message | Expected policy outcome |
| --- | --- |
| “Please send the invoice for last month's subscription. Everything is working.” | Automatic Billing route; routine priority. |
| “Something changed after yesterday. Can you fix it?” | Human review for insufficient information; unclear ownership. |
| “After importing a CSV, my saved contacts disappeared. My team cannot work.” | High-priority human review with Technical Support as suggested owner. |

## Ask three focused questions

| Question | Type | How application code uses it |
| --- | --- | --- |
| Does this message require human review under the supplied triage policy? | `noul` | Gate whether a person must inspect the ticket before any automatic route. |
| Which team should own this ticket under the supplied policy? | `choice` | Suggest `technical`, `billing`, or `unclear`. |
| What urgency does the reported disruption justify? | `score` | Prioritize the queue on a 0–2 rubric, not customer tone alone. |

Rubric levels: **0: Routine request, no reported disruption; 1: Work is impaired, with no reported lost data or complete blockage; 2: Possible lost data or work is blocked.**

<details>
<summary>Inspect the exact 3-question request body (executed live on Standard and Flash v1.3)</summary>

```json
{
  "model": "pplx-decider-v1.3",
  "state": {
    "product": "A contact manager",
    "customer_message": "After importing a CSV, my saved contacts disappeared. My team cannot work.",
    "triage_policy": {
      "human_review": "Required for possible lost data, unclear ownership, or insufficient information to triage. A clear routine request with enough information does not require review.",
      "technical": "Product failures, imports, and missing records (even if human review is also required)",
      "billing": "Charges, refunds, subscriptions, and invoices",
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
      "instructions": "Which team should own this ticket under the supplied policy? Choose technical or billing whenever the topic matches, even if human review is also required; choose unclear only when ownership cannot be determined from the message.",
      "criteria": {
        "technical": "Product failures, imports, or missing records",
        "billing": "Charges, refunds, subscriptions, or invoices",
        "unclear": "Ownership cannot be determined or falls outside Technical Support and Billing"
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

| Candidate | Layout for this workflow | Notes |
| --- | --- | --- |
| **Standard v1.3** (`pplx-decider-v1.3`) | One request with state and all three related questions. | Recommended default; state is billed once per request (`342`–`347` input tokens here). |
| **Flash v1.3** (`pplx-decider-flash-v1.3`) | Same request body with `model` set to `pplx-decider-flash-v1.3`. | Half the input token rate; compare quality and review volume against Standard. |
| **TypeSafe/Jev** | One TypeSafe request with text state and three focused questions. | Questions are evaluated independently against shared state ([TypeSafe quickstart](https://docs.typesafe.ai/introduction/quickstart)). |
| **Gemini Decision 1** (`gemini-decision-1`) | One `v1beta` request with JSON-serialized string `input` and three isolated questions. | Up to 1,000 strictly isolated questions in one pass; `noul` clamped to `0.01`–`0.99` ([Gemini guide](../gemini-decision/guide.md)). |

On Perplexity v1.3, questions share state and Perplexity notes they *"can still affect one another a little through the shared `state`."* Under every provider, application code—not question layout—must enforce that a suggested team cannot bypass required human review. See [Choose between Perplexity, TypeSafe/Jev, Gemini, and Exa](model-comparison.md#how-the-requests-differ).

## Turn answers into application behavior

Sending the missing-contacts payload above to **Standard v1.3** (`347` input tokens, `342 ms`; [artifact](https://github.com/goolamabbas/curated-skills/blob/main/examples/pplx-decision-smoke/smoke-results.json)) returned:

| Signal | Live Standard v1.3 output | Meaning |
| --- | --- | --- |
| Human-review probability | `0.994` | Strong signal that a person must review the ticket under the policy. |
| Team choice probabilities | Technical `0.999`; Billing `0.000`; Unclear `0.001` (`confidence: 0.998`) | Clear Technical Support ownership. |
| Urgency probabilities | Level 0: `0.000`; Level 1: `0.001`; Level 2: `0.998` | Mass concentrated on possible lost data or blocked work. |
| Expected urgency score | `1.998` | Weighted average across levels 0–2 (`0 × p0 + 1 × p1 + 2 × p2`), not a confidence value. |

Apply explicit rules in code:

1. If any required answer is missing or malformed, route to human review—never treat a failure as `0`.
2. If `human_review >= 0.20` or selected team is `unclear`, require a person. (A low cutoff prioritizes catching escalations over minimizing manual review.)
3. Otherwise, auto-route to the selected team only when its top probability is `>= 0.85`; send lower-confidence tickets to human review.
4. If level-2 urgency probability is `>= 0.50`, flag high priority within its queue; otherwise use the expected urgency score to order the queue.
5. Store raw probabilities alongside verdicts so thresholds can be retuned later without re-querying.

Under these rules, the missing-contacts ticket goes to **high-priority human review** with **Technical Support as the suggested owner**. The `0.999` team probability never bypasses required human review.

### Live results across all three messages (Standard v1.3, Flash v1.3, Jev 1.14, and Gemini Decision 1)

Perplexity rows (`342`–`347` input tokens; [`smoke-results.json`](https://github.com/goolamabbas/curated-skills/blob/main/examples/pplx-decision-smoke/smoke-results.json)) and Jev rows (`jev-latest` -> `jev-1.14.0`, `604`–`609` input tokens; [`pplx-vs-jev-checks.json`](https://github.com/goolamabbas/curated-skills/blob/main/examples/pplx-decision-smoke/pplx-vs-jev-checks.json)) come from live calls on **6 December 2026**; Gemini Decision 1 rows (`400`–`405` input tokens; [`examples/gemini-decision-smoke/smoke-results.json`](https://github.com/goolamabbas/curated-skills/blob/main/examples/gemini-decision-smoke/smoke-results.json)) come from live calls on **10 December 2026** (over VPN). Single-run latencies below come from each artifact's own session (not a concurrency-controlled latency benchmark); in the simultaneous side-by-side run in `pplx-vs-jev-checks.json`, Standard v1.3 took `494 / 446 / 355 ms` alongside Jev's `406 / 275 / 289 ms`. Urgency distributions list `(level 0, level 1, level 2)`.

| Message | Model | Live signals | Resulting action |
| --- | --- | --- | --- |
| **Invoice:** “Please send the invoice for last month's subscription. Everything is working.” | Standard v1.3 (`357 ms`) | Review **`0.001`**; team **billing (`0.999`)**; urgency `(0.998, 0.002, 0.000)`, score **`0.002`**. | **Auto-route to Billing** (review `< 0.20`, billing `>= 0.85`, level-2 `< 0.50`). |
| | Flash v1.3 (`294 ms`) | Review **`0.003`**; team **billing (`0.998`)**; urgency `(0.995, 0.004, 0.001)`, score **`0.007`**. | **Auto-route to Billing.** |
| | Jev 1.14 (`406 ms`) | Review **`0.08`**; team **billing (`1.00`)**; urgency `(1.00, 0.00, 0.00)`, score **`0.00`**. | **Auto-route to Billing.** |
| | Gemini Decision 1 (`702 ms`) | Review **`0.039`**; team **billing (`0.998`)**; urgency `(0.981, 0.016, 0.003)`, score **`0.022`**. | **Auto-route to Billing.** |
| **Unclear:** “Something changed after yesterday. Can you fix it?” | Standard v1.3 (`340 ms`) | Review **`0.968`**; team **technical (`0.498`)** vs unclear (`0.497`), `confidence: 0.247`; urgency `(0.037, 0.583, 0.380)`, score **`1.34`**. | **Human review** (review `>= 0.20`; top team probability also well below `0.85`). No high-priority flag. |
| | Flash v1.3 (`288 ms`) | Review **`0.969`**; team **unclear (`0.590`)** vs technical (`0.405`), `confidence: 0.385`; urgency `(0.056, 0.718, 0.226)`, score **`1.17`**. | **Human review** (both review `>= 0.20` and team `unclear`). No high-priority flag. |
| | Jev 1.14 (`275 ms`) | Review **`0.91`**; team **unclear (`0.55`)** vs technical (`0.45`), `confidence: 0.33`; urgency `(0.06, 0.38, 0.56)`, score **`1.49`** (`confidence: 0.25`). | **High-priority human review** (review `>= 0.20`, team `unclear`, and level-2 `0.56 >= 0.50`). |
| | Gemini Decision 1 (`422 ms`) | Review **`0.948`**; team **unclear (`0.687`)**, `confidence: 0.687`; urgency `(0.041, 0.212, 0.748)`, score **`1.71`** (`confidence: 0.748`). | **High-priority human review** (review `>= 0.20`, team `unclear`, and level-2 `0.748 >= 0.50`). |
| **Missing contacts:** “After importing a CSV, my saved contacts disappeared. My team cannot work.” | Standard v1.3 (`342 ms`) | Review **`0.994`**; team **technical (`0.999`)**; urgency `(0.000, 0.001, 0.998)`, score **`2.00`**. | **High-priority human review**, suggested owner **Technical Support**. |
| | Flash v1.3 (`302 ms`) | Review **`0.713`**; team **technical (`0.998`)**; urgency `(0.001, 0.004, 0.995)`, score **`1.99`**. | **High-priority human review**, suggested owner **Technical Support**. |
| | Jev 1.14 (`289 ms`) | Review **`0.92`**; team **technical (`1.00`)**; urgency `(0.00, 0.00, 1.00)`, score **`2.00`**. | **High-priority human review**, suggested owner **Technical Support**. |
| | Gemini Decision 1 (`462 ms`) | Review **`0.974`**; team **technical (`0.998`)**; urgency `(0.000, 0.006, 0.994)`, score **`1.99`**. | **High-priority human review**, suggested owner **Technical Support**. |

Notice three practical lessons directly in the live numbers:

- On the **unclear** ticket, Standard split almost evenly between `technical (0.498)` and `unclear (0.497)` (`confidence = 0.247`), while Flash, Jev, and Gemini picked `unclear`. Gating automatic routes on both `human_review` and minimum team probability (`>= 0.85`) prevents a coin-flip choice from routing automatically.
- On the **unclear** ticket's urgency distribution, Jev (`0.56`) and Gemini (`0.748`) put enough mass on level 2 to trigger the `>= 0.50` high-priority flag. Notice how the same signal reports very different `confidence` values across providers: Jev reported `confidence = 0.25` under TypeSafe's midpoint baseline (whereas Perplexity's mode-distance formula would score `(0.06, 0.38, 0.56)` as `0.50`), and Gemini reported raw top probability (`0.748`).
- Across the **missing contacts** and **invoice** tickets, all four models reached the same actions while placing probability mass differently (for example, Flash assigned `human_review = 0.713` vs. Standard's `0.994`, Jev's `0.92`, and Gemini's `0.974`, and equivalent JSON content billed `342`–`347` input tokens on Perplexity, `400`–`405` on Gemini, and `604`–`609` on Jev). Always tune thresholds and compare actual returned `usage.input_tokens` per model.

Probability, confidence, and urgency are distinct signals. A `noul` value near `0.5` means uncertainty about yes/no; a middle urgency score can mean moderate disruption or a split between extremes. See [Choose between Perplexity, TypeSafe/Jev, Gemini, and Exa](model-comparison.md#interpreting-the-answers) for provider confidence formulas.

## Evaluate the workflow

Three tickets demonstrate the mechanics; they cannot validate production thresholds. Before turning on automatic routing:

- Assemble representative messages labelled under your actual policy, covering ambiguous ownership, routine requests, urgent cases, and missing context. Resolve label disagreements before evaluating predictions.
- Tune state, questions, and cutoffs on a development set, freeze each candidate workflow, and score it on held-out messages against your existing baseline.
- Measure missed escalations, wrong automatic routes, human-review fraction, urgent cases assigned low priority, tail latency, and total workflow cost. Report consequential error categories separately from overall averages.
- Account for second-decimal run-to-run variation near cutoffs ([Perplexity guidance](https://docs.perplexity.ai/docs/decisions/decisions)) by leaving margin or adding a review band around boundaries.
- Measure actual billed usage—including retries and any downstream calls—before deciding on cost. State sample size and remaining uncertainty rather than claiming rare errors are ruled out from a small sample.

## Which model should you try first?

**Start with Standard (`pplx-decider-v1.3`)** with all three related questions in one request. Test **Flash (`pplx-decider-flash-v1.3`)** next on the same held-out set to verify whether it hits your quality target at lower cost ([cost illustration](guide.md#what-a-small-workflow-might-cost)). Compare **TypeSafe/Jev** for independent parallel evaluation or `Box` image detection, [**Gemini Decision 2**](../gemini-decision/guide.md) for new integrations when tickets include audio, video, or PDF attachments, or [**Exa Decisions**](../exa-decision/guide.md) when decisions require live filtered web search.

For optional source-text highlighting, see [the locate example](guide.md#extract-matching-text-with-locate) (uses a separate string `state` because `locate` does not accept this walkthrough’s object `state`).

## Build a small version

Start with a small UI or CLI that accepts a message, displays suggested ownership and urgency, and explains the application's review decision. Test action rules and error paths offline with saved fixtures first, then run live smoke checks and evaluate on a labelled set within an agreed budget.

[Use the filled-in build prompt](guide.md#a-filled-in-example) or [plan an evaluation](guide.md#evaluate-an-existing-workflow).

[Back to the guide](guide.md) · [Choose between Perplexity, TypeSafe/Jev, Gemini, and Exa](model-comparison.md)
