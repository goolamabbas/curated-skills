# Developer, API guide, and Agent Skill pack checks

Read this reference when auditing a **developer/API guide** or an **installable
Agent Skill pack** (`SKILL.md` and `references/`).

## Pass 1 additions: Developer and API guides

- **Verify published SDKs and packages directly:** Inspect published SDK type
  definitions (PyPI, npm, or official references) for missing parameters or
  response fields rather than trusting wrapper prose.
- **Verify displayed payload parity:** Confirm that displayed request snippets
  (`curl`, JSON, SDK calls) match committed smoke-test artifacts byte-for-byte.
  Never allow a payload trimmed for readability to stay paired with token counts
  or responses from an untrimmed run.
- **Check live outputs against teaching fixtures:** Flag fictional fixtures that
  contradict recorded live outputs on the recommended default model, and flag
  fragile `n = 1` starter examples that should be verified across multiple runs.

## Pass 2 additions: Developer and API guides

- **Demand a runnable first-screen payoff:** For guides written specifically for
  programmers integrating an API or CLI, flag openings that bury a runnable
  command (`curl` or minimal code + real output) behind theory or collapsed
  drawers, or copyable prompts that universally forbid live calls even as an
  opt-in low-cost smoke check.
- **Match install ordering to the skill's environment:** Skills that inspect or
  edit local repositories should lead with local coding-agent install and scope
  web-only upload paths honestly.

## Pass 3: Agent-Skill pack effectiveness

Run this pass whenever the target includes `SKILL.md` and optional `references/`:

- **Cut cross-file repetition and tiny-file overhead:** Flag cross-cutting rules
  restated across `SKILL.md` and multiple references (state once in `SKILL.md`
  and specialize references). Flag tiny reference files (under about 100 words)
  that force an extra file-read round-trip for a few lines that belong inline.
- **Check `README.md`-vs-`SKILL.md` contract parity and triggers:** Verify that
  every output format, mode, or action taxonomy promised in `README.md` is
  actually specified in `SKILL.md`, and that triggers and exclusions are
  unambiguous.
- **Check directive scannability and project overfitting:** Flag 120+ word
  wall-of-text paragraphs packing unrelated rules into one block (causing
  mid-paragraph attention drop), and flag past-project anecdotes hardcoded into
  general normative checklists where they bias agents on unrelated tasks.
- **API-skill specifics (when applicable):** Flag conflicting local-snapshot vs
  live-doc fetch directives (prefer snapshot-first with explicit live-refresh
  triggers). Audit and bug-check bundled code snippets for real production
  defects (such as silent opt-in guards, unbounded retry deadlines, or overly
  defensive boilerplate validators instead of practical client patterns).
