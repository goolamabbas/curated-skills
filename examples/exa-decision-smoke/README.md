# Exa Decisions Live Smoke Artifacts

Recorded **9 December 2026** against `POST https://api.exa.ai/search` (`type: "auto"`) and hosted Exa MCP (`web_search_advanced_exa`). API credentials are omitted; these verify the live contract, `$0` extra decision pricing, `decisions` + `outputSchema` pairing, thin-coverage uncertainty handling, and compact MCP payloads (not a benchmark).

## Summary of recorded calls (9 December 2026)

| Check | Surface | Latency | Payload / Cost | Key live output |
| --- | --- | :---: | :---: | --- |
| `check1_dual_decisions_and_output_schema` | REST `POST /search` (`auto`, `decisions` + `outputSchema`) | `2,498 ms` | `8,979 B` / **`$0.007`** | `output`: Supabase / Postgres / `https://supabase.com` (with citations); `decisions`: `is_open_source = 1`, `status = operating (1.0)`, `developer_fit = 3.0`, `evidence_sufficiency = 2.9` |
| `check2_thin_coverage_uncertainty` | REST `POST /search` (`auto`, nonexistent entity) | `1,195 ms` | `5,318 B` / **`$0.007`** | `raised_series_c = 0.495`, `status = operating (0.3333 / 0.3333 / 0.3333 tie, conf 0.3333)`, `evidence_sufficiency = 0.02` (`level 0: 0.98`) |
| `check3_mcp_compact_playwright` | Hosted MCP `web_search_advanced_exa` (`highlightsMaxCharacters: 250`) | live MCP | **`5,747 B`** | `permissive_license = 1`, `maintenance_status = active (1.0)`, `evidence_sufficiency = 2.97` |

Full redacted payloads live in [`smoke-results.json`](smoke-results.json) and can be refreshed via `EXA_API_KEY=... node scripts/run-exa-smoke.mjs`.
