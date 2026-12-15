# Exa Decisions Live Smoke Artifacts

Recorded **9 December 2026** against `POST https://api.exa.ai/search` (`type: "auto"`) and hosted Exa MCP (`web_search_advanced_exa`). These calls illustrate the response format, reported cost and one uncertain result. They do not establish accuracy or score stability across excerpt lengths.

See the [Supabase request and response](supabase.md) for a worked REST example.

## Summary of recorded calls (9 December 2026)

| Check | Surface | Latency | Payload / Cost | Key live output |
| --- | --- | :---: | :---: | --- |
| `check1_dual_decisions_and_output_schema` | REST `POST /search` (`auto`, `decisions` + `outputSchema`) | `2,498 ms` | `8,979 B` / **`$0.007`** | `output`: Supabase / Postgres / `https://supabase.com` (with citations); `decisions`: `is_open_source = 1`, `status = operating (1.0)`, `developer_fit = 3.0`, `evidence_sufficiency = 2.9` |
| `check2_thin_coverage_uncertainty` | REST `POST /search` (`auto`, nonexistent entity) | `1,195 ms` | `5,318 B` / **`$0.007`** | `raised_series_c = 0.495`, `status = operating (0.3333 / 0.3333 / 0.3333 tie, conf 0.3333)`, `evidence_sufficiency = 0.02` (`level 0: 0.98`) |
| `check3_mcp_compact_playwright` | Hosted MCP `web_search_advanced_exa` (`highlightsMaxCharacters: 250`) | live MCP | **`5,747 B`** | `permissive_license = 1`, `maintenance_status = active (1.0)`, `evidence_sufficiency = 2.97` |

[`smoke-results.json`](smoke-results.json) contains compact REST records for checks 1 and 2. Each result retains its title, URL and publication date when available. Highlight text is omitted. Byte counts describe the original response. Check 3 is a separate hosted MCP summary.

Run `node --test scripts/check-exa-response.test.mjs` offline from the repository root. For an authorised paid refresh with `EXA_API_KEY` already in the environment, use `node scripts/run-exa-smoke.mjs --out /path/to/new-record.json`. The runner makes two Auto searches and validates the response shape and expected price before saving. It never runs the MCP check. When updating an existing output file it carries forward any recorded MCP summary with its original timestamp. Keep dated guide examples paired with the record from the same date.

See [behavioural checks](behavioral-evaluations.md) for the assistant scenarios.
