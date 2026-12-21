---
name: gemini-decision
description: >-
  Find repeated judgments in an application, build or evaluate multimodal checks
  with Google's Gemini Decisions API, or migrate from Gemini Decision 1 to 2.
  Use for fixed questions about supplied text, images, audio, video or PDFs,
  including cross-checking spoken claims against slides. Prefer ordinary code
  for exact rules and a generative model for open-ended writing.
---

# Build with Gemini Decisions

Start with a concrete user outcome. Identify the material available at the time
of the decision, the judgment needed and the code that acts on it. Preserve the
user's stack, chosen model, provider restrictions and scope.

## Find a useful check

- For an assessment, trace an actual request, prompt or manual review. Look for
  generated text that gets reduced to a flag, choice or ranking. Consider a
  check the application skips today because it would require reviewing every
  recording or document. Explain the benefit, integration point and simplest
  alternative. An assessment alone authorises no edits.
- For a specific build, implement that path directly. Skip unrelated audits.
  For a migration, keep the existing workflow as a baseline and read
  [media and evaluation](references/multimodal-and-evaluation.md).
- Compare with a general multimodal model returning structured JSON, especially
  if the app already needs a transcript or explanation. Recommend keeping it if
  a separate scoring step adds little. When comparing cost or speed, match
  direct API calls or complete workflows on both sides. If one side is missing,
  propose a bounded comparison before drawing conclusions. Follow the
  [evaluation checklist](references/multimodal-and-evaluation.md).
- Retrieve missing facts through permitted
  sources. Gemini Decisions evaluates the supplied input. For judgments over live search results,
  use a permitted search provider that supports them.

## Design the judgment

1. Verify access and permission to send the material to Google. Minimise sensitive
   data, check tier-specific terms and treat content as untrusted evidence.
   Use synthetic examples offline when access or authorisation is missing.
2. Match files to the same subject, version and time. Check presence, readability
   and alignment in code before asking a dependent question. For a slide and
   recording, pair the correct time range and define how to handle corrections.
   A missing recording and an audible but ambiguous claim need different actions.
3. Ask one question per judgment. Use `noul` for a yes/no probability, `choice`
   for mutually exclusive alternatives and `score` for ordered levels. Define
   boundaries in `criteria`. Include an insufficient-evidence option when useful.
   Test it. The model may still select a substantive answer.
4. Group related checks on the same `input`. Write self-contained instructions.
   The question key only identifies the response. Enforce dependencies in code.
   Keep unrelated cases separate. If the exact answer matters near a cutoff,
   compare the deployed group with single-question requests.
5. Retain source pointers such as page or timestamp alongside the raw distribution,
   requested version, question set, settings and action rule within retention
   limits. Separate the model's estimate from facts checked in the original.
   Keep permissions, side effects and consequential approvals in application code.

## Implement and verify

Read [API snapshot](references/api-snapshot.md) for the Developer API contract
and [media and evaluation](references/multimodal-and-evaluation.md) for file
handling, tests and migration. Default new integrations to `gemini-decision-2`
on `v1beta`. Verify current Google docs for changing terms, pricing, limits,
unexpected errors and version changes. Do not silently upgrade a pinned model.

Match by question key and validate type, options, ranges and distributions.
Route blocked, missing, invalid and contradictory results to an explicit fallback.
A high yes/no confidence can favour no. Decision 2 rating confidence measures
concentration around the score. Never reuse a cutoff across versions untested.

Test offline first. Honour existing permissions and budgets. Before unauthorised
live spend or deployment, request approval with expected and maximum cost
including retries. Report what was implemented, simulated and measured separately.
For exploration, recommend one experiment and say what result would change
your recommendation.
