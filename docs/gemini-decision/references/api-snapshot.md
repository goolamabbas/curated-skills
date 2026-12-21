# Gemini Decisions API baseline

Baseline checked **16 December 2026** for **`gemini-decision-2`** on the Gemini
Developer API (`v1beta`). Live smoke checks across text, A4 PDF, JPEG photo,
M4A audio, and MP4 video are recorded in
[`examples/gemini-decision-smoke/decision-2.json`](https://github.com/goolamabbas/curated-skills/blob/main/examples/gemini-decision-smoke/decision-2.json)
(not a benchmark). Live Google AI Studio docs win any conflict.

Sources: [Decisions API](https://aistudio.google.com/docs/decisions-api),
[Gemini Decision 2 model](https://aistudio.google.com/docs/models/gemini-decision-2),
[Pricing](https://aistudio.google.com/docs/pricing#gemini-decision-2), and
[Rate limits](https://aistudio.google.com/docs/rate-limits#gemini-decision-2).

## Endpoint, auth, and SDK

- **REST endpoint:** `POST https://generativelanguage.googleapis.com/v1beta/decisions`
- **Auth header:** `x-goog-api-key: $GEMINI_API_KEY` (keep keys outside source and logs)
- **Python SDK:** `pip install -U google-genai` (`>= 3.2`), initialized with
  `genai.Client(http_options={"api_version": "v1beta"})`, calling
  `client.decisions.create(model="gemini-decision-2", input=..., questions=...)`.
- **JavaScript/TypeScript SDK:** `npm install @google/genai@latest`, calling
  `ai.decisions.create(...)` with `apiVersion: "v1beta"`.

## Request and response contract

Required top-level fields: `model` (`"gemini-decision-2"`), `input` (non-empty
`string`, `Content`, or `Content[]`), and `questions` (1–1,000 entries; keys
match `[A-Za-z0-9_-]+`, 1–64 ASCII chars).

| Type | `criteria` shape | Answer fields | Notes |
| --- | --- | --- | --- |
| `noul` | Optional `{"true_description": "...", "false_description": "..."}` | `type`, `noul` (`0`–`1`), `confidence` | `confidence = max(noul, 1 - noul)`. Use `noul` for the probability of yes. |
| `choice` | Required map of 2–255 option keys to descriptions (`""` for self-explanatory key) | `type`, `choice`, `probabilities`, `confidence` | Keys sorted alphabetically (UTF-8 byte order) before scoring; `confidence = max(probabilities)`. |
| `score` | Required ordered array of 2–255 non-empty strings (2–10 recommended) | `type`, `score`, `legend`, `probabilities`, `confidence` | Expected `0`-based index. Confidence reflects concentration around that value. |

Top-level response contains `answers` and `usage`:
`{ total_input_tokens, input_tokens_by_modality: [{ modality, tokens }], total_output_tokens: 0, total_tokens }`.

## Input content blocks and MIME types

| Block `type` | Fields | Supported MIME types |
| --- | --- | --- |
| `text` | `text` | n/a (adjacent text blocks concatenate with no separator) |
| `image` | `data` (base64) or `uri`, `mime_type`, optional `resolution` (`low`, `medium`, `high`, `ultra_high`) | `image/png`, `image/jpeg`, `image/webp`, `image/heic`, `image/heif`, `image/gif`, `image/bmp`, `image/tiff` |
| `audio` | `data` or `uri`, `mime_type` (no `resolution`) | `audio/wav`, `audio/mp3`, `audio/mpeg`, `audio/aiff`, `audio/aac`, `audio/ogg`, `audio/flac`, `audio/m4a`, `audio/opus`, `audio/webm`, `audio/l16`, `audio/alaw`, `audio/mulaw` |
| `video` | `data` or `uri`, `mime_type`, optional `resolution` (`low`, `medium`, `high`) | `video/mp4`, `video/mpeg`, `video/mov`, `video/avi`, `video/webm`, `video/wmv`, `video/x-flv`, `video/3gpp` |
| `document` | `data` or `uri`, `mime_type`, optional `resolution` (`low`, `medium`, `high`), optional `processing` | `application/pdf` |

Always set the exact MIME type (`application/octet-stream` is rejected).

## Limits, billing, and errors

- **Context window:** `262,144` tokens across shared `input` and all questions.
- **Questions per request:** `1` to `1,000` (test grouping in your workload, shared `input` billed once).
- **Option keys:** `1` to `128` chars (max `512` UTF-8 bytes; internal ASCII spaces allowed; no leading/trailing spaces or control chars).
- **PDF processing options:** Optional `processing.page_options` accepts `{"content_layers": ["page_text", "page_image"], "page_ranges": ["1-3"]}` (verify exact syntax in live docs when restricting layers or pages).
- **Payload limits:** Inline base64 up to `100 MB` (`50 MB` for PDFs); external public/signed HTTPS URLs up to `15 MB`; larger or reusable media via Google Files API (`file.uri`; uploaded files expire automatically—check current retention limits in live docs).
- **Public YouTube URLs:** Documented for video. The recorded smoke test used a public MP4 URL.
- **Unsupported:** Media inside `instructions`, `gs://` URIs, conversation/tool/thought blocks, context caching, Batch API, and Flex/Priority tiers.
- **Pricing (checked 16 December 2026):** **$0.10 per 1M input tokens**, **$0 output tokens** (zero separate OCR or audio-transcription charges), plus a no-cost prototyping tier in Google AI Studio. Video frames and PDF page images count as `image` tokens; extracted PDF text counts as `text` tokens; video soundtracks count as `audio` tokens.
- **Safety, auth, and retryable errors:**
  - `400` returns `{ "error": { "code", "message" } }`; safety-block codes include `safety`, `prohibited_content`, `blocklist`, `image_safety`, and `content_blocked`. Do not retry unchanged; fail closed to human review.
  - `401`, `402` (`payment_required`), and `403`: auth, billing, or permission errors—fail closed immediately without retry.
  - `429` (rate limit), `5xx`, and transient network timeouts: use bounded exponential backoff within a deadline and fail closed if retries exhaust.
