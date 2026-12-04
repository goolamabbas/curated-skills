---
name: cold-eyes-audit
description: >-
  Run a multi-lens pre-publication audit on any public guide, article, README,
  benchmark write-up, Agent Skill, or announcement (X Articles, newsletters,
  Telegram, WhatsApp, Slack, or landing pages). Separates (1) a hostile
  claim-vs-evidence check against raw sources from (2) a first-60-seconds
  reader-friction pass, plus an optional (3) Agent Skill pack check. Use before
  publishing your own draft; not for restructuring a messy argument from scratch
  (use Minto) or analyzing someone else's public news or PR (use Xray).
---

# Cold-Eyes Audit

Audit a public-facing draft as distinct outside readers before publishing: a
**hostile skeptic** checking every claim against primary evidence, and a
**busy newcomer** reading the first 60 seconds with zero insider context. Keep
the passes separate so prose polish never hides an evidence hole and skeptical
scrutiny never turns plain writing into legal disclaimers.

Run Pass 1 and Pass 2 by default, plus optional Pass 3 whenever auditing an
Agent Skill pack. Run only one pass if the user asks specifically for a
credibility check, a reader-friction pass, or an Agent Skill check. Keep edits
read-only unless the user asks you to apply fixes. If you helped write or revise
the draft earlier in the same conversation, warn the user upfront that a fresh
chat (or independent second model/harness) gives sharper cold eyes, then audit
strictly from what is on the page. Re-audit after substantive rewrites so new
edits do not introduce fresh contradictions.

When auditing a **developer/API guide or an Agent Skill pack**, also read
[references/developer-and-skills.md](references/developer-and-skills.md) for
SDK verification, payload parity, runnable first-screen proof, and Pass 3 skill
pack checks.

## Pass 1: Hostile credibility and claim-vs-evidence check

Read like a sharp, skeptical reviewer looking for the first claim that breaks
under inspection:

- **Demand a live control arm:** Never accept "sounds plausible" claims that a
  built-in default fails. Flag any superiority claim not tested live against the
  actual default, or any control-arm claim whose prompt, model, or output is
  missing.
- **Check structured ground truth, not only scraped text:** Web themes and
  cached fetches mislead (hidden text, stale prices). Flag comparative numbers
  pulled solely from scraped page text without verifying structured data, APIs,
  or live state.
- **Reconcile every number against raw sources:** Check every headline
  percentage, count, and `"X of Y"` sentence against the underlying spreadsheets,
  logs, or tables. Flag underived percentages, claims generalized past the exact
  app or run where they held, extrapolated cost ranges, unbacked smoke-test
  claims lacking committed redacted artifacts, and summary folders mislabeled as
  full raw transcripts.
- **Apply symmetric skepticism across vendors and alternatives:** Flag one-sided
  comparisons that critique one vendor's benchmarks while accepting another
  vendor's claims at face value, or that omit published figures cutting against
  the draft's thesis. Require equal caveats on every vendor's claims.
- **Hunt stale universal negatives and quote verbatim:** Flag blanket negative
  claims (`"never"`, `"without X"`, `"does not support"`) that silently
  contradict newer sections in the same doc, paraphrased prompts presented as
  tested wording, and compatibility claimed on untested apps or plans.
- **Put limits beside the headline claim:** Where a summary draws on `n = 1`,
  author grading, missing ground truth, confounds, or older versions, require a
  brief plain disclosure right next to the summary rather than buried in an
  appendix.

## Pass 2: First-60-seconds reader friction and prose hygiene

Read like an intelligent first-time reader from the intended audience seeing the
piece cold:

- **Remove accidental gatekeeping and unasked-for objections:** Flag labels,
  examples, or developer jargon that act like a "Keep Out" sign for non-coders
  on everyday guides, redundant phrasing, and arguments answering objections
  beginners do not hold. Reframe technical tools by the everyday capability they
  unlock.
- **Cut defensive over-hedging:** One clear scope note per page is honest;
  repeating `"illustrative"`, `"unvalidated"`, or `"not a benchmark"` every
  third paragraph slows reading and signals insecurity.
- **Respect the full audience spectrum:** Name concrete mainstream apps over
  vague labels, and check whether pricing or workflow framing ignores readers on
  free or low-cost tiers.
- **Make the mental model unmistakable and resolve name collisions:** Flag
  phrasing that implies the wrong mechanism, or product/model names that collide
  with surrounding numbering or headings.
- **Cut leaked shorthand, drift magnets, and adjacent clashes:** Catch leaked
  internal drafting labels, volatile vendor rosters sitting on evergreen value
  claims, repeated check dates that drift on refresh, redundant footnotes right
  below cards, and adjacent time or cost figures that contradict each other.

## Output and stopping rule

Report findings in clearly labeled sections (**Pass 1: Credibility & Evidence**,
**Pass 2: First-60-Seconds Reader Friction**, and **Pass 3: Agent-Skill Pack**
when applicable), ordered by severity (**Blocker** first, then **Polish**):

- For each finding, include the exact quote or file location, why a skeptic,
  newcomer, or agent would stumble, and the smallest concrete fix.
- Clearly tag each item as a **verified defect** (confirmed against primary
  sources, published packages, or live checks), an **unverified claim** (where
  raw logs or live controls were missing — name exactly what to check), or a
  **judgment call** (UX or structural recommendation in Pass 2/3).
- Preserve the author's voice; fix real credibility gaps and comprehension
  blockers instead of rewriting clean prose for style points.
- **Stopping rule:** Once concrete blockers from the applicable passes are
  resolved, stop synthetic auditing and ship to real human readers.
