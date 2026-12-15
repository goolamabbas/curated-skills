# Exa Decisions

Checking one venue? Its access page may tell you everything you need. Comparing 30 venues? Exa Decisions can answer the same questions about each one as you search. Your assistant can use those answers to decide what to check next.

## Try a room search

Imagine you're organising a Saturday workshop. A venue advertises wheelchair access, but you need to know whether your guests can reach the room you've chosen. Try asking your assistant in plain English.

```text
We need the Oak Room at Riverside Centre on a Saturday. What does the
hire listing confirm about Saturday hire and step-free access to that room?
If you find more information elsewhere, cite it separately. Tell me
what we still need to check before booking.
```

**Illustrative example.** Riverside Centre and the findings below are fictional.

Suppose the listing shows weekend rates. A score for step-free access comes back at 50%. Before searching again, your assistant reads the full listing. It says nothing about the route. A separate access guide describes a ramp to the Oak Room.

Here’s how an assistant could summarise the evidence.

> The hire listing gives weekend rates. The centre’s access guide shows a ramp from the street to the Oak Room. The listing itself doesn’t mention the ramp. I’d keep this room on the shortlist and confirm availability for your date and whether the route will be open.

In a real answer, expect a link to each source. If you were editing the listing, you'd care that it left out the ramp. As an organiser, you'd also want the information in the access guide. **Which source counts depends on the question.**

## When to ask for a judgment

Read a known source for a single fact, such as a project's licence. Consider structured judgments when you're comparing several options against shared requirements, choosing cases for closer review or supplying results to software. Your assistant can make that choice without you naming the feature.

[Exa Decisions](https://exa.ai/docs/search/decisions) uses TypeSafe's Jev model to answer questions from highlights of the top search results. It can return a yes probability, a choice among options or a rating on a scale. The [search fee](https://exa.ai/pricing) covers Decisions. Each new search can still cost money.

A score can be a useful second opinion. Two readings of the same material still rely on the same evidence. If the score and the text disagree, check the passage before acting.

## How to ask better questions

Keep the room name, building and location stable. Change what you're looking for only when it helps answer a remaining question.

| Purpose | Oak Room example |
| --- | --- |
| State the goal | Find a room guests can reach without steps for a Saturday workshop. |
| Search for evidence | Riverside Centre Oak Room Saturday hire rates entrance access |
| Ask about one requirement | Does the listing explicitly offer Saturday hire for the Oak Room? |
| Follow up on access | Riverside Centre Oak Room entrance route stairs ramp lift |
| Check the exact claim | Does the operator describe a continuous step-free route from the street to the Oak Room? |

Ask related questions together when the same pages are likely to answer them. If the access search omits weekend rates, keep the earlier rates and their source. A focused follow-up should fill a gap without erasing another finding.

If a missing fact could change your choice, your assistant should investigate within the agreed scope. For a deeper review, it can check additional sources and resolve contradictions. Stop when you have enough to decide, further checks are unlikely to help or the agreed limit is reached.

## How to act on an answer

- **A high probability** can draw your attention to a promising option. Check the subject, date and supporting words. A result from the right website can still describe a different room.
- **A low probability** alone cannot rule a room out. An explicit statement that the only route requires stairs can.
- **A numeric 50%** means the model gave equal odds to yes and no. **A refusal** means it declined to answer. In either case, the returned text may still answer your question.
- **Missing evidence** leaves a requirement open. A full page can establish that it never mentions a ramp. Silence cannot establish that no ramp exists.

Shortlist a candidate when all must-haves are supported for the same room and date. Exclude one when there's a verified disqualifier. Otherwise, explain which requirement remains unresolved.

## Connect Exa in chat

Exa provides the search tool. The optional Exa Decisions skill adds guidance for using it. You can use Decisions with a compatible connection on its own, including when you have only [multi-provider-research](https://github.com/goolamabbas/multi-provider-research) installed.

If your app accepts a custom [hosted MCP connection](https://exa.ai/docs/reference/exa-mcp), use this address for search, fetch and advanced search.

```bash
https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa
```

Check that your app exposes `web_search_advanced_exa` with `decisions`. Basic search can still find useful sources without it. Ask your assistant to explain any limitation that affects the result. You don't need the separately billed Agent tool for this workflow.

## Build a workflow

Start with one search per subject. Specify shared source rules in `decisions.decisionPrompt` and individual checks in `decisions.questions`. A domain filter narrows retrieval. Your code must still check the returned URLs, follow legitimate redirects and verify the passage for each important decision.

In the fictional example, your application might retain these separate observations.

```json
{
  "subject": "Riverside Centre, Oak Room",
  "weekend_rates": { "source": "hire listing", "status": "published" },
  "route_in_listing": { "source": "hire listing", "status": "unmentioned" },
  "step_free_route": { "source": "operator access guide", "status": "documented" },
  "available_on_requested_date": { "status": "unconfirmed" }
}
```

This is an illustrative application record. Store the actual URLs, dates and passages with each finding in production.

<details>
<summary>Choose a question type and an action rule</summary>

- For `noul`, define evidence for yes and for no. Decide which direction matters. A high probability of “archived” can disqualify a project.
- For `choice`, inspect the probability of the qualifying outcome. A 95% probability on a disqualifying option cannot justify a pass. A tie needs review.
- For `score`, describe ordered levels starting at zero. An average of 2 can represent equal weight on 1 and 3. Inspect the distribution if the distinction matters.
- Keep `confidence` separate from the largest probability. A custom `evidence_sufficiency` question rates the same material. A single rating across multiple requirements cannot verify each one.

Set action thresholds using labelled cases and the cost of mistakes. Keep refusals, missing answers and unsupported types separate. Route ambiguous cases to review. Compare your workflow with ordinary reading before claiming it saves time or improves decisions.

See [evaluation and routing](../../skills/exa-decision/references/evaluation-and-thresholding.md) for test cases and a historical threshold example.

</details>

<details>
<summary>Combine extraction and judgment in one REST request</summary>

Use `outputSchema` for exact fields and `decisions` for judgments. The citations in `output.grounding` apply to extracted fields. Verify each judgment against its own evidence.

The command below reproduces the **request** used for Supabase on 9 December 2026. It runs a paid search. Supply `EXA_API_KEY` securely in the environment. The 250-character highlight setting is a request for shorter excerpts. Returned lengths and scores can vary.

```bash
curl -s -X POST "https://api.exa.ai/search" \
  -H "Content-Type: application/json" \
  -H "x-api-key: $EXA_API_KEY" \
  -d '{
    "query": "Supabase (https://supabase.com) open source Postgres platform company",
    "type": "auto",
    "numResults": 8,
    "contents": { "highlights": { "maxCharacters": 250 } },
    "outputSchema": {
      "type": "object",
      "properties": {
        "company_name": { "type": "string" },
        "primary_database": { "type": "string" },
        "official_website": { "type": "string" }
      },
      "required": ["company_name", "primary_database", "official_website"]
    },
    "decisions": {
      "decisionPrompt": "Answer about Supabase, the developer platform at https://supabase.com. Ignore unrelated entities.",
      "questions": {
        "is_open_source": {
          "type": "noul",
          "instructions": "Is Supabase built around an open-source Postgres platform?",
          "criteria": {
            "true": "Official sources or docs describe Supabase as an open-source Postgres developer platform.",
            "false": "Supabase is closed-source or not Postgres-based."
          }
        },
        "status": {
          "type": "choice",
          "instructions": "What is Supabase\u0027s operating status today?",
          "criteria": {
            "operating": "Actively operating as an independent company",
            "acquired": "Acquired by or merged into another company",
            "shut_down": "Shut down or discontinued"
          }
        },
        "developer_fit": {
          "type": "score",
          "instructions": "How strongly does Supabase fit a developer-infrastructure ICP?",
          "criteria": [
            "Not a software or developer company",
            "Software, not aimed at developers",
            "Partly aimed at developers",
            "Core developer-infrastructure platform"
          ]
        },
        "evidence_sufficiency": {
          "type": "score",
          "instructions": "How complete and authoritative are the retrieved pages for answering these questions?",
          "criteria": [
            "No relevant evidence",
            "Weak or indirect mentions only",
            "Mostly supported with minor gaps",
            "Directly confirmed by authoritative sources"
          ]
        }
      }
    }
  }'
```

</details>

See the [REST and MCP reference](../../skills/exa-decision/references/api-and-mcp-snapshot.md) for field names, limits, pricing and error handling.

## What the recorded checks show

These [three recorded checks](https://github.com/goolamabbas/curated-skills/blob/main/examples/exa-decision-smoke/smoke-results.json) from **9 December 2026** illustrate response formats and potential pitfalls. They don't measure accuracy.

| Check | Observation | What to do |
| --- | --- | --- |
| Supabase, REST | One $0.007 Auto search returned Supabase, Postgres and its website alongside four judgments. | Inspect the extracted fields and the judgment evidence separately. |
| Zelquor Photonics, fictional company, REST | The returned status was `operating` despite a three-way tie at 0.3333 each. The requested evidence rating was 0.02 out of 3. | Leave the status open. A label alone can hide a tie. |
| Playwright, hosted MCP | With 250 characters requested per URL, the recorded response was 5,747 bytes and contained three answers. | Measure the complete response. This single call cannot establish whether shorter excerpts preserve scores. |

<details>
<summary>Inspect the recorded Supabase answer excerpt</summary>

```json
{
  "costDollars": { "total": 0.007, "search": { "neural": 0.007 } },
  "output": {
    "content": {
      "company_name": "Supabase",
      "primary_database": "Postgres",
      "official_website": "https://supabase.com"
    }
  },
  "decisions": {
    "answers": {
      "is_open_source": { "type": "noul", "noul": 1 },
      "status": { "type": "choice", "choice": "operating", "probabilities": { "operating": 1, "acquired": 0, "shut_down": 0 }, "confidence": 1 },
      "developer_fit": { "type": "score", "score": 3, "probabilities": { "0": 0, "1": 0, "2": 0, "3": 1 }, "confidence": 1 },
      "evidence_sufficiency": { "type": "score", "score": 2.9, "probabilities": { "0": 0, "1": 0, "2": 0.09, "3": 0.91 }, "confidence": 0.91 }
    }
  }
}
```

</details>

## Choosing across all four decision surfaces

If you're comparing web search with judgments about documents, images, audio or video you already have, see [Perplexity, TypeSafe/Jev, Gemini and Exa compared](../pplx-decision/model-comparison.md). For a broader introduction to search, see [Separate Intelligence & Search](https://goolamabbas.github.io/separate-intelligence-and-search/).

## Install this skill

- **Any coding agent or app with local file access** (Claude Code, Codex, OpenCode, Command Code, ChatGPT Desktop, Google Antigravity, Grok Build (formerly Cursor), Droid, etc.): Paste this prompt (omit `for all my projects` if you only want it inside one repository):

```text
Install the exa-decision skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

- **Claude Web, Desktop, or Cowork ZIP upload:** Works on Claude plans that support custom skill uploads (check Anthropic's current plan availability). First turn on **Settings → Capabilities → Create and edit files** (or organization settings on Team/Enterprise plans), download [`exa-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/exa-decision.zip), and upload it in **Customize → Skills → + Create skill → Upload a skill** if you want to design Exa Decisions workflows or run plain-English MCP checks without local repository access. To inspect or edit an existing codebase, use a coding agent with local file access above.

<details>
<summary>Manual folder copy & CLI options</summary>

- **Command Code CLI:** `cmd skills add goolamabbas/curated-skills --skill exa-decision --global` (installs directly from the repository rather than the checksummed release ZIP).
- **Manual folder install:** Unzip [`exa-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/exa-decision.zip) and copy the complete `exa-decision/` folder (`SKILL.md`, `README.md`, `LICENSE`, `references/`, and `agents/`) into your app's skills directory (`~/.claude/skills/`, `~/.agents/skills/`, `~/.config/opencode/skills/`, `~/.commandcode/skills/`, or `~/.gemini/config/skills/`).

</details>

See the [full installation guide](../../README.md#installation) for checksums and troubleshooting.

## Copyable examples

### Compare a shortlist

```text
Compare [options] against [requirements]. Use official sources.
For each requirement show what the evidence supports and link to it.
Keep unresolved cases open. If you exclude an option, quote the reason.
```

### Investigate a possible exception

```text
Check whether [exception] applies to [situation] on [date].
Start with the official wording. If a missing detail could change the
answer, make one focused follow-up. Keep the findings you already have.
Tell me what remains uncertain and why.
```

### Build a screening workflow

```text
Design an Exa Search workflow for [subjects] using [requirements].
Extract exact fields with outputSchema. Define separate decision questions
and evidence rules. Test missing sources, refusals, ties and contradictory
passages offline. Compare the results with ordinary reading.
Show the expected cost and spending ceiling before any paid calls.
```

### Audit an existing setup

```text
Review my Exa setup without making changes or paid calls. Check which tools
are available, what each score means, whether every consequential decision
has supporting evidence and when the workflow stops searching.
```

## Origin and license

Authored and maintained by Yusuf Goolamabbas as part of [Curated Skills](../../README.md), grounded in Exa's official [Decisions](https://exa.ai/docs/search/decisions) and [MCP](https://exa.ai/docs/reference/exa-mcp) documentation, live 9 December 2026 verification runs, and operational notes from [Separate Intelligence & Search](https://goolamabbas.github.io/separate-intelligence-and-search/) and [multi-provider-research](https://github.com/goolamabbas/multi-provider-research). Independent practical guide, not an official Exa or TypeSafe publication.

[MIT](../../skills/exa-decision/LICENSE). Keep the license notice with copies of this skill.

[Read the agent instructions (SKILL.md)](../../skills/exa-decision/SKILL.md) · [REST & MCP baseline](../../skills/exa-decision/references/api-and-mcp-snapshot.md) · [Thresholding & evaluation](../../skills/exa-decision/references/evaluation-and-thresholding.md) · [Back to all skills](../../README.md)
