# Perplexity Decisions v1.3 Live Smoke Artifacts

Recorded **6 December 2026** against `POST https://api.perplexity.ai/v1/decisions` (`pplx-decider-v1.3` and `pplx-decider-flash-v1.3`). API credentials are omitted; every entry preserves the exact request body, HTTP status, `x-request-id` header(s), elapsed latency, and full response body.

The guide's first `curl` and `locate` examples were verified across **5 consecutive runs per model** on 6 December 2026 (100% identical outputs across all runs). The web-grounding and 3-ticket support triage calls were also recorded on 6 December 2026 (`n = 1` per request). These verify the documented v1.3 API contract and provide real outputs for `docs/pplx-decision/guide.md` and `docs/pplx-decision/worked-example.md`; they are not a model-quality or latency benchmark.

Side-by-side `pplx-decider-v1.3` vs. `jev-1.14.0` sanity checks (3 worked-example tickets, question independence, 5x repeat stability, and 3-permutation option-order sensitivity), also recorded on **6 December 2026**, live in [`pplx-vs-jev-checks.json`](pplx-vs-jev-checks.json) and can be refreshed with `node scripts/run-decision-smoke.mjs`.

## Summary of recorded Perplexity calls

| ID | Model | Runs | Input tokens | Latency | Key output |
| --- | --- | :---: | :---: | :---: | --- |
| `guide_first_curl_standard` | `pplx-decider-v1.3` | 5 (5/5 identical) | 131 | 400 ms median | `human_review = 0.9974` |
| `guide_locate_mixed_standard` | `pplx-decider-v1.3` | 5 (5/5 identical) | 99 | 354 ms median | `city = "Lisbon"` (`23..29`, `0.9981`), `shipped = 0.9986` |
| `guide_locate_mixed_flash` | `pplx-decider-flash-v1.3` | 5 (5/5 identical) | 99 | 270 ms median | `city = "Lisbon"` (`23..29`, `0.9918`), `shipped = 0.9909` |
| `guide_web_grounding_standard` | `pplx-decider-v1.3` (`web_grounding`) | 1 | 4,036 | 688 ms | `newer_stable_release = 0.9995`, 5 `search_results`, 1 `search_web` |
| `triage_invoice_standard` | `pplx-decider-v1.3` | 1 | 346 | 357 ms | `human_review = 0.001`, `team = billing (0.999)`, `urgency = 0.002` |
| `triage_invoice_flash` | `pplx-decider-flash-v1.3` | 1 | 346 | 294 ms | `human_review = 0.003`, `team = billing (0.998)`, `urgency = 0.007` |
| `triage_unclear_standard` | `pplx-decider-v1.3` | 1 | 342 | 340 ms | `human_review = 0.968`, `team = technical (0.498)` vs `unclear (0.497)`, `urgency = 1.34` |
| `triage_unclear_flash` | `pplx-decider-flash-v1.3` | 1 | 342 | 288 ms | `human_review = 0.969`, `team = unclear (0.590)` vs `technical (0.405)`, `urgency = 1.17` |
| `triage_missing_contacts_standard` | `pplx-decider-v1.3` | 1 | 347 | 342 ms | `human_review = 0.994`, `team = technical (0.999)`, `urgency = 2.00` |
| `triage_missing_contacts_flash` | `pplx-decider-flash-v1.3` | 1 | 347 | 302 ms | `human_review = 0.713`, `team = technical (0.998)`, `urgency = 1.99` |

Full payloads and response bodies live in [`smoke-results.json`](smoke-results.json).
