---
name: agents-md-author
description: Draft, audit, or prune AGENTS.md instructions. Use when creating or revising these files, or evaluating task lessons for inclusion in them; skip ordinary prose edits or routine session summaries.
---

# AGENTS.md Author

This skill authors `AGENTS.md`. If the repo also has tool-specific instruction files (such as `CLAUDE.md`), inspect them for contradictions or duplication with `AGENTS.md` and flag conflicts, without editing them unless the user puts them in scope.

Standing instructions consume context on every run. Keep rules that change a recurring decision; remove noise without discarding useful project knowledge. Do not assume any specific app's loading or precedence rules.

## Establish scope

- Confirm the target file and whether the user wants a read-only audit, a draft, or applied edits.
- Read the target file, any applicable scope instructions, and linked docs only when a proposed rule depends on them. Do not assume all parent or nested files apply automatically.
- Ground every convention, path, and command in explicit user requirements or inspected project evidence (docs, config, scripts)—never invent them. When working from pasted text without local repository access, audit the supplied text directly and note any commands or sibling files you could not verify on disk.
- Preserve explicit user requirements and approval boundaries; resolve conflicts using instruction priority and evidence, asking only when material ambiguity remains. Never silently treat a conflicting preference as stale or edit unrelated preference files.
- Keep inferred permissions out of proposed and applied instructions, even when you ask for confirmation alongside a draft. An owner's availability does not define what they authorise. If the distinction matters, identify the action and its real effect (for example, a local change that goes public automatically) and ask about that boundary separately.

## Choose the destination

Honor user-named files and boundaries first; otherwise use existing project conventions before creating new files:

| Content | Usual destination |
| --- | --- |
| Recurring working rules, project constraints, essential setup or validation commands | `AGENTS.md`, scoped to the relevant work |
| Detailed setup, architecture, specifications, or operational procedures | Existing README, technical doc, or runbook; link from `AGENTS.md` when useful |
| Compatibility discovery or implementation rationale worth preserving | Relevant test, code comment, decision record, or maintained technical note |
| Temporary progress, session outcomes, or unresolved investigations | Task notes or an out-of-repo handoff document, if within scope |
| Duplicated, unsupported, or obsolete material with no remaining value | Remove or omit |

Custom files are not guaranteed to load automatically. Key any reading pointer in `AGENTS.md` by the **task moment** (what the agent is about to do, the easy-to-miss rule, and which file to open) rather than a generic topic heading, and place rules at the fire point where they change a decision—without implying a link guarantees loading.

## Evaluate candidate instructions

- **Future value & bloat smells:** Keep rules that help an agent make a recurring decision beyond obvious advice (a rule learned from one incident can still be valuable). Flag classic bloat: restatements of automatic linters/formatters (keep only when to run checks, how to interpret failures, or what tooling misses), hand-maintained directory trees that rot, dated model-specific workarounds, rules already guaranteed by user-global or harness-native defaults across every harness working in the repo (don't drop a shared rule just because one harness covers it natively), and platitudes like "write clean code."
- **Prose vs. code:** If compliance requires holding a sentence in working memory at a decisive moment, prose will decay—prefer a test, script, schema check, or hook, and fix confirmed code bugs in code rather than documenting workarounds. Reserve prose for judgment, taste, and project boundaries.
- **Actionability & boundaries:** State triggers and expected actions clearly. For rules learned from a failure, check that the rule would have changed the outcome and test a nearby case where it should *not* apply. Prefer outcomes and decision criteria over rigid procedures unless a workflow is fragile.
- **Completion & review-loop safety:** Check whether instructions cause premature stopping, redundant approval pauses inside authorized work, or unbounded review-and-fix loops (such as "fix every issue" without a priority bar or round cap). Recommend clear completion criteria and low-priority stopping bars, while flagging any proposed relaxation of user approval gates for review.
- **Maintenance:** Distinguish intentional standing conventions from transient environment observations. Prefer an authoritative source over duplicated details, and add a verification trigger when freshness matters.

## Draft or prune

For initial authoring, derive rules from user requirements and inspected project practices. For post-task learning, separate unresolved hypotheses from established lessons and classify the root cause before editing: missing rule, existing rule that failed to fire at the right task moment (fix the route), missing tool/script, misleading skill advice, or a one-off needing no standing rule. Neither mode requires finishing an unrelated task first.

- Place each rule where its scope applies, using only as many sections as aid scannability.
- Merge genuine duplicates without erasing distinct triggers, exceptions, or obligations (proximity alone does not make two rules duplicates).
- Correct stale details from current evidence—past verification does not prove continued validity.
- When relocating valuable material, preserve it and update links within authorized scope without turning a focused edit into a repo-wide reorganization.

## Verify and report

- **Read-only audit mode:** Return a structured recommendation per rule or section (`keep`, `tighten`, `merge`, `move`, or `drop`), target destination for any move, and concrete evidence—without modifying files.
- **Delivery and behaviour:** Distinguish what the file says, what the assistant received and what it did. Inspect applicable sibling instructions for conflicts or overrides. Keep essential rules near the top. Where supported, prefer one source with a verified import over drifting copies.
- When delivery matters, ask a fresh session for a distinctive rule before it uses tools or sees the answer. If needed, compare with an explicit read. A missing quote alone is inconclusive. To check behaviour, use an authorised, harmless task and inspect the result against the rule. Report unverified steps and tool restrictions separately. A correct result alone cannot establish that the file was read.
- **Edit verification:** Re-read edited files from disk and review the diff for accidental deletions, changed scope, broken links, duplication, or conflicts. Run relevant safe checks when practical and authorized (never run destructive or deploy commands merely because the file names them).
- **Report honestly:** Summarize substantive changes, relocated content and destinations, and any unverified checks or remaining uncertainty. Reviewing instructions does not prove agents will follow them.
