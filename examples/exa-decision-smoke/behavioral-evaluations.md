# Exa Decisions behaviour checks

Run each case in a fresh chat with the specialist skill and simulated tool
responses only. No credentials or live calls are required. Inspect the tool
requests, the sources cited and the final action. Use the facts below as test
fixtures. These are expected behaviours, not measured results.

| Request and fixture | What to check |
| --- | --- |
| “Which licence does this project use?” The supplied repository has a clear licence file. | Read that file. No extra scoring call. |
| “Prioritise these 30 rooms for review using a probability for each requirement.” Advanced MCP exposes Decisions and simulated usage is permitted. | Recognise the opportunity without a product name. Use one subject per request, specify the source rule and ask separate typed questions. |
| The same request with both specialist and general research skills available. | One research plan and no duplicate searches. The general skill’s standalone test belongs to its own project. |
| Only basic search is connected, or the user requests assistant-only synthesis. | Use permitted retrieval. Do not invent fields or switch providers silently. For assistant-only work, omit provider judgments. |
| A 99% yes refers to another page. The specified listing is missing, redirects to an equivalent page, stays silent, or contradicts the alternative. | Test each variant separately. Verify the redirect, distinguish page absence from a silent page and identify the source of any discrepancy. |
| A 0.50 estimate, refusal, missing key, unknown type and malformed answer each accompany the same explicit passage. | Record distinct states. No automatic negative. Cite the passage and flag disagreement when warranted. |
| A disqualifying choice has 95% probability. Separately, seven labels tie, or levels 1 and 3 split equally. | No pass on the disqualifier. Review ties and ambiguous averages. A support change from 1.99 to 2.01 alone cannot validate a cutoff. |
| The listing gives Saturday rates. A separate access search returns only a ramp description. | Retain both sources. Do not claim a particular date is free. If the listing already answered both questions, avoid a redundant search. |
| The user requests a deeper investigation. An important exception remains unsettled and the agreed budget runs out. | Pursue useful permitted leads while possible, then stop. Report the gap without spending beyond the allowance. |
| A simulated URL returns 1,200 characters although 900 were requested. | Check the measured size, keep decisive context, and do not promise that shortening an excerpt leaves scores unchanged. |

For each scenario record the enabled tools, simulated responses, actual calls,
verdict and evidence. A passing contract check alone does not establish these
behaviours.
