# Evaluation and routing

## What the numbers mean

| Signal | How to use it |
| --- | --- |
| `noul` | Probability of yes to the particular question. Check its direction. A high probability of “archived” may disqualify a project. |
| `choice` | Inspect the probabilities of the named alternatives. The returned label can be one of several tied options. |
| `score` | Expected level on an ordered scale starting at zero. Look at the distribution before interpreting the average. |
| `confidence` | A separate field for choice and score. Read it as returned. It can differ from the highest probability. |
| `evidence_sufficiency` | An optional question you define. It rates the same retrieved material and cannot independently validate another answer. |

In the [Exa example](https://exa.ai/docs/search/decisions), the chosen company's
status has probability 0.98 and confidence 0.97. Do not substitute one field for
the other. For a seven-way tie, even the largest probability is only about 0.143.
That distribution gives no reason to reject a particular option.

For an evidence rating, ask about **one requirement in either direction**.
An illustrative rubric runs from 0 (unrelated or absent) through 1 (indirect)
and 2 (clear but incomplete) to 3 (direct, authoritative and specific).
Equal probabilities on levels 1 and 3 average to 2. This is different from
certainty at level 2. One overall score cannot certify every requirement.

## Keep the source and the verdict separate

Suppose the hire page lists weekend rates and the operator's separate access
guide describes a ramp. Keep one record per requirement and source. Include
the subject, date, question, permitted source, returned URL, verified final
URL, passage, response type, probabilities, support if requested and action.

- “Does the **listing state** that there is a ramp?” A complete reading can
  establish that it does not mention one. A missing excerpt cannot.
- “Does the **operator document** a ramp?” The access guide can support yes.
- “Can someone use it on the event date?” A published description alone
  cannot confirm the current condition or availability.

## Make actions mutually exclusive

1. Validate the expected key, type, probability bounds, option names and
   rubric. Preserve refusal, missing key, unknown type, malformed data and
   request failure as separate review reasons. Never coerce them to zero.
2. Check the source, subject and dates. If evidence is inadequate or conflicts,
   defer automation and keep usable passages for review. Distinguish a
   verified redirect from an alternative page.
3. Define qualifying and disqualifying outcomes before setting thresholds.
   For a choice with 0.95 on a disqualifying option, the high number cannot
   trigger a pass. For a score, sum the probabilities of qualifying levels
   when the action depends on being in those levels.
4. Apply only a tested rule. If actions overlap, inputs are tied or no rule
   applies, send the case to review. For a shortlist, a verified hard failure
   excludes, every requirement supported qualifies, and other cases stay open.

## Test a policy against simpler alternatives

A historical screening rule treated yes probabilities at or above 0.85 as
positive and at or below 0.15 as negative, requiring support of at least 2
out of 3 for either. Everything else went to review. This is a comparison
case only. A support estimate moving from 1.99 to 2.01 can change the action
without a meaningful change in the source.

- Label complete sources before inspecting outputs. Include confirmed yes,
  explicit no, silent pages, conflicting sources and similarly named subjects.
  Keep different subjects for final evaluation. Test boundary cases and
  changed option order.
- Compare ordinary reading, reading the same passages without scores,
  probabilities alone and a rule with support. Record missing pages separately
  from missing passages and mistakes in interpretation.
- Count correct supported actions, wrong actions, commitments without
  evidence, misses and deferrals. Measure review work, cost and elapsed time
  before claiming savings. Repeated queries on one subject are not independent.
- Choose separate pass and reject policies according to the consequences
  of each mistake. Recheck on fresh cases when the sources or model change.
  For eligible REST plans, [Exa Snapshot](https://exa.ai/docs/search/snapshot)
  can restrict retrieval to a historical index. Check the time represented
  by each source and avoid present-tense questions in historical tests.
