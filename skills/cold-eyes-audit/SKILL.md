---
name: cold-eyes-audit
description: >-
  Run a two-lens pre-publication audit on any public guide, article, README,
  benchmark write-up, or announcement (X Articles, newsletters, Telegram,
  WhatsApp, Slack, or landing pages). Separates (1) a hostile claim-vs-evidence
  check against raw artifacts from (2) a first-60-seconds reader-friction pass,
  plus an optional Agent Skill effectiveness check. Use before publishing or
  sharing your own draft; not for restructuring a messy argument from scratch
  (use Minto) or analyzing someone else's public news or PR (use Xray).
---

# Cold-Eyes Audit

Audit a public-facing draft as two distinct outside readers before you publish
it: a **hostile skeptic** checking every claim against the raw evidence, and a
**busy newcomer** reading the first 60 seconds with zero insider context. Keep
the two passes separate so prose polish never masks an evidence hole and
skeptical scrutiny never turns plain writing into legal disclaimers.

Run both passes by default (and the optional Agent Skill pass when auditing a
skill pack). Run only one pass if the user asks specifically for a credibility
check or a reader-friction pass. Keep edits read-only unless the user asks you
to apply fixes. If you helped write or revise this draft earlier in the same
conversation, tell the user upfront that a fresh chat (or an independent second
model/harness) gives sharper cold eyes, then audit strictly from the text on the
page rather than earlier intent. Re-audit after substantive rewrites so new
edits do not introduce fresh contradictions.

## Pass 1: Hostile credibility and claim-vs-evidence check

Read like a sharp, skeptical reviewer looking for the first claim that breaks
under inspection:

- **Demand a live control arm:** Never accept "sounds plausible" claims that a
  built-in default fails at a task. Flag any superiority claim that was not
  tested live against the actual default.
- **Check structured ground truth, not only scraped text:** Modern web themes
  and cached fetches can mislead (hidden "Sold out" strings in scraped Markdown,
  stale prices). Flag comparative numbers derived solely from scraped page text
  without verifying structured JSON, API, or live state.
- **Reconcile every number against raw artifacts:** When raw logs, tables, or
  `summary.json` files are available, check every headline percentage, count
  (`found / declined / missed`), and `"X of Y did Z"` sentence against every
  underlying file. Flag underived percentages, catches generalized past the
  exact app or run where they held, cost ranges extrapolated from a subset of
  unpriced plans, live smoke-test claims with no committed redacted artifacts,
  and evidence folders called `raw log` when they lack full transcripts from
  both sides (call those a `verification summary`).
- **Apply symmetric skepticism across vendors and alternatives:** Flag one-sided
  comparisons that critique Vendor A's benchmarks while accepting Vendor B's
  architectural or stability claims at face value, or that omit published
  numbers cutting against the draft's thesis. Require equal caveats on every
  vendor's self-reported claims.
- **Verify published SDKs, payload parity, and universal negatives (developer/API guides):**
  When auditing an API or coding guide, check published SDK type definitions
  (PyPI, npm, or official references) for missing parameters or response fields
  instead of trusting prose wrapper notes. Verify that displayed request
  snippets match logged artifact payloads byte-for-byte (never trim a JSON
  payload for display while keeping untrimmed token counts or outputs), flag
  fictional fixtures that contradict recorded live outputs, and hunt blanket
  negative claims (`"without X"`, `"never"`, `"does not support"`) that
  silently contradict newer feature sections in the same doc.
- **Quote tested prompts verbatim and mark untested surfaces:** Flag paraphrased
  takeaway prompts presented as tested wording, and flag compatibility claimed
  on apps or plans that were not actually tested.
- **Put limits beside the headline claim:** Where a summary draws on `n = 1`,
  author grading, missing ground truth, one-way tables, bundled-intervention
  confounds, mid-run repairs, or older tested versions, require a brief plain
  disclosure right next to the summary rather than buried in an appendix.

## Pass 2: First-60-seconds reader friction and prose hygiene

Read like an intelligent first-time reader from the intended audience seeing the
piece cold:

- **Remove accidental gatekeeping and unasked-for objections:** Flag labels
  that act like a "Keep Out" sign for non-programmers (such as calling general
  apps "coding-agent apps"), developer-only examples in everyday onboarding,
  developer jargon in plain-English examples (`selectors`, `SKUs`, `verticals`,
  `search trajectories`), redundant `$0 free` phrasing, and arguments answering
  objections beginners do not hold. Reframe developer-origin tools by the
  everyday capability they unlock.
- **Match first-screen proof to the audience (runnable payoff for developer
  guides):** For guides written specifically for programmers integrating an API
  or CLI, flag openings that hide a runnable command (`curl` or minimal code +
  real response) behind theory or collapsed drawers, or copy-paste prompts that
  all forbid calling the API even as an opt-in low-cost smoke test.
- **Cut defensive over-hedging:** One clear scope note per page is honest;
  repeating `"illustrative"`, `"unvalidated"`, or `"not a benchmark"` every
  third paragraph makes prose drag and signals insecurity.
- **Respect the full audience spectrum:** Prefer naming concrete mainstream
  apps (`ChatGPT, Claude, Grok`) over vague labels (`paid built-in search`),
  and check whether the framing ignores global readers on free or $1–$10/month
  plans while speaking only to $20–$200/month users.
- **Make the mental model unmistakable and resolve name collisions:** Check
  whether phrasing accidentally implies the wrong mechanism (for example,
  "five AI advisors" sounding like five separate models instead of "one AI
  model wearing five separate lenses"). Flag product or model names that collide
  with surrounding prose (such as `"Step 5"` on a page numbered `"Step 1"` —
  write `"using the Step 5 model"`).
- **Cut leaked shorthand, drift magnets, and adjacent clashes:** Catch leaked
  internal authoring labels (`Step 01`, `Card 01–04`, `Brief 1–4`, `Phase A/B`),
  volatile vendor or model rosters sitting on evergreen value propositions,
  repeated check dates that drift on refresh, wall-of-text footnotes repeating
  numbers directly below cards, and adjacent time or cost figures that
  contradict each other.

## Optional Pass 3: Agent-skill pack effectiveness

Run this pass when the target includes an installable Agent Skill (`SKILL.md`
and `references/`):

- **Cut cross-file repetition:** Flag cross-cutting rules restated verbatim
  across `SKILL.md` and multiple reference files; state each rule once in
  `SKILL.md` and keep references specialized so agents do not waste context.
- **Resolve conflicting doc-fetch directives:** Flag skills that ship a verified
  local API snapshot while telling agents to fetch multiple live docs before
  every task; prefer snapshot-first with explicit live-refresh triggers (pricing,
  limits, newer versions, unexpected `400`, or stale check date).
- **Audit and bug-check bundled code examples:** Agents imitate the code they
  read. Flag overly defensive boilerplate validators where a compact production
  client (timeout, rate limit, `Retry-After`, bounded retries, clean fallback)
  would steer generated code better—and code-review the snippet itself for real
  bugs such as opt-in-only rate limiting or unbounded total retry deadlines.

## Output and stopping rule

Report findings in clearly labeled sections (**Pass 1: Credibility & Evidence**,
**Pass 2: First-60-Seconds Reader Friction**, and **Pass 3: Agent-Skill Pack**
when applicable), ordered by severity (**Blocker** first, then **Polish**):

- For each finding, include the exact quote or file location, why a skeptic,
  newcomer, or agent would stumble, and the smallest concrete fix.
- Separate **verified defects** (confirmed against raw artifacts, published
  SDKs, or live tests) from **unverified claims** (where underlying logs or live
  controls were not supplied — name exactly what needs checking rather than
  guessing).
- Preserve the author's voice; fix real credibility gaps and comprehension
  blockers instead of rewriting clean prose for style points.
- **Stopping rule:** Once concrete blockers from the applicable passes are
  resolved, stop synthetic auditing and ship to real human readers.
