# Gemini Decisions test records

## Decision 2 · 16 December 2026

- [Direct API study](slides-direct.json) pairs the eight original chart images with the spoken text, preassigned labels, Decisions responses and structured Neon results. The first slide on the website is `chart-2.png`. Site playback reads the words in a browser voice. The test used synthetic English WAV files made with macOS Samantha at 157 words per minute and converted to 24 kHz mono. Recreate a clip locally or record the listed words yourself. New audio can change scores.
- [Returns](returns.json) contains the eight responses for the [mug photo](return-mug.jpg). The `action` field shows the initial application rule before checking for missing attachments. It incorrectly proposed replacements for `noVoice` and `noOrder`. No actions were taken.
- [Decision 2 smoke results](decision-2.json) include 22 HTTP calls in 14 named records using the original fixture set. The [runner](../../scripts/run-gemini-smoke.mjs) now defaults to Decision 2. With an authorised key in the environment, use `node scripts/run-gemini-smoke.mjs --out /tmp/gemini-check.json` from the repository root for a separate paid rerun. This runner excludes the slides and returns studies.

### Compare a slide and a recording

[Direct API records](slides-direct.json) contain one case per chart with three rounds of responses. The website begins with case 2 and uses round one throughout. Each case includes hashes of the PNG and original WAV. The voices are reproduced locally from the text. The [first slide test](slides.json) remains a separate historical record.

Send the PNG and WAV in that order. For `gemini-decision-2` use `v1beta/decisions` with the saved `instructions` and `criteria` in a single `choice` question called `claim`. [Runnable example](../../docs/gemini-decision/guide.md#where-would-it-fit-in-your-app). For `gemini-4-neon` use `v1beta/models/gemini-4-neon:generateContent` with the same two inline files followed by `neonPrompt`. Request `application/json` using `neonSchema` and set `thinkingConfig.thinkingLevel` to `HIGH` or `LOW` with `maxOutputTokens` of 4096. No transcripts or expected answers were sent.

`sequence` gives the order of the 72 sequential HTTP requests. Each configuration occupied each position once per case. `ms` measures prepared request to parsed HTTP response. Records contain the answer and reported usage. Neon’s generated estimates and native probabilities were used to rank cases separately. The two conflicts were cases 1 and 2, counting from zero.

At the [standard rates](https://aistudio.google.com/docs/pricing) on 16 December 2026, multiply Decision input by $0.10 per million. For Neon, multiply prompt tokens by $3 per million and the sum of candidate and thinking tokens by $15 per million. No cached tokens were reported. Divide each configuration’s total by three for mean cost per eight. Run `node --test scripts/check-gemini.test.mjs` offline to verify the comparison.

### Returns with missing inputs

The base case supplied a blue ceramic mug order as JSON text, the JPEG at low resolution and a WAV voice message. The caller first considered a refund, then asked for another mug. The second message reversed that preference. The other variants changed the order to red, omitted individual inputs or reversed the block order. Separate choice questions asked for the final wish, visible damage and agreement between the item and order colour. Each offered an unknown option. Check the presence of required inputs before using any label.

Run `node --test scripts/check-gemini.test.mjs` offline to verify the recorded comparison and example.

## Decision 1 · historical checks

Recorded **10 December 2026** against `POST https://generativelanguage.googleapis.com/v1beta/decisions` (`gemini-decision-1`, run over VPN). API credentials are omitted; every fixture in this folder is self-generated and MIT-licensed (with Google's public `ForBiggerBlazes.mp4` referenced by HTTPS URL for video).

These 14 recorded checks verify the documented `v1beta` contract across all five modalities (`text`, `document`/PDF, `image`, `audio`, `video`), `resolution: "low"` vs. `"medium"` token savings, the single-question starter `curl`, question independence (`solo` vs. `3q` vs. `4q` steering), 5x repeat stability (`all_identical: true`), and alphabetical `choice` key sorting. They are small live checks (`n = 1` per case), not a benchmark.

### Fixtures in this folder

- [`invoice-draft.pdf`](invoice-draft.pdf) — 1-page A4 vendor invoice (`214 KiB`) with a missing PO number and a red `"DRAFT — DO NOT PAY"` watermark.
- [`return-mug.jpg`](return-mug.jpg) — Customer-return photo (`248 KiB`) showing a cracked cobalt-blue ceramic mug beside an intact cardboard shipping box.
- [`voicemail-routine.m4a`](voicemail-routine.m4a) — 12-second calm voicemail (`76 KiB`, `12.07 s`) requesting a November invoice copy.
- [`voicemail-urgent.m4a`](voicemail-urgent.m4a) — 12-second urgent voicemail (`76 KiB`, `12.04 s`) reporting a double charge and active account lockout before a 2 PM client demo.

### Summary of recorded live calls (10 December 2026)

| Record | Modality & setup | Tokens (`input_tokens_by_modality`) | Latency | Key live output |
| --- | --- | --- | :---: | --- |
| `pdf_invoice_low` | PDF (`resolution: "low"`) | `737` text + `266` image (`1,003`) | `1,785 ms` | `has_po = 0.042`, `is_draft = 0.951`, `cloud_infrastructure (0.990)`, `ready = 0.029` |
| `pdf_invoice_medium` | PDF (`resolution: "medium"`) | `737` text + `532` image (`1,269`) | `1,146 ms` | `has_po = 0.028`, `is_draft = 0.957`, `cloud_infrastructure (0.996)`, `ready = 0.028` |
| `image_return_low` | Photo + JSON (`resolution: "low"`) | `448` text + `266` image (`714`) | `1,811 ms` | `mug_dmg = 0.965`, `box_dmg = 0.058`, `instant_replacement (0.973)`, `sev = 1.990` |
| `image_return_medium` | Photo + JSON (`resolution: "medium"`) | `448` text + `540` image (`988`) | `1,569 ms` | `mug_dmg = 0.946`, `box_dmg = 0.066`, `instant_replacement (0.975)`, `sev = 1.989` |
| `audio_voicemail_routine` | M4A audio (no ASR) | `309` text + `367` audio (`676`) | `780 ms` | `escalation = 0.055`, `billing (0.987)`, `urgency = 0.234` |
| `audio_voicemail_urgent` | M4A audio (no ASR) | `309` text + `367` audio (`676`) | `1,087 ms` | `escalation = 0.970`, `billing_and_access (0.949)`, `urgency = 1.944` |
| `video_for_bigger_blazes_low` | MP4 HTTPS URI (`resolution: "low"`) | `307` text + `990` image + `525` audio (`1,822`) | `3,718 ms` | `shows_fire = 0.925`, `promotional_ad (0.986)`, `intensity = 1.753` |
| `text_starter_curl` | Minimal single-question `noul` | `100` text | `441 ms` | `is_damaged = 0.99` (`confidence = 0.99`) |
| `text_ticket_1_invoice` | Shared 3q text ticket | `405` text | `702 ms` | `hr = 0.039`, `billing (0.998)`, `urgency = 0.022` |
| `text_ticket_2_ambiguous` | Shared 3q text ticket | `400` text | `422 ms` | `hr = 0.948`, `unclear (0.687)`, `urgency = 1.707` |
| `text_ticket_3_missing_contacts` | Shared 3q text ticket | `405` text | `462 ms` | `hr = 0.974`, `technical (0.998)`, `urgency = 1.994` |
| `text_independence_borderline` | Solo vs. 3q vs. 4q steering | `222` / `413` / `396` text | — | `human_review = 0.927644` across all 3 (`max_abs_delta = 0.000000`) |
| `text_repeat_5x_borderline` | 5 identical 3q calls | `413` text each | — | `human_review = 0.927644` (`all_identical: true`, `0.000000` span) |
| `text_option_order_borderline` | 3 key permutations | `280` text each | — | Bit-identical across all 3 orders (`technical = 0.640272`) |

Full response bodies live in [`smoke-results.json`](smoke-results.json) and remain a dated Decision 1 record.
