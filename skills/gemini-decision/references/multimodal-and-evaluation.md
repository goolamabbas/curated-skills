# Multimodal handling and evaluation

Read this reference when building with PDFs, images, audio, or video on
`gemini-decision-1`, or when designing offline and live evaluations.

## Modality token budgeting and media prep

- **Start at `resolution: "low"` for images, PDFs, and video:** In our 8
  December 2026 live checks, `resolution: "low"` used `266` image tokens on both
  a 1-page A4 PDF invoice and a 1024px return photo versus `532`–`540` tokens at
  `medium` (about 2x savings) with nearly identical probabilities. Escalate to
  `medium`, `high`, or image-only `ultra_high` only when fine print, dense
  tables, or tiny visual defects fail on labelled cases.
- **PDF layers and page ranges:** By default, PDFs bill both rendered page
  images and embedded text. For multi-page documents where visual stamps,
  layouts, or checkboxes do not matter, test `processing.page_options` with
  `content_layers: ["page_text"]` or restrict `page_ranges` to the relevant
  pages. Keep `"page_image"` enabled whenever watermarks, handwriting, charts,
  or layout cues affect the decision.
- **Audio without transcription:** Send compressed audio (`audio/m4a`,
  `audio/mp3`, `audio/opus`, or `audio/wav`) directly. Short 8–10 second clips
  billed `367` audio tokens and answered in about `650 ms` live, capturing both
  spoken words and delivery cues without a separate ASR call.
- **Reusable or large files (> 15 MB URL / large local binaries):** Upload once
  via `client.files.upload(file=...)` and pass `{"type": "...", "uri": uploaded.uri, "mime_type": uploaded.mime_type}`. Note that context caching is
  not supported on the Decisions endpoint, so repeated `input` tokens are billed
  on every request.
- **Keep `input` tight and treat it as untrusted:** Serialize JSON context with
  `json.dumps(...)` and pass only fields the questions need. Add explicit
  separators (`\n`) between adjacent text blocks. User-supplied text, audio, or
  document text can try to steer classifications—keep explicit criteria and
  human escalation gates on high-stakes actions.

## Evaluation and threshold tuning

1. **Separate development and held-out sets:** Assemble labelled cases including
   ordinary traffic, ambiguous/out-of-scope inputs, low-resolution edge cases,
   and adversarial inputs. Tune prompts, resolutions, and cutoffs on development
   cases, freeze the configuration, and evaluate on held-out cases.
2. **Remember Gemini's `confidence` formula:** `confidence` equals the raw top
   probability (`max(probabilities)`, or `max(noul, 1 - noul)` on `noul`). Do
   not reuse cutoffs tuned on Perplexity (mode-distance normalized) or TypeSafe
   (midpoint normalized).
3. **Respect `noul` bounds (`0.01`–`0.99`):** Never set an automated cutoff
   `> 0.99` or `< 0.01`. For `choice`, always check `confidence` or include a
   non-positional catch-all (`"other"`, never `"none_of_the_above"`) plus a
   companion `noul` scope check when out-of-domain inputs are possible.
4. **Test error and safety-block paths offline:** Mock HTTP `400` safety blocks
   (`safety`, `image_safety`, `content_blocked`), `402`, `429`, and network
   timeouts to confirm your code routes to human review or a safe fallback
   rather than coercing missing answers to `0`.
5. **Measure real `usage.input_tokens_by_modality` and tail latency:** Budget
   from returned modality token counts (`text`, `image`, `audio`) rather than
   guesses, and record raw probabilities alongside verdicts so thresholds can be
   retuned without re-querying.
