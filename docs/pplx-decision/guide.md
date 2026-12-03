# Perplexity Decisions

Turn messages, documents, or images into structured probabilities and extracted text spans your code can act on, instead of parsing chat replies. Compare Perplexity Standard, Flash, and TypeSafe/Jev, then use this skill with your AI coding assistant to build and evaluate an integration.

Covers Perplexity's hosted `/v1/decisions` API (**Decider v1.3** and **Flash v1.3**), checked **3 December 2026**. Upgrading from an earlier version? Revalidate your thresholds and request grouping.

The example request payloads below were smoke-tested live against v1.3 on 3 December 2026 to verify the API contract. All walkthrough probabilities, thresholds, and cost tables are illustrative teaching figures, not a live benchmark.

An independent guide and skill adapted by Yusuf Goolamabbas. See [origin and license](#origin-and-license) for attribution.

## What is a decision model?

A decision model interprets supplied information and returns structured answers that software can act on directly: a yes/no probability (`noul`), a choice from supplied options (`choice`), a rubric score (`score`), or matching text spans (`locate`). Your application sends data to `POST https://api.perplexity.ai/v1/decisions` and applies its own rules to the returned probabilities.

For example, a support application might ask whether a message needs human review, which team should own the ticket, and how urgent the reported disruption is. The model judges the message; your code decides whether to route it automatically or escalate it to a person.

**Supplied information + questions → model judgments → application rules → action or review.**

### From a message to an application action

Suppose your product is a contact manager whose policy requires human review for possible lost data, unclear ownership, or insufficient information:

- **Input:** “After importing a CSV, my saved contacts disappeared. My team cannot work.”
- **Question:** Does this message require human review under the supplied policy?
- **Answer:** A `noul` (yes/no) probability of `0.90`.
- **Application rule:** Require human review at `0.20` or higher. This **threshold** (an unvalidated starting cutoff) is set low to catch possible review cases, trading extra human review against missed escalations.

Code sends the ticket to a person; the model has not established that data was actually lost. The [worked example](worked-example.md#turn-answers-into-application-behavior) expands this ticket into three questions (review, team ownership, and urgency).

<details>
<summary>See the request and answer as JSON</summary>

Request body using the [documented API shape](https://docs.perplexity.ai/docs/decisions/decisions#basic-usage):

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
    }
  }
}
```

Illustrative answer excerpt (the full response also includes `model` and `usage`; in a 3 December 2026 live smoke check on `pplx-decider-v1.3`, this payload returned HTTP 200 with `noul: 0.99` and `194` input tokens):

```json
{
  "answers": {
    "human_review": {"type": "noul", "noul": 0.90}
  }
}
```

Your application compares `noul` against its review threshold. `noul` answers have no separate `confidence` field.

</details>

## Install this skill

- **Any coding agent or app with local file access** (Claude Code, Codex, OpenCode, Command Code, ChatGPT Desktop, Cursor, Droid, etc.): Paste this prompt (omit `for all my projects` if you only want it inside one repository):

```text
Install the pplx-decision skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

- **Claude Web, Desktop, or Cowork ZIP upload:** Download [`pplx-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/pplx-decision.zip) and upload it in **Customize → Skills → + Create skill → Upload a skill** (with **Settings → Capabilities → Create and edit files** enabled) if you want to explore designs or draft standalone code without local repository access. To inspect or edit an existing codebase, use a coding agent with local file access above.

<details>
<summary>Manual folder copy & CLI options</summary>

- **Command Code CLI:** `cmd skills add goolamabbas/curated-skills --skill pplx-decision --global` (omit `--global` for one project).
- **Manual folder install:** Unzip [`pplx-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/pplx-decision.zip) and copy the entire `pplx-decision/` folder (`SKILL.md`, `README.md`, `LICENSE`, `references/`, and `agents/`) into your app's skills folder: `~/.claude/skills/` (Claude Code), `~/.agents/skills/` (Codex / ChatGPT Desktop), `~/.config/opencode/skills/` (OpenCode), or `~/.commandcode/skills/` (Command Code). Back up any previous version and replace the whole folder so old files do not remain.
- **Verify it loaded:** In a fresh chat, ask: *"Find the installed pplx-decision skill, read its instructions, and tell me which file you loaded. Do not change any files."*

</details>

See the [full installation guide](../../README.md#installation) for checksums and troubleshooting.

The full guide, [Choose between Standard, Flash, and Jev](model-comparison.md), and [worked example](worked-example.md) live on the website outside the skill folder. Installing the skill does not grant API credentials or make live calls: project exploration and offline tests run locally without calling the model, and live API testing requires your own Perplexity API key and agreed spending limits.

### What this skill helps with

- Investigate where contextual judgments could improve an existing product.
- Implement a Perplexity Decisions integration within your current stack.
- Design an evaluation of decision quality, thresholds, cost, and latency.
- Port a TypeSafe/Jev workflow while accounting for differences in request grouping and answer interpretation.

This skill helps build software; it does not provide general Perplexity search. It will recommend a simpler approach when a decision model adds little value.

## Choose a starting point

Paste your chosen prompt into your coding agent's chat with the project open or its files accessible. Replace the bracketed placeholders with your details. Describe the outcome and constraints in plain language; if you are unsure about stack or request layout, ask the agent to recommend them.

| Your starting point | Choose this prompt |
| --- | --- |
| I just want to try a small demo | [Try the filled-in example](#a-filled-in-example) |
| I have a project and want recommendations before changing it | [Explore before editing](#explore-a-project-before-editing) |
| I know what behavior to add to an existing project | [Build a focused integration](#build-a-focused-integration) |
| I want a new application and have some state and questions in mind | [Build from state and questions](#build-a-new-project-from-state-and-questions) |

A specific build request does not require a broad project audit. For later work, jump to [evaluation](#evaluate-an-existing-workflow) or [TypeSafe/Jev migration](#port-a-typesafejev-workflow).

### A filled-in example

This ready-to-paste prompt turns the support-ticket walkthrough into a small practice project. Adapt it or use it as a guide for the [new-project template](#build-a-new-project-from-state-and-questions).

```text
Use the pplx-decision skill to build a small support-ticket triage demo in a new
folder called support-triage-demo. Recommend a simple stack.

State: the customer message is "After importing a CSV, my saved contacts disappeared.
My team cannot work." The product is a contact manager. Technical Support owns
product failures and missing records; Billing owns charges, refunds, and invoices. Review
handles unclear ownership. Possible lost data or insufficient information requires
human review. Treat the message as a report, not a verified incident.

Questions:
1. Does this message require human review under that policy?
2. Which team should own it: Technical Support, Billing, or Review?
3. What urgency is justified: routine request with no reported disruption; impaired
   work with no reported lost data or complete blockage; or possible lost data / blocked work?

Show the suggested team and urgency. For the initial simulated demo, require human
review at a review probability of 0.20 or higher, or when the selected team is Review.
Otherwise allow automatic routing only at a top team probability of at least 0.85.
Flag high priority at a level-2 urgency probability of at least 0.50; otherwise use
the expected urgency score to order the queue. Label all cutoffs unvalidated.
A suggested team must not bypass required human review.
Show uncertain or unavailable results clearly. Do not send messages automatically.

Design the initial requests for pplx-decider-v1.3 with all three related questions
in one request. Clarify ambiguous wording while preserving this example's policy
and initial layout; explain any proposed changes before adopting them. Build the
demo with saved example inputs and simulated answers. Send missing or malformed
required answers to Review. Keep action rules in code. Explain what needs live evaluation.
Do not call the model API or deploy yet.
```

### Explore a project before editing

**Outcome:** Recommendations and a proposed experiment, with no file changes. Provide the project, the behavior you want to improve, and any constraints that matter.

```text
Use the pplx-decision skill to assess this project.

Project: [repository/path]
Goal: [user problem or behavior to improve]
Constraints: [stack, workload, latency, cost, privacy, or other requirements]

Inspect the relevant code and assess where Perplexity Decisions could improve
existing behavior or enable useful capabilities. Audit enough of the architecture
to support recommendations within my goal.

For the strongest opportunity, identify the available state and its sources,
proposed questions, integration points, and application behavior after the answers.
Compare simpler alternatives and propose the smallest useful experiment.

Keep this pass read-only. Give recommendations and a proposed implementation scope;
do not modify files or make live API calls.
```

### Build a focused integration

**Outcome:** Changes to an existing application, checked with offline tests. Describe the specific behavior, available data, and requirements to preserve. Live model quality still needs evaluation.

```text
Use the pplx-decision skill to implement this integration.

Project: [repository/path]
Behavior to add or change: [specific outcome, such as support-ticket triage]
Available state and sources: [fields, representative data, or relevant files]
Behavior after the answers: [routes, rankings, flags, actions, or UI changes]
Constraints: [requirements to preserve]

Implement this behavior in the existing stack. Investigate architecture only where
needed to resolve implementation decisions; skip a broad opportunity audit.
Verify the affected behavior with offline tests and report remaining live-evaluation
needs. Do not deploy or make live API calls yet.
```

### Build a new project from state and questions

**Outcome:** A small working application and offline tests. Supply representative information and the questions you want answered; the agent can refine both and recommend a stack.

```text
Use the pplx-decision skill to build a new project.

Product goal: [what users should be able to do]
Preferred stack and location: [details, or recommend a simple stack]
Constraints: [workload, latency, cost, privacy, or other requirements]

Representative state and its sources:
[paste example JSON or describe the available fields and where they come from]

Questions I have in mind:
1. [question]
2. [question]
3. [question]

Intended behavior after receiving answers:
[routes, rankings, flags, actions, or UI changes]

Treat the state and questions as a starting design. Refine ambiguities, identify
missing evidence, choose decision types and grouping, and explain material changes.
Implement the smallest complete application demonstrating the intended behavior.
Skip a broad opportunity audit unless an unresolved architectural issue requires it.

Make reasonable implementation choices; ask only when missing information materially
changes the product. Test offline with representative saved example inputs. Report
what was built, what was tested, and what still needs live evaluation. Do not deploy.
Run live calls only within an established authorization and budget.
```

## When to use it

### Is a decision model the right tool?

| The hard part | A useful starting approach |
| --- | --- |
| Applying an exact rule, such as whether an invoice is overdue | Ordinary code. |
| Interpreting meaning, such as whether a ticket reports lost data | A decision model whose probabilities your code can use. |
| Writing a reply or explanation for a person | A generative LLM. |
| Finding missing facts, such as the customer’s recent orders | Search or retrieval to supply the evidence. |

These components work well together: retrieval gathers context, a decision model judges it, code applies policy, and a generative LLM drafts a reply when needed. General LLMs can also return structured JSON, so evaluate whether a specialized probability interface improves your latency, cost, or reliability.

Prefer ordinary code when exact rules already work. A decision model evaluates only the information available to it (plus optional web retrieval if enabled); your application still decides whether the evidence and judgment justify action or require review.

### Where does the evidence come from?

**State** is the information supplied to the model. There are three ways to make evidence available:

| Evidence path | What happens | When to consider it |
| --- | --- | --- |
| Supplied state | Your application sends the information to evaluate; the API performs no built-in web retrieval. | The necessary evidence is already available, such as a support message and account records. |
| Built-in web grounding | The API retrieves public web evidence before the decision model answers. | The judgment depends on public facts that may have changed or are missing from your input. |
| Application-managed retrieval | Your application retrieves and selects evidence, then supplies it as state. | You need explicit source controls, private-data access, or a saved evidence snapshot. |

With Perplexity, add `mode: "web_grounding"` to enable built-in retrieval. The API prepares searches from your questions and state, adds the results to the model's input, and returns the retrieved evidence alongside its judgments. A state consisting of a page URL can also be fetched before searching. Without this mode, the API does not fetch or search the web (though the model still has knowledge from training). [Perplexity grounding documentation](https://docs.perplexity.ai/docs/decisions/decisions#web-grounding)

**Supplied information + questions + optional retrieval → model judgments → application rules → action or review.**

Grounding changes the evidence, cost, and response time of a workflow. A high probability does not prove that retrieval succeeded or that the sources justify acting; your code still needs a path for missing, stale, irrelevant, or conflicting evidence.

<details>
<summary>How Perplexity's optional grounding compares with Parallel's Decisions API</summary>

Both Perplexity's optional grounding and Parallel's Decisions API share retrieved evidence across the questions in a request, returning request-level sources without per-answer source mapping. Perplexity lets you choose supplied-state-only or `mode: "web_grounding"` (forming queries from questions and merging results), whereas Parallel's only documented mode (`fast`) always runs web retrieval. See the [grounding reference](../../skills/pplx-decision/references/web-grounding.md) and [Parallel documentation](https://docs.parallel.ai/api-reference/decisions/decisions).

</details>

## State, questions, and answers

**State** can be a message, document, structured object, or image. Supported inputs vary: [Perplexity accepts text and images](https://docs.perplexity.ai/docs/decisions/decisions#ask-about-images); [Jev accepts text and images](https://docs.typesafe.ai/models). **Questions** describe what to judge, including options or scoring criteria. Both providers support these three judgment types (and Perplexity adds text extraction with `locate`, covered below):

| Type | Question kind | Illustrative question | Result |
| --- | --- | --- | --- |
| `noul` | Yes/no | Does this message require human review under the supplied policy? | A probability of yes, from 0 to 1. |
| `choice` | Single choice | Which team should own this ticket? | The selected option and probabilities across all supplied options. |
| `score` | Rubric rating | What urgency does the reported disruption justify? | An expected level (probability-weighted average) and probabilities across defined levels. |

**`choice` and `score` answers also include `confidence`, a number from 0 to 1 derived from the probability distribution. It summarizes model certainty, not the probability that the answer is correct.** Perplexity and TypeSafe normalize `score` confidence differently; see [Choose between Standard, Flash, and Jev](model-comparison.md#interpreting-the-answers).

A **request** is one API call containing state and one or more questions. Treat every probability as a model judgment rather than proof, and validate questions and action thresholds on representative labelled cases.

### Try an optional web-grounded question

Suppose your application checks whether a software project has published a newer stable release:

```json
{
  "model": "pplx-decider-v1.3",
  "mode": "web_grounding",
  "state": "Python programming language; official site python.org; pinned version 3.13.0.",
  "questions": {
    "newer_stable_release": {
      "type": "noul",
      "instructions": "Has Python released a stable version newer than 3.13.0, including patch releases but excluding prereleases?"
    }
  }
}
```

Put the entity and key facts early in `state` because they help form the search query. Inspect the returned `search_results` for relevant release evidence rather than triggering an action from probability alone. Naming an official site helps identify the subject, though it does not restrict retrieval to that domain. (In our 3 December 2026 live smoke check, this payload returned HTTP 200 with `noul: 0.999`, 5 `search_results`, `1` billed search in `usage.tool_calls_details`, and `3,270` input tokens.)

Even when searches return no evidence, the API can still answer from supplied state. See the [grounding reference](../../skills/pplx-decision/references/web-grounding.md) for evidence checks, freshness, and billing.

<details>
<summary>If you supply a page URL as state</summary>

When a page URL is the entire `state`, inspect `fetched_results` alongside `search_results`. Note that `max_staleness` is accepted for backward compatibility but currently ignored by Perplexity: it does not check crawl age or trigger a fresh crawl. For strict freshness guarantees, fetch the page in application code and send the text as `state`.

</details>

### Extract matching text with locate

Use `locate` when you need exact words from supplied text, such as a product name or the phrase describing a problem. It returns character-offset spans with scores; it does not generate an explanation or verify that the extracted claim is true.

This request combines extraction with a yes/no judgment:

```json
{
  "model": "pplx-decider-v1.3",
  "state": "My saved contacts disappeared after import.",
  "questions": {
    "reported_symptom": {
      "type": "locate",
      "instructions": "Extract the exact phrase describing what went wrong."
    },
    "possible_data_loss": {
      "type": "noul",
      "instructions": "Does the message report possible loss of saved data?"
    }
  }
}
```

Example span format (in our 3 December 2026 live smoke check on `pplx-decider-v1.3`, `reported_symptom` returned `"saved contacts disappeared after import"` at `start: 3, end: 42, score: 0.65`, alongside `possible_data_loss: 0.995`):

```json
{
  "type": "locate",
  "spans": [{"start": 3, "end": 29, "text": "saved contacts disappeared", "score": 0.90}]
}
```

Your application can highlight the span directly for a reviewer. `end` is exclusive and offsets count Unicode characters. A span's `score` is separate from a rubric `score` and is not a calibrated correctness probability; an empty list means no match was identified, not proven absence.

`locate` accepts plain string `state` only (no JSON objects or images), so keep object-state requests separate. With `mode: "web_grounding"`, spans matched inside search snippets include a `search_result` index into `search_results`. See [locate handling and evaluation](../../skills/pplx-decision/references/locate.md) for request caps, bare-URL restrictions, Unicode offsets, and long-input notes, and [Perplexity locate documentation](https://docs.perplexity.ai/docs/decisions/decisions#locate).

## Choose a model to evaluate

**Standard (`pplx-decider-v1.3`) and Flash (`pplx-decider-flash-v1.3`) are Perplexity models. Jev is TypeSafe's separate offering.** If you are building with Perplexity and unsure where to begin, start by evaluating **Standard**—Perplexity's recommended default, especially for nuanced criteria or costly mistakes.

| Your starting situation | A useful first step |
| --- | --- |
| Building with Perplexity, with nuanced judgments or several related questions about the same content | Start with **Standard**. Test related questions together over shared state, with complete instructions for each question. |
| Making clear, repetitive judgments at high volume | Test **Flash** against your quality bar. Group questions over the same state when they fit; adopt it only if quality and total workflow cost justify it. |
| Comparing providers for independent judgments over text, especially several questions about the same information | Include **Jev**. It evaluates questions independently against shared state in one request, and is a natural candidate if you already use TypeSafe. |

More than one model can fit the same workload: Standard handles single-question calls well, and Flash is not automatically cheaper once you count review volume and errors.

Standard and Flash v1.3 process questions together within each processing group. Each question attends to the shared state and its own instructions, while the shared state attends to all questions—so adding a human-review question can indirectly influence the model's internal representation of the ticket read by the team question, even though the original text is unchanged and no answer is passed between questions. See [the side-by-side comparison with Jev](model-comparison.md#how-the-requests-differ). [Keep grouping fixed while tuning thresholds](https://docs.perplexity.ai/docs/decisions/decisions#grouping-questions), and re-evaluate whenever the question set changes (with web grounding, changing questions can also change the shared retrieved evidence).

**Why consider Jev alongside Perplexity?** Jev documents independent question evaluation against shared state, meaning the team question is judged without the review question adding extra context. Compare application quality, actual billed usage, latency, and integration fit. Both providers accept text and images, with different formats and question types.

Standard and Flash guidance follows the [Perplexity Decisions guide](https://docs.perplexity.ai/docs/decisions/decisions#models); including Jev reflects the question-isolation design in the [TypeSafe introduction](https://docs.typesafe.ai/introduction) and [model documentation](https://docs.typesafe.ai/models). Read [Choose between Standard, Flash, and Jev](model-comparison.md) for limits and answer interpretation.

### Perplexity Decisions and TypeSafe/Jev

**Perplexity Decisions** is Perplexity's API for its **`pplx-decider` models**. They return structured probabilities and extracted text spans; they do not write replies, generate code, or explain reasoning. See the [Perplexity Decisions guide](https://docs.perplexity.ai/docs/decisions/decisions) and [quickstart](https://docs.perplexity.ai/docs/decisions/quickstart).

**TypeSafe** provides **Jev**, another decision model built around state and typed questions ([TypeSafe introduction](https://docs.typesafe.ai/introduction)). These are separate services; this skill helps you build with Perplexity or [migrate an existing TypeSafe/Jev workflow](#port-a-typesafejev-workflow).

For a practical comparison, read [Choose between Standard, Flash, and Jev](model-comparison.md).

### Where this skill fits

Your **coding agent** (Claude Code, Codex, OpenCode, Cursor, Droid, etc.) reads your repository and writes or tests code. The **`pplx-decision` skill** gives that agent Perplexity-specific design, implementation, evaluation, and migration guidance. At runtime, your application calls the **decision model API** directly.

If a workflow needs public web facts, pick built-in grounding or application-managed retrieval. Private records require an authorised data source. Pair a generative LLM when you need written replies, and keep action and review rules in application code.

### What a small workflow might cost

Compare the **same work**, including how often each model bills supplied state. A token measures model input, and billed tokens include formatting overhead beyond raw message length.

Suppose each ticket supplies **10,000 tokens of state and asks three questions** (for instance, a support policy plus retrieved account context; the short message in our worked example is far smaller). Both v1.3 models answer all three in one processing group, within the 256K input limit. Using [Perplexity's published rates](https://docs.perplexity.ai/docs/getting-started/pricing#decisions-api-pricing):

| For this workload | Standard v1.3 | Flash v1.3 |
| --- | --- | --- |
| Times the state is billed per ticket | Once | Once |
| Billed state tokens per ticket | 10,000 | 10,000 |
| Input price per million tokens | $0.02 | $0.01 |
| State cost per ticket | $0.0002 | $0.0001 |
| State cost for one million such tickets | $200 | $100 |

**This is ungrounded, state-only arithmetic, not a full invoice.** Add question tokens, request overhead, and billed retries. Either model repeats state if a very large request splits into multiple groups. Output tokens are free and there is no per-request fee, while optional web grounding adds retrieval charges and evidence tokens.

At [Perplexity's web-grounding rates](https://docs.perplexity.ai/docs/getting-started/pricing#web-grounding), each completed search costs $0.001 (including empty results) and each successful URL fetch costs $0.0005. One successful fetch plus three distinct completed searches therefore adds $0.0035 before model input tokens. Questions generating the same query can share a search. Read `usage.tool_calls_details` (not returned list length) for billable operation counts; completed retrieval can remain billable if the model request subsequently fails.

**Where does Jev fit in this illustration?** At its [documented $0.042 per million input tokens](https://docs.typesafe.ai/models), 10,000 billable state tokens would cost **$0.00042 if counted once**—higher than either Perplexity state-only figure above. TypeSafe documents ingesting state once, while its [API reference](https://docs.typesafe.ai/api/system-one#response-usage-input-tokens) defines returned billable usage without specifying repeated-state billing in the checked passages, and tokenizers differ—so compare actual returned usage. Jev's value in a comparison is its independent question evaluation rather than token price.

Flash has the lower state cost in this one-group example, but total workflow cost depends on quality and human-review volume too. Measure returned `usage.input_tokens` across the full workflow alongside retrieval, generative replies, and human review. See [Choose between Standard, Flash, and Jev](model-comparison.md#inputs-limits-and-cost) for limits.

<details>
<summary>How to calculate the model-call subtotal</summary>

For each call, multiply billed input tokens by that model's price per million input tokens and divide by one million. Sum all calls and billed retries for a completed task. Returned `usage.input_tokens` already includes any repeated state from split groups—do not double-count it. Recheck provider pricing before budgeting and track missing usage explicitly rather than assuming zero.

</details>

## Walk through a support decision

Follow [From a customer message to an actionable support decision](worked-example.md). The walkthrough defines a review question, team ownership, and an urgency rubric; compares request layouts for Standard, Flash, and Jev; shows how code turns answers into actions across clear and ambiguous tickets; and includes a live Standard vs Flash v1.3 smoke comparison on the same ticket.

## Evaluate before relying on the answers

1. **Define success and the baseline.** Compare against your current workflow, including simple rules or manual triage. Specify costly errors, review capacity, and latency targets.
2. **Prepare representative cases with expected decisions.** Include ordinary traffic, missing information, overlapping categories, and consequential mistakes. Keep stress cases visible rather than blending them into average traffic.
3. **Tune on development cases; assess on held-out cases.** Refine questions and thresholds on a development set, freeze the design, and score on held-out examples you did not tune against.
4. **Measure actions and total cost.** Track missed urgent cases, wrong automatic routes, and human-review rate alongside billed model usage, retries, retrieval, generated replies, human review time, and tail latency.

A model's confidence is not a measured accuracy rate. Check whether predicted probabilities agree with observed outcomes on your cases. Offline fixtures verify application logic; live calls are required to measure model quality. Re-evaluate whenever the model, evidence, questions, or policy change. The [evaluation prompt](#evaluate-an-existing-workflow) turns these steps into a concrete plan.

For grounded workflows, evaluate evidence quality alongside action accuracy. Compare supplied-state-only, built-in grounding, and application-managed retrieval on the same labelled cases when they are plausible alternatives. Record retrieved sources and dates, retrieval settings, missing or conflicting evidence, total cost, and latency.

## Optional next steps

### Evaluate an existing workflow

Use the [evaluation steps](#evaluate-before-relying-on-the-answers) and [worked example](worked-example.md#evaluate-the-workflow) to define a comparison for your own application.

**Outcome:** An evaluation plan for an existing workflow, keeping held-out cases separate from tuning cases. Provide the workflow, current baseline, and errors that matter.

```text
Use the pplx-decision skill to plan an evaluation of this decision workflow.
Workflow and current baseline: [details]
Errors that matter and acceptable review workload: [details]
Candidate models, request designs, and cost or latency constraints: [details]

Inspect the available state, questions, answer handling, and action thresholds.
Compare the current workflow and simpler alternatives with the proposed designs.
Propose representative labelled development and held-out cases, including missing
information and consequential errors. Tune questions and thresholds on development
cases, then freeze the design before assessing the held-out set.
Use each provider's documented request guidance and report design differences.
Measure action errors, review rate, latency, and total workflow cost. Include
repeated cases near thresholds. Investigate question or grouping sensitivity when
it could change an important application action.
Distinguish offline fixture checks from live measurements. Return a plan and a
proposed live-test budget; do not modify files or call model APIs yet.
```

### Port a TypeSafe/Jev workflow

Start with [Choose between Standard, Flash, and Jev](model-comparison.md) for the conceptual differences, then use the migration prompt below.

**Outcome:** A revised integration and offline tests for its application logic. Provide the existing request builder, answer consumer, and tests. TypeSafe documents independent question evaluation, whereas both Perplexity v1.3 models share state within each processing group (allowing indirect influence through state). Review the [migration guidance](../../skills/pplx-decision/references/porting-from-typesafe.md#reconsider-grouping-first) before carrying over assumptions.

```text
Use the pplx-decision skill to port this TypeSafe/Jev integration to Perplexity
Decisions. Inspect the existing request builder, answer consumer, and tests.
Preserve the intended product behavior, identify assumptions that do not transfer,
and verify the revised application logic with offline tests. Do not deploy.
```

## Supporting guidance

These references are optional reading for you; the agent loads whichever ones your task needs and checks live provider documentation when implementing an integration.

- [Choose between Standard, Flash, and Jev](model-comparison.md): side-by-side comparison, practitioner checklist, and quick checks.
- [From a customer message to an actionable support decision](worked-example.md): end-to-end support triage design across Standard, Flash, and Jev.
- [Project opportunities](../../skills/pplx-decision/references/project-opportunities.md): spot high-leverage judgments in an existing codebase.
- [Text extraction](../../skills/pplx-decision/references/locate.md): exact spans, source offsets, compatibility limits, and evaluation.
- [Web grounding](../../skills/pplx-decision/references/web-grounding.md): evidence paths, query construction, freshness, insufficient evidence, and retrieval billing.
- [Implementation](../../skills/pplx-decision/references/implementation.md): request design, answer handling, and operational failure paths.
- [Evaluation](../../skills/pplx-decision/references/evaluation.md): representative cases, threshold tuning, and whole-workflow measurements.
- [Porting from TypeSafe/Jev](../../skills/pplx-decision/references/porting-from-typesafe.md): preserve product decisions while revisiting provider assumptions.
- [Dated API snapshot](../../skills/pplx-decision/references/api-snapshot.md): documented baseline and evidence limits.

## Origin and license

Adapted by Yusuf Goolamabbas for Perplexity Decisions, inspired by [TypeSafe’s skill for its Jev decision model](https://github.com/typesafe-ai/skills/blob/main/skills/typesafe-ai/SKILL.md) and [ryana’s Jevify project-investigation prompt](https://github.com/ryana/jevify/blob/87a9ef3674f111c74bb33cccd3bfa56bd0c4a15c/README.md).

The adaptation covers Perplexity-specific implementation, evaluation, and migration guidance. This is an independent adaptation, not an official Perplexity or TypeSafe publication.

[MIT](../../skills/pplx-decision/LICENSE). Keep the license notice with copies of this skill.

[Read the agent instructions (SKILL.md)](../../skills/pplx-decision/SKILL.md) · [Back to all skills](https://goolamabbas.github.io/curated-skills/)
