# Gemini Decisions (`gemini-decision-1`) Live Smoke Artifacts

Recorded **8 December 2026** against `POST https://generativelanguage.googleapis.com/v1beta/decisions` (`gemini-decision-1`). API credentials are omitted; every fixture in this folder is self-generated and MIT-licensed (with Google's public `ForBiggerBlazes.mp4` referenced by HTTPS URL for video).

These 12 recorded checks verify the documented `v1beta` contract across all five modalities (`text`, `document`/PDF, `image`, `audio`, `video`), `resolution: "low"` vs. `"medium"` token savings, 5x repeat stability, and alphabetical `choice` key sorting. They are small live checks (`n = 1` per case), not a benchmark. Refreshing via `GEMINI_API_KEY=... node scripts/run-gemini-smoke.mjs` also records `text_starter_curl` and `text_independence_borderline` (14 checks total).

## Fixtures in this folder

- [`invoice-draft.pdf`](invoice-draft.pdf) — 1-page A4 vendor invoice (`214 KiB`) with a missing PO number and a red `"DRAFT — DO NOT PAY"` watermark.
- [`return-mug.jpg`](return-mug.jpg) — Customer-return photo (`248 KiB`) showing a cracked cobalt-blue ceramic mug beside an intact cardboard shipping box.
- [`voicemail-routine.m4a`](voicemail-routine.m4a) — 12-second calm voicemail (`76 KiB`, `12.07 s`) requesting a November invoice copy.
- [`voicemail-urgent.m4a`](voicemail-urgent.m4a) — 12-second urgent voicemail (`76 KiB`, `12.04 s`) reporting a double charge and active account lockout before a 2 PM client demo.

## Summary of recorded live calls (8 December 2026)

| Record | Modality & setup | Tokens (`input_tokens_by_modality`) | Latency | Key live output |
| --- | --- | --- | :---: | --- |
| `pdf_invoice_low` | PDF (`resolution: "low"`) | `737` text + `266` image (`1,003`) | `792 ms` | `has_po = 0.042`, `is_draft = 0.951`, `cloud_infrastructure (0.990)`, `ready = 0.029` |
| `pdf_invoice_medium` | PDF (`resolution: "medium"`) | `737` text + `532` image (`1,269`) | `662 ms` | `has_po = 0.028`, `is_draft = 0.957`, `cloud_infrastructure (0.996)`, `ready = 0.028` |
| `image_return_low` | Photo + JSON (`resolution: "low"`) | `448` text + `266` image (`714`) | `778 ms` | `mug_dmg = 0.965`, `box_dmg = 0.058`, `instant_replacement (0.973)`, `sev = 1.990` |
| `image_return_medium` | Photo + JSON (`resolution: "medium"`) | `448` text + `540` image (`988`) | `768 ms` | `mug_dmg = 0.945`, `box_dmg = 0.069`, `instant_replacement (0.960)`, `sev = 1.991` |
| `audio_voicemail_routine` | M4A audio (no ASR) | `309` text + `367` audio (`676`) | `635 ms` | `escalation = 0.055`, `billing (0.987)`, `urgency = 0.234` |
| `audio_voicemail_urgent` | M4A audio (no ASR) | `309` text + `367` audio (`676`) | `657 ms` | `escalation = 0.970`, `billing_and_access (0.949)`, `urgency = 1.944` |
| `video_for_bigger_blazes_low` | MP4 HTTPS URI (`resolution: "low"`) | `307` text + `990` image + `525` audio (`1,822`) | `2,628 ms` | `shows_fire = 0.907`, `promotional_ad (0.986)`, `intensity = 1.802` |
| `text_ticket_1_invoice` | Shared 3q text ticket | `405` text | `375 ms` | `hr = 0.039`, `billing (0.998)`, `urgency = 0.022` |
| `text_ticket_2_ambiguous` | Shared 3q text ticket | `400` text | `394 ms` | `hr = 0.948`, `unclear (0.687)`, `urgency = 1.707` |
| `text_ticket_3_missing_contacts` | Shared 3q text ticket | `405` text | `357 ms` | `hr = 0.974`, `technical (0.998)`, `urgency = 1.994` |
| `text_repeat_5x_borderline` | 5 identical 3q calls | `413` text each | — | `human_review = 0.927644` (`0.000000` span; 5/5 identical values) |
| `text_option_order_borderline` | 3 key permutations | `280` text each | — | Bit-identical across all 3 orders (`technical = 0.640272`) |

Full response bodies live in [`smoke-results.json`](smoke-results.json).
