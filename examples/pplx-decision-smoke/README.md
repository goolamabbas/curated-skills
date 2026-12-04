# Perplexity Decisions v1.3 Live Smoke Artifacts

Recorded **3–4 December 2026** against `POST https://api.perplexity.ai/v1/decisions` (`pplx-decider-v1.3` and `pplx-decider-flash-v1.3`). API credentials are omitted; every entry preserves the exact request body, HTTP status, `x-request-id` header(s), elapsed latency, and full response body.

The guide's first `curl` and `locate` examples were verified across **5 consecutive runs per model** on 4 December 2026 (100% identical outputs across all runs). The web-grounding and 3-ticket support triage calls were recorded on 3 December 2026 (`n = 1` per request). These verify the documented v1.3 API contract and provide real outputs for `docs/pplx-decision/guide.md` and `docs/pplx-decision/worked-example.md`; they are not a model-quality or latency benchmark.

## Summary of recorded calls

| ID | Model | Runs | Input tokens | Latency | Key output |
| --- | --- | :---: | :---: | :---: | --- |
| `guide_first_curl_standard` | `pplx-decider-v1.3` | 5 (5/5 identical) | 131 | 422 ms median | `human_review = 0.9974` |
| `guide_locate_mixed_standard` | `pplx-decider-v1.3` | 5 (5/5 identical) | 99 | 379 ms median | `city = "Lisbon"` (`23..29`, `0.9981`), `shipped = 0.9986` |
| `guide_locate_mixed_flash` | `pplx-decider-flash-v1.3` | 5 (5/5 identical) | 99 | 272 ms median | `city = "Lisbon"` (`23..29`, `0.9910`), `shipped = 0.9923` |
| `guide_web_grounding_standard` | `pplx-decider-v1.3` (`web_grounding`) | 1 | 3,270 | 1,865 ms | `newer_stable_release = 0.999`, 5 `search_results`, 1 `search_web` |
| `triage_invoice_standard` | `pplx-decider-v1.3` | 1 | 346 | 457 ms | `human_review = 0.001`, `team = billing (0.999)`, `urgency = 0.002` |
| `triage_invoice_flash` | `pplx-decider-flash-v1.3` | 1 | 346 | 371 ms | `human_review = 0.004`, `team = billing (0.997)`, `urgency = 0.007` |
| `triage_unclear_standard` | `pplx-decider-v1.3` | 1 | 342 | 384 ms | `human_review = 0.967`, `team = technical (0.515)` vs `unclear (0.481)`, `urgency = 1.28` |
| `triage_unclear_flash` | `pplx-decider-flash-v1.3` | 1 | 342 | 466 ms | `human_review = 0.968`, `team = unclear (0.609)` vs `technical (0.386)`, `urgency = 1.18` |
| `triage_missing_contacts_standard` | `pplx-decider-v1.3` | 1 | 347 | 404 ms | `human_review = 0.994`, `team = technical (0.999)`, `urgency = 2.00` |
| `triage_missing_contacts_flash` | `pplx-decider-flash-v1.3` | 1 | 347 | 318 ms | `human_review = 0.740`, `team = technical (0.997)`, `urgency = 1.99` |

Full payloads and response bodies live in [`smoke-results.json`](smoke-results.json).
