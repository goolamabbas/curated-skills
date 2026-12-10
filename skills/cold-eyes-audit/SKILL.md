---
name: cold-eyes-audit
description: >-
  Run a multi-lens pre-publication audit on any public guide, article, README,
  benchmark write-up, Agent Skill, or announcement (X Articles, newsletters,
  Telegram, WhatsApp, Slack, or landing pages). Separates (1) a hostile
  claim-vs-evidence check against primary sources from (2) a first-60-seconds
  reader-friction pass, plus (3) an Agent Skill pack check when auditing a
  `SKILL.md`. Use before publishing your own draft; not for restructuring a
  messy argument from scratch (use Minto) or analyzing someone else's public
  news or PR (use Xray).
---

# Cold-Eyes Audit

Audit a public-facing draft as distinct outside readers before publishing: a
**hostile skeptic** checking every claim against primary evidence, and a
**busy newcomer** reading the first 60 seconds with zero insider context. Keep
the passes separate so prose polish never hides an evidence hole and skeptical
scrutiny never turns plain writing into legal disclaimers.

Run Pass 1 and Pass 2 by default. Pass 3 runs when the target includes a
`SKILL.md` (read [references/developer-and-skills.md](references/developer-and-skills.md)
first; also read it when auditing a developer or API guide). Run only one pass
if the user asks specifically for a credibility check, a reader-friction pass,
or an Agent Skill check. Keep edits read-only unless the user asks you to apply
fixes.

If you helped write or revise the draft earlier in the same conversation, warn
the user upfront that a fresh chat (or an independent second model or app) gives
sharper cold eyes, then audit strictly from what is on the page. Re-audit after
substantive rewrites so new edits do not introduce fresh contradictions.

When the draft makes external factual assertions (external URLs, pricing, plan
tiers, or live documentation claims), verify them using the strongest web
search or research tools available in the current environment; otherwise tag
unchecked external assertions as unverified claims.

## Pass 1: Hostile credibility and claim-vs-evidence check

Read like a sharp, skeptical reviewer looking for the first claim that breaks
under inspection:

- **Reconcile numbers and comparison symmetry:** Check every headline
  percentage, count, cost range, `"X of Y"`, and before/after figure against
  underlying tables or source records. Require matching units, denominators,
  time windows, and setups on both sides of any comparison (never compare a
  subset or single run against a broader total without stating the difference
  beside the figure).
- **Verify cited evidence links and labels:** Confirm every cited public log,
  transcript, spreadsheet, or JSON artifact exists at its linked URL and
  matches its label (call it a `"raw log"` only when complete unedited outputs
  are present; otherwise label it a `"verification summary"`).
- **Hunt stale universal negatives and quote verbatim:** Flag blanket negative
  claims (`"never"`, `"without X"`, `"does not support"`) contradicting newer
  sections, paraphrased prompts presented as tested wording, and compatibility
  claimed on untested apps or plans.
- **Put limits beside the headline claim:** Where a summary draws on `n = 1`,
  author grading, missing ground truth, confounds, or older tested versions,
  require a brief plain disclosure right beside the summary rather than buried
  in an appendix.
- **When the draft compares tools or reports tests:**
  - *Demand a live control arm:* Never accept "sounds plausible" claims that a
    built-in default fails. Flag superiority claims not tested live against the
    default, or control-arm claims missing prompt, model, or output.
  - *Check structured ground truth:* Flag comparative numbers pulled solely
    from scraped page text without verifying structured data, APIs, or live
    state.
  - *Apply symmetric framing, not false equivalence:* Flag comparisons stating
    one option's specs as plain facts while hedging another's (`"X
    documents/claims..."`), pinning a general phenomenon only on the candid
    vendor who warned about it, or omitting figures cutting against the thesis.
    Separate opaque vendor benchmarks (which need caveats) from basic tool or
    API behaviors cheap to verify live—test those directly when possible
    instead of dismissing both sides with blanket skepticism.

## Pass 2: First-60-seconds reader friction and prose hygiene

Read like an intelligent first-time reader from the intended audience seeing the
piece cold:

- **Remove gatekeeping and buried actions:** Flag insider jargon or unexpanded
  acronyms that act like a "Keep Out" sign, a main action or deadline buried
  below throat-clearing, redundant phrasing, and arguments answering objections
  readers do not hold. Reframe technical tools for general audiences by the
  everyday capability they unlock.
- **Avoid test-artifact framing:** Flag headlines or section labels named after
  specific test cases instead of the universal question the reader actually
  faces—lead with the general capability and put specific test examples below.
- **Cut defensive over-hedging and respect the full audience:** One clear scope
  note per page is honest; repeating `"illustrative"` or `"not a benchmark"`
  every third paragraph signals insecurity. Name concrete mainstream apps over
  vague labels, and check whether pricing or workflow framing ignores
  lower-cost tiers.
- **Make the mental model unmistakable and resolve name collisions:** Flag
  phrasing that implies the wrong mechanism, or product/model names colliding
  with surrounding numbering or headings.
- **Inspect what renders and shares (web pages & docs):** Check `<title>`,
  `og:title`, `og:description`, and `og:image` for stale headlines or promises
  from earlier drafts, and scan rendered HTML for leaked Markdown syntax
  (literal `*...*` or backticks in headings/cards) or awkward tab/layout
  wrapping.
- **Cut leaked shorthand, drift magnets, and post-pivot cross-page drift:**
  Catch leaked internal drafting labels, repeated check dates that drift,
  volatile vendor lists on evergreen claims, adjacent clashing numbers, and
  **post-pivot drift**—whenever a homepage, README, or hero shifts audience or
  onboarding order, spot-check inner pages, metadata, and starter prompts for
  fossilized terminology or reversed setup steps.

## Output and stopping rule

Report findings in clearly labeled sections (**Pass 1: Credibility & Evidence**,
**Pass 2: First-60-Seconds Reader Friction**, and **Pass 3: Agent-Skill Pack**
when applicable), ordered by severity (**Blocker** first, then **Polish**):

- **Blocker vs. Polish:** A **Blocker** would mislead a reader or stop them
  from acting as intended—before marking an item a **Blocker**, state in one
  plain sentence what actually goes wrong for a real reader (not a rare
  hypothetical). A missing policy detail or plausible minor omission is
  **Polish** unless a headline claim depends on it.
- **Evidence & fix:** For each finding, cite the exact quote or file location,
  explain why a skeptic, newcomer, or agent would stumble, and propose the
  smallest concrete fix.
- **Epistemic tags:** Tag each item as a **verified defect** (any objective
  Pass 1, Pass 2, or Pass 3 defect confirmed against primary sources, rendered
  output, or files), an **unverified claim** (missing source evidence or live
  control—name what to check), or a **judgment call** (subjective UX or
  structural recommendation).
- **Do not pad empty passes:** If a pass finds no material defects or friction,
  say so in one sentence instead of manufacturing nitpicks. Do not mention
  passes or checks that do not apply to this draft, and do not itemize details
  you could not check unless one of them is a finding.
- Preserve the author's voice; fix real credibility gaps and comprehension
  blockers instead of rewriting clean prose for style points.
- **Stopping rule:** Once concrete blockers from the applicable passes are
  resolved, stop synthetic auditing and ship to real human readers. If the same
  section keeps triggering blockers across two audit rounds, stop patching
  around it: simplify or cut that claim, or ask the author directly.
