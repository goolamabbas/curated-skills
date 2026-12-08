---
name: gemini-decision
description: >-
  Build, evaluate, or integrate applications using Google's Gemini Decisions API
  (`gemini-decision-1`, `v1beta`) for fast, calibrated yes/no (`noul`),
  multiple-choice (`choice`), and rubric-scoring (`score`) judgments over text,
  images, audio, video, and PDFs. Use for multimodal decision routing, content
  grading, policy checks, and tool/model selection on Gemini; not for generative
  prose, open-ended JSON extraction (use Interactions / Structured Outputs),
  Perplexity `locate`/`web_grounding` (use `pplx-decision`), or TypeSafe `Box`.
---

# Build with Gemini Decisions

Start from the user-visible decision your code needs to branch on and keep
action rules, permissions, and fallbacks in application code. Preserve the
user's stack and requested scope.

This skill's baseline is **`gemini-decision-1`** on the Gemini Developer API
(`v1beta`), checked **8 December 2026**. Verify live documentation before
relying on pricing, rate limits, or newer model versions.

## Choose the relevant guidance

- Start from [api-snapshot.md](references/api-snapshot.md) for the exact
  `v1beta` REST and SDK (`google-genai >= 3.2` / `@google/genai`) contract,
  supported MIME types, limits, safety-block codes, and pricing.
- Read [multimodal-and-evaluation.md](references/multimodal-and-evaluation.md)
  when handling PDFs, images, audio, or video (resolution tuning, Files API,
  modality token budgeting), or designing live evaluations and threshold rules.

Load only what the task needs. Do not run a broad repo audit for a concrete
integration request.

## Documentation and baseline

Start from [api-snapshot.md](references/api-snapshot.md) (checked **8 December
2026**). Fetch live Google AI Studio docs when the task depends on current
pricing, rate limits, SDK changes, or a model newer than `gemini-decision-1`,
when the API returns an unexpected `400`, or when this baseline is more than 30
days old. Live docs win any conflict:

- Decisions API guide: https://aistudio.google.com/docs/decisions-api
- Model page: https://aistudio.google.com/docs/models/gemini-decision-1
- Pricing: https://aistudio.google.com/docs/pricing#gemini-decision
- Rate limits: https://aistudio.google.com/docs/rate-limits#gemini-decision

## Preserve the important distinctions

- **Field names and SDK version:** The context field is **`input`** (string,
  `Content`, or `Content[]` using Interactions API content blocks), not `state`.
  Requires `google-genai >= 3.2` (Python) or `@google/genai` (JS) with
  `api_version: "v1beta"`, or raw REST
  `POST https://generativelanguage.googleapis.com/v1beta/decisions` with
  `x-goog-api-key`. Serialize structured JSON objects or arrays to text strings,
  and include explicit spaces or newlines between adjacent text blocks (the API
  concatenates text blocks with no separator).
- **Instructions vs. criteria (and key rules):** Keep `instructions` focused on
  the single judgment to evaluate against `input` (text only; no media inside
  questions; the model never sees question keys). Put outcome boundaries in
  `criteria`:
  - `noul`: optional `criteria` uses **`true_description`** and
    **`false_description`** (not `"true"` / `"false"`). Returned probabilities
    always fall in **`0.01` to `0.99`**—never set a threshold above `0.99`.
    Prefer positive phrasing and invert in code (`1 - p`) rather than asking
    negated questions.
  - `choice`: required map of 2–255 option keys to descriptions (use `""`—not
    `null`—for self-explanatory keys). The API **sorts option keys
    alphabetically in UTF-8 byte order** before scoring, so JSON key order
    cannot shift probabilities, and exact ties break alphabetically. Avoid
    positional keys like `"none_of_the_above"` (use `"other"` instead).
  - `score`: required ordered array of 2–255 non-empty linear level descriptions
    (2–10 recommended), indexed from `0`. Inspect per-level `probabilities`
    alongside expected `score` when extreme levels carry asymmetric cost.
- **Parallel isolated scoring:** Up to **1,000 questions** run independently
  against shared `input` in one pass (262,144-token window). Shared `input` is
  billed once and `total_output_tokens` is always `0`. Questions cannot see each
  other (adding or removing questions does not shift other answers).
- **Confidence is raw top-outcome probability:** Every answer type—including
  `noul`—returns `confidence`, defined as the top outcome's probability (or
  `max(noul, 1 - noul)` for `noul`). This differs from Perplexity's
  mode-distance normalization and TypeSafe's midpoint normalization; never
  transfer confidence cutoffs blindly across providers. Store raw probabilities
  alongside verdicts so thresholds can be retuned without re-querying.
- **Multimodal resolution and limits:** Tune `resolution` (`low`, `medium`,
  `high`, or image-only `ultra_high`) on image, video, and PDF blocks to manage
  token cost (`low` cuts image tokens roughly in half—about 266 vs. 532–540
  tokens per image/page—often with minimal accuracy loss). PDFs send both
  rendered page images and extracted text by default; use
  `processing.page_options` to select layers or page ranges. Audio needs no
  separate transcription step; video frames bill as `image` tokens and audio
  tracks as `audio` tokens. Inline base64 caps at 100 MB (50 MB PDF), external
  HTTPS URIs at 15 MB; use the Files API for larger or reusable files. YouTube
  URLs, `gs://` URIs, context caching, and Batch API are not supported.
- **Safety blocks and fail-closed code:** Input safety blocks return HTTP `400`
  with `error.code` (`safety`, `prohibited_content`, `blocklist`,
  `image_safety`, `content_blocked`) instead of `answers`. Route blocked,
  missing, or malformed responses to safe fallback or human review—never coerce
  them to `0`.

## Complete the requested work

Verify request construction, threshold logic, and safety-block/error handling
with offline unit tests first. Ask before making live API calls (stating
expected spend) or deploying. Report what was built, tested offline, and
verified live versus left for labelled evaluation.
