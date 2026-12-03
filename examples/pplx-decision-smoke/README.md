# Perplexity Decisions v1.3 Live Smoke Artifacts

Recorded **3 December 2026** against `POST https://api.perplexity.ai/v1/decisions` (`pplx-decider-v1.3` and `pplx-decider-flash-v1.3`). API credentials are omitted; every entry preserves the exact request body, HTTP status, `x-request-id` header, elapsed latency, and full response body.

These 9 single-shot calls (`n = 1` per request) verify the documented v1.3 request/response contract and provide real outputs for the examples in `docs/pplx-decision/guide.md` and `docs/pplx-decision/worked-example.md`. They are not a model-quality or latency benchmark.

## Summary of recorded calls

| ID | Model | HTTP | Input tokens | Elapsed | Key output |
| --- | --- | :---: | :---: | :---: | --- |
| `guide_single_noul_standard` | `pplx-decider-v1.3` | 200 | 204 | 614 ms | `human_review = 0.998` |
| `guide_web_grounding_standard` | `pplx-decider-v1.3` (`web_grounding`) | 200 | 3,270 | 1,865 ms | `newer_stable_release = 0.999`, 5 `search_results`, 1 `search_web` |
| `guide_locate_mixed_standard` | `pplx-decider-v1.3` | 200 | 100 | 391 ms | `reported_symptom = "saved contacts disappeared after import"` (`3..42`, `0.645`), `possible_data_loss = 0.995` |
| `triage_invoice_standard` | `pplx-decider-v1.3` | 200 | 346 | 457 ms | `human_review = 0.001`, `team = billing (0.999)`, `urgency = 0.002` |
| `triage_invoice_flash` | `pplx-decider-flash-v1.3` | 200 | 346 | 371 ms | `human_review = 0.004`, `team = billing (0.997)`, `urgency = 0.007` |
| `triage_unclear_standard` | `pplx-decider-v1.3` | 200 | 342 | 384 ms | `human_review = 0.967`, `team = technical (0.515)` vs `unclear (0.481)`, `urgency = 1.28` |
| `triage_unclear_flash` | `pplx-decider-flash-v1.3` | 200 | 342 | 466 ms | `human_review = 0.968`, `team = unclear (0.609)` vs `technical (0.386)`, `urgency = 1.18` |
| `triage_missing_contacts_standard` | `pplx-decider-v1.3` | 200 | 347 | 404 ms | `human_review = 0.994`, `team = technical (0.999)`, `urgency = 2.00` |
| `triage_missing_contacts_flash` | `pplx-decider-flash-v1.3` | 200 | 347 | 318 ms | `human_review = 0.740`, `team = technical (0.997)`, `urgency = 1.99` |

Full payloads and response bodies live in [`smoke-results.json`](smoke-results.json).
