# Exa Decisions on REST and hosted MCP

Checked 15 December 2026 against [Decisions](https://exa.ai/docs/search/decisions),
[Search](https://exa.ai/docs/reference/search), [hosted MCP](https://exa.ai/docs/reference/exa-mcp)
and [pricing](https://exa.ai/pricing). Check the connected tool schema before
use. Recheck changing prices, plan limits, regions and SDK support before relying
on them or investigating unexpected errors.

## Connect and inspect the tool

The skill supplies instructions. The Exa connection supplies access. The
following scoped hosted MCP URL requests search, fetch and advanced search.

```text
https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa
```

Advanced search is opt-in. Check for `web_search_advanced_exa` with `decisions`
in the actual client. Basic `web_search_exa` does not take that field.
Authenticated connections may also expose billable `agent_run`. It is not
needed for Decisions. Keep credentials out of prompts, URLs, logs and files.

For REST send JSON to `POST https://api.exa.ai/search` with the `x-api-key`
header supplied securely from the environment. The Python SDK uses
`decision_prompt` where REST and the JavaScript SDK use `decisionPrompt`.
Check the installed SDK version before translating a request.

## Match the fields

| Purpose | Hosted advanced search | REST |
| --- | --- | --- |
| Select results | `query`, `type`, `numResults`, `includeDomains` | Same names |
| Guide all judgments | `decisions.decisionPrompt` | Same path |
| Define the checks | `decisions.questions` | Same path |
| Return excerpts | `enableHighlights: true` | `contents.highlights: true` or an options object |
| Guide passage selection | `highlightsQuery` | `contents.highlights.query` |
| Request characters per URL | `highlightsMaxCharacters` | `contents.highlights.maxCharacters` |
| Limit cache age | `maxAgeHours` | `contents.maxAgeHours` |
| Extract structured fields | Not exposed in the checked advanced tool | `outputSchema` on Auto |

The basic search tool's `objective` field was absent from the checked advanced
tool. Describe the desired evidence in `query`. Keep shared source rules in
`decisionPrompt`. `systemPrompt` does not guide Decisions. Recency questions
use the current UTC date.

Advanced MCP normally returns page text. With Decisions it defaults to
highlights unless content settings override that behaviour. REST defaults to
10 results. Request highlights explicitly to inspect them. Exa judges highlights
from top results. The client response does not establish the exact model input.

Start with default highlights. [Exa's sizing guidance](https://tpc-search.exa.ai/getting-short-excerpts-from-exa-within-a-token-budget)
allows individual URLs to exceed the requested character count. There is no
guaranteed score-preserving length. For a strict downstream limit, measure the
actual bytes or tokens, including metadata. Keep the passages needed to verify
each finding. A shorter response can omit a qualifier or the subject's name.

## Example question

This illustrative object goes under `decisions` on either interface. The
fictional room's name also belongs in the search query.

```json
{
  "decisionPrompt": "Assess only Riverside Centre's Oak Room. Use the operator's published information. Ignore other rooms. Missing evidence leaves the route unresolved.",
  "questions": {
    "route": {
      "type": "noul",
      "instructions": "Does the operator document a step-free route from the public entrance to the Oak Room?",
      "criteria": {
        "true": "The operator identifies a continuous step-free route to this room.",
        "false": "The operator says reaching this room requires stairs with no alternative."
      }
    }
  }
}
```

Look up `decisions.answers.route` and check its type before reading a value.
When combining extraction and judgment, `output.content` and `output.grounding`
belong to the extracted fields. Verify the source for each decision separately.

## Limits and costs

- Send 1–100 questions. Names use 1–64 letters, digits, underscores or hyphens.
  Count names, instructions and criteria together against 5,000 characters per
  question and 15,000 total. Allow up to 5,000 for `decisionPrompt` separately.
- `noul` returns a yes probability with optional true/false criteria in the
  request. `choice` takes 2–255 named options. `score` takes 2–10 ordered levels
  from lowest to highest. Its legend and probabilities use zero-based string
  keys. See [Evaluation and routing](evaluation-and-thresholding.md).
- Decisions adds no separate fee. Auto costs $7 per 1,000 searches with up to
  ten results. Lite costs $4 per 1,000 and uses cached content only. Check
  metered Deep, extra results, summaries and any separate fetches before use.
  For a fresh fetch request Auto with `maxAgeHours: 0`. Lite rejects freshness
  overrides and subpages. Verify dates on the page itself.
- Decisions supports Zero Data Retention and the EU region. HIPAA mode
  rejects Decisions with `400 INVALID_REQUEST_BODY`.
- [Snapshot](https://exa.ai/docs/search/snapshot) is a REST option via
  `contents.snapshotAsOf`. Starter excludes it. Developer includes 100 requests
  within a rolling five-month window. Check Enterprise contract coverage.

## Errors and spending

- Treat missing answers, `refusal` and unrecognised types (SDK `unknown`)
  as distinct review cases. A successful search can still return useful
  results. Inspect those before another call.
- For 400, 401 or 403, diagnose schema, credentials, entitlement or quota
  before retrying. For 429, server errors or network timeouts, respect
  `Retry-After` and use bounded backoff only within the approved budget.
  A timeout may already have incurred a charge. Do not repeat a query
  simply to obtain a more favourable score.
