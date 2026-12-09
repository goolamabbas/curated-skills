# Exa Decisions

Build **web-grounded** qualification, screening, and policy-triage workflows that retrieve filtered live web evidence and score up to **100 calibrated yes/no, choice, and rubric questions** in a single search request—at **`$0` extra charge** beyond standard Exa Search pricing.

Covers Exa Decisions (`POST https://api.exa.ai/search` and hosted Exa MCP `web_search_advanced_exa`, powered by TypeSafe's Jev model), checked **9 December 2026**. Every output, payload size, and cost below comes from live runs recorded in [`examples/exa-decision-smoke/smoke-results.json`](https://github.com/goolamabbas/curated-skills/blob/main/examples/exa-decision-smoke/smoke-results.json) (not a benchmark).

**Scope & companion guides:** This guide is unabashedly focused on building with **Exa Decisions** (web-grounded judgment). For neutral comparisons across five search providers plus X—and multi-provider research routing—see [Separate Intelligence & Search](https://goolamabbas.github.io/separate-intelligence-and-search/) and [multi-provider-research](https://github.com/goolamabbas/multi-provider-research).

## Retrieve -> Judge -> Act in one call

Ordinary web search hands your code raw pages and leaves you paying a generative LLM to read and parse them. Exa Decisions couples filtered neural/category web search (`includeDomains`, `startPublishedDate`, `category`, `maxAgeHours`) directly with **Jev** calibrated probabilities (`noul`, `choice`, `score`, plus automatic `refusal`), and lets you pair **`decisions`** with **`outputSchema`** in the exact same `POST /search` call:

- Need an exact string, URL, date, or dollar figure (with field-level citations)? Put it in **`outputSchema`**.
- Need a standardized probability your code can threshold, sort, or escalate on? Put it in **`decisions`**.
- Cost: **`$0` extra** beyond standard Exa Search pricing (`Lite` `$4/1k`, `Auto` `$7/1k`, `Deep` metered), with **$10/month free recurring credits + $10 bonus** on Exa Starter accounts (no card).

### Your first dual request (`decisions` + `outputSchema` in one `$0.007` call)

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

Recorded live response on **9 December 2026** (`2,498 ms`, `8,979` bytes total, **`costDollars.total = $0.007`** — zero surcharge for either `outputSchema` or the 4 `decisions` questions; [full artifact](https://github.com/goolamabbas/curated-skills/blob/main/examples/exa-decision-smoke/smoke-results.json)):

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

## Install this skill

- **Any coding agent or app with local file access** (Claude Code, Codex, OpenCode, Command Code, ChatGPT Desktop, Cursor, Droid, etc.): Paste this prompt (omit `for all my projects` if you only want it inside one repository):

```text
Install the exa-decision skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

- **Claude Web, Desktop, or Cowork ZIP upload:** First turn on **Settings → Capabilities → Create and edit files**, download [`exa-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/exa-decision.zip), and upload it in **Customize → Skills → + Create skill → Upload a skill** if you want to design Exa Decisions workflows without local repository access.

<details>
<summary>Manual folder copy & CLI options</summary>

- **Command Code CLI:** `cmd skills add goolamabbas/curated-skills --skill exa-decision --global` (installs directly from the repository rather than the checksummed release ZIP).
- **Manual folder install:** Unzip [`exa-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/exa-decision.zip) and copy the complete `exa-decision/` folder (`SKILL.md`, `README.md`, `LICENSE`, `references/`, and `agents/`) into your app's skills directory (`~/.claude/skills/`, `~/.agents/skills/`, `~/.config/opencode/skills/`, or `~/.commandcode/skills/`).

</details>

See the [full installation guide](../../README.md#installation) for checksums and troubleshooting.

## Hosted Exa MCP setup (and the 1-click trap)

Exa Decisions is also live on hosted Exa MCP through **`web_search_advanced_exa`**, but you must opt in explicitly:

- **Use this scoped MCP URL (filters + Decisions, without billable Agent tools):**

```text
https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa
```

- **Why not bare `https://mcp.exa.ai/mcp` or 1-click directory connectors?** Bare `https://mcp.exa.ai/mcp` exposes only `web_search_exa` and `web_fetch_exa` (**no `decisions`**). Signed-in 1-click Claude/ChatGPT directory connectors also omit `web_search_advanced_exa` while enabling billable **`agent_run`** by default. Append `&login` to the scoped URL above for OAuth + `$10/mo` free credits (only add `,agent_tools&login` if you explicitly want Agent).
- **Keep MCP context light:** Pass `highlightsMaxCharacters: 250` alongside `decisions`—our live Playwright MCP check returned all 3 calibrated judgments plus source highlights in just **`5,747` bytes** (about 65% smaller than verbose retrieval).

## Live smoke checks & why `evidence_sufficiency` matters

| Live check (9 December 2026) | Surface & cost | Key live output | Lesson |
| --- | --- | --- | --- |
| **Dual extraction + judgment** (`Supabase`) | REST `POST /search` (`auto`, `$0.007`, `2.50 s`, `8.9 KB`) | `output`: Supabase / Postgres / URL + citations; `is_open_source = 1`, `operating = 1`, `fit = 3.0`, `evidence_sufficiency = 2.9` | Combine `outputSchema` (exact facts) + `decisions` (routable scores) in one `$0.007` call. |
| **Nonexistent entity** (`Zelquor Photonics`) | REST `POST /search` (`auto`, `$0.007`, `1.20 s`, `5.3 KB`) | `raised_series_c = 0.495`, `status = operating` (`0.3333` 3-way tie, `conf = 0.3333`), **`evidence_sufficiency = 0.02`** (`level 0: 0.98`) | Never trust `choice` without gating on both top probability (`>= 0.85`) and `evidence_sufficiency`. |
| **Compact MCP shortlist** (`microsoft/playwright`) | Hosted MCP `web_search_advanced_exa` (`highlightsMaxCharacters: 250`, **`5.7 KB`**) | `permissive_license = 1`, `maintenance_status = active (1.0)`, `evidence_sufficiency = 2.97` | Capping highlight length keeps agent context compact without hurting scores. |

### Four engineering rules that prevent silent bugs

1. **Name the exact domain in `decisionPrompt`:** Always pin the target website (e.g., `https://supabase.com`) so similarly named companies cannot pollute judgments. (`systemPrompt` does not affect decisions.)
2. **Gate on `evidence_sufficiency` and handle `refusal`:** Add a 0–3 `evidence_sufficiency` score instead of an `"unknown"` choice option, check `answer.type === "refusal"`, and require both high top probability (`>= 0.85`) and adequate evidence (`>= 2.0`) before auto-passing.
3. **Know Exa's `confidence` scale:** Live runs returned raw top probability (`0.3333` on a 3-way tie), so a low cutoff like `confidence > 0.30` will not filter out uniform ties.
4. **Respect `lite`, compliance, and region gates:** Use `type: "auto"` with `maxAgeHours: 0` for fresh reads (`lite` is cache-only and rejects `maxAgeHours`/`subpages`). Exa Decisions works with Zero Data Retention (ZDR), but is currently **not** supported under HIPAA (`400 INVALID_REQUEST_BODY`) or on Exa's EU region endpoint (`400 FEATURE_UNAVAILABLE_IN_REGION`).

## Choosing across all four decision surfaces

| Surface | Input strength | Pricing & key extra |
| --- | --- | --- |
| **Exa Decisions** *(this guide)* | Live filtered web search (`domain`, `date`, `category`, `maxAgeHours`, up to 20 pages) + up to 100 Jev questions | **`$0` extra** over Search (`$4–$7/1k`, `$10/mo` free credits); pairs with `outputSchema`; automatic `refusal` |
| [**Perplexity Decisions**](../pplx-decision/guide.md) | Supplied text/images + optional `mode: "web_grounding"` + `locate` text spans | `$0.01–$0.02/M` input tokens (`$0` output); 256K context |
| [**Gemini Decisions**](../gemini-decision/guide.md) | Native **text, images, audio, video, and PDFs** + up to 1,000 isolated questions | `$0.10/M` input tokens (`$0` output) + free AI Studio tier; zero ASR/OCR fees |
| **TypeSafe/Jev (direct)** | Supplied text/images + independent parallel fan-out + `Box` image detection | `$0.042/M` input tokens (`$0` output); explicit versioned serving IDs |

Read the full side-by-side comparison in [Choose between Perplexity, TypeSafe/Jev, Gemini, and Exa](../pplx-decision/model-comparison.md).

## Copyable examples

Paste one of these prompts into your coding agent or chat assistant (replace bracketed placeholders before sending):

### Screen a shortlist from live web evidence (plain English for MCP/chat)

```text
Use the exa-decision skill to screen [4 companies, tools, or policies] against
these requirements: [list your 2-3 must-haves in plain English].
Pass clear high-confidence matches, rule out clear fails, flag anything
uncertain or thinly documented, and cite the exact official URLs behind each call.
```

### Build a dual `POST /search` (`decisions` + `outputSchema`) pipeline

```text
Use the exa-decision skill to build a small account-qualification script in
[Python/TypeScript] calling POST https://api.exa.ai/search (type="auto").

For each company (name + website URL):
- Pin the domain in decisions.decisionPrompt.
- Extract exact fields with outputSchema: [company_name, headquarters, pricing_model].
- Score calibrated judgments with decisions: [is_b2b (noul), status (choice),
  icp_fit (0-3 score), evidence_sufficiency (0-3 score)].
- Route in code: auto-pass when top probability >= 0.85 and evidence_sufficiency >= 2.0,
  auto-reject <= 0.15, and send refusals or mid-band cases to human review.

Verify routing and refusal handling with offline unit tests first. Ask before
making live API calls (stating expected spend).
```

### Audit an existing Exa Search or MCP setup for Decisions & cost traps

```text
Use the exa-decision skill to audit how [repository/path] calls Exa Search or
Exa MCP. Check for bare MCP URLs missing web_search_advanced_exa, accidental
billable agent_run exposure, missing decisionPrompt domain pinning, overly large
highlight payloads, or unguarded choice ties/refusals. Keep this pass read-only.
```

## Origin and license

Authored and maintained by Yusuf Goolamabbas as part of [Curated Skills](../../README.md), grounded in Exa's official [Decisions](https://exa.ai/docs/search/decisions) and [MCP](https://exa.ai/docs/reference/exa-mcp) documentation, live 9 December 2026 verification runs, and operational notes from [Separate Intelligence & Search](https://goolamabbas.github.io/separate-intelligence-and-search/) and [multi-provider-research](https://github.com/goolamabbas/multi-provider-research). Independent practical guide, not an official Exa or TypeSafe publication.

[MIT](LICENSE). Keep the license notice with copies of this skill.

[Read the agent instructions (SKILL.md)](../../skills/exa-decision/SKILL.md) · [REST & MCP baseline](../../skills/exa-decision/references/api-and-mcp-snapshot.md) · [Thresholding & evaluation](../../skills/exa-decision/references/evaluation-and-thresholding.md) · [Back to all skills](../../README.md)
