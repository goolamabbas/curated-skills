---
name: exa-decision
description: >-
  Use Exa Decisions to screen options against shared requirements, prioritise
  cases for review, or build and evaluate web-grounded workflows with hosted
  Exa MCP or POST /search. Consider this for repeated judgments even when the
  user does not name the feature. Prefer direct reading for a single fact.
  Use multi-provider-research for general provider selection when available.
---

# Use Exa Decisions

## Choose the simplest useful approach

Start with the action the user needs to take. Identify the subject, time period,
must-haves and acceptable sources. Ask for clarification only when the answer
would materially change the work.

- For a specific fact on a known page, read the page. For discovery, start
  with ordinary search. For exact fields in code, consider REST `outputSchema`.
- Consider Decisions when the same questions apply to several subjects, a
  structured answer will drive a workflow, or a score would help prioritise
  review. Exercise judgment without asking users to choose a tool or write JSON.
- Respect provider restrictions. If the assistant must do all synthesis, use
  permitted retrieval only. Check existing authorisation before paid calls or
  deployment. If needed, ask with the expected cost and a maximum including
  follow-ups and retries. A search still costs money when Decisions adds no fee.

## Frame the search and the judgment

1. **Fix the subject.** Use one subject per search. Include its name, location,
   domain or stable identifier as appropriate. A venue can contain several rooms.
2. **Search for evidence in both directions.** Use terms that can surface
   exceptions and barriers. For example, `Riverside Centre Oak Room entrance steps ramp lift`.
3. **Define the source rule.** In `decisions.decisionPrompt` specify the subject,
   time frame and which sources count. Distinguish a particular listing from
   anything the operator publishes. Verify this restriction in the results.
4. **Ask one question per requirement.** Group questions when the same pages
   are likely to answer them. For example, “Does the operator document a
   step-free route from the street to the Oak Room?” Define yes and no
   symmetrically. A documented ramp can support yes. Unavoidable stairs can
   support no. Silence leaves the route open.

For setup and field names, see [API and MCP](references/api-and-mcp-snapshot.md).
Use `web_search_advanced_exa` only if its live schema exposes `decisions`.
If absent, use permitted ordinary retrieval and explain any material limitation.
Never attach `decisions` to `web_search_exa` or silently switch providers.

## Check the evidence before acting

- Keep each requirement with its subject, date, URL, relevant passage and
  status. Verify redirects and the exact room, version or policy. A domain
  filter cannot enforce a particular URL. Cite a different source separately.
- Read the returned passages first. A number near 0.50, a refusal and a
  missing answer are distinct. None establishes that the page is silent.
  If clear text disagrees with a score, report the text and flag the disagreement.
- If a gap matters, open the full source or search specifically for the
  missing fact. Keep the subject fixed and retain earlier findings. Reconcile
  conflicts and explain any that remain. Stop when the answer is
  adequate, another search is unlikely to change it, or permission runs out.
  For deeper work, pursue additional useful sources within the agreed scope.
- Shortlist only when all must-haves are supported for the same subject and
  period. Exclude only on evidence of a disqualifier. Otherwise say what
  remains open. Distinguish a published claim from actual conditions.

## Deliver the result

In chat, lead with the recommendation and cite the evidence for each important
finding. Include probabilities when requested or useful, with the question
they answer. Explain what to verify next. Two judgments based on the same
pages do not independently corroborate a claim.

In code, read [Evaluation and routing](references/evaluation-and-thresholding.md)
before automating. Test parsing, refusal handling and action rules offline.
Use thresholds only after evaluating the cost of mistakes on representative
labelled cases. Compare against ordinary retrieval and reading.
