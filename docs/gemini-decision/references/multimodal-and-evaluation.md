# Multimodal handling and evaluation

Read this reference when building with PDFs, images, audio, or video on
`gemini-decision-2`, or when designing offline and live evaluations.

## Modality token budgeting and media prep

- **Start at `resolution: "low"` for images, PDFs, and video:** In our 16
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
- **Audio and video:** Send audio directly when the task needs only a fixed
  judgment. Keep a transcript if the user needs text or exact quotations.
  Test noisy speech, corrections, audio drift and short visual events.
  Verify that the segment includes enough context to interpret the claim.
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
2. **Match the baseline.** For a proposed API replacement, call both APIs
   directly. For a product comparison, measure both complete workflows,
   including retrieval, file handling, tools and follow-up generation. If
   an existing call already produces prose, measure the incremental cost of
   adding a decision to it. Report unavailable comparisons as open.
   - Fix the evidence, labels, policy, required output and review capacity.
     Document differences such as native probabilities versus estimates
     generated in JSON. Validate both on labelled examples.
   - Match service tier, client, network path and concurrency where possible.
     Record model versions, reasoning levels, token caps and media settings.
     Rotate order across repeats. Time from the same start to the same finish,
     such as sending a prepared request through parsing the complete response.
     Keep first-token timing separate. Include slow calls and report failures.
   - Use returned usage and dated rates. Split cached from uncached input and
     include billable thinking and output exactly once. Count retries and tool
     charges. Distinguish list-price estimates from invoices or subscription
     usage. Show sample size, repeats, median, range and absolute costs alongside
     ratios. Repeating a case does not increase the number of distinct examples.
3. **Test changes one at a time.** For example, change the spoken claim while
   keeping the chart fixed. Swap the slide for a different period. Remove a
   file, reverse input order and include an unsupported claim. Test missing
   answers, wrong keys, unknown labels, ties, malformed distributions, safety
   blocks and timeouts with offline fixtures.
4. **Measure the outcome.** For sorting, count true issues found at a fixed review
   budget and inspect what fell below it. For automatic routing measure missed
   issues, incorrect actions and the fraction sent to review. Compare tail
   latency and full cost including retrieval, retries and follow-up generation.
   Validate calibration on representative labels before interpreting estimates
   as frequencies. Choose thresholds using error costs and check them on unseen
   cases. A few smoke tests cannot establish a safe operating point.

## Migrating from Decision 1

- Preserve original requests and outputs. Run matched cases on both versions
  within permission. Keep version, group, ordering and resolution explicit.
- Remove the old `0.01`–`0.99` bounds on `noul`. Decision 2 accepts the full
  unit interval. Test both endpoints. Check the direction of the probability.
- For `choice` inspect the probability of the relevant option. For `score`
  compare the expected index and the mass on consequential levels. Decision 1
  used the highest level probability as confidence. Decision 2 uses spread.
  Compute the peak from `probabilities` if the application requires it.
- Google describes independent questions. On one recorded Decision 2 support
  ticket the same review question moved from 0.6835 alone to 0.7271 with a
  strongly worded group. Compare exact production groups with solo calls.
  Investigate any action changes without inferring the model's internal mechanism.
- Retune before rollout. Keep the prior routing policy available for rollback.
  See [Google's migration guidance](https://aistudio.google.com/docs/decisions-api#calibration-migration).
