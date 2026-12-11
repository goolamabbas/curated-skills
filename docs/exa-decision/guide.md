# Exa Decisions

Web search that does not just return links and snippets—it answers up to **100 typed yes/no, choice, and rubric questions** over the pages it finds, reports how confident the evidence is, and flags when the web does not have enough to decide, all in one search call at **`$0` extra charge** beyond standard Exa Search pricing.

Unlike standalone decision APIs (such as Perplexity or Gemini Decisions) where you already hold the document, ticket, or image, Exa Decisions runs directly inside live filtered web search. Traditional agentic search fetches web pages, dumps raw snippets into a general chat model, burns tokens and latency, and hopes the model notices when sources are thin or conflicting. Exa Decisions splits the job into **Retrieve → Judge → Act**: **Exa** retrieves and filters live web pages (`domain`, `date`, `category`, `maxAgeHours`), an embedded **decision model** (TypeSafe's Jev) scores your questions into calibrated probabilities or explicit refusals, and **your AI assistant or code** acts on high-confidence answers, discards clear fails, and re-searches or escalates the uncertain middle band.

You can use it two ways: **everyday AI users** ask in plain English inside Claude, ChatGPT, Codex, or OpenCode via hosted Exa MCP with zero JSON required; **builders** call `POST https://api.exa.ai/search` directly and can combine calibrated judgments with exact extracted facts (names, URLs, dates) in one `$0.007` Auto search. Covers Exa Decisions on REST and hosted Exa MCP, checked **9 December 2026**, with live recorded runs in [`examples/exa-decision-smoke/smoke-results.json`](https://github.com/goolamabbas/curated-skills/blob/main/examples/exa-decision-smoke/smoke-results.json) (not a benchmark).

**Scope & companion guides:** This guide is unabashedly focused on building with **Exa Decisions** (search that judges what it finds). For neutral comparisons across five search providers plus X—and multi-provider research routing—see [Separate Intelligence & Search](https://goolamabbas.github.io/separate-intelligence-and-search/) and [multi-provider-research](https://github.com/goolamabbas/multi-provider-research).

## Five classes of questions this unlocks

The shift is moving from *"tell me about X"* to *"given live web evidence, score or verify X—and tell me whether the sources are actually strong enough to act on"*:

1. **Self-checking research loops:** *"How completely do these retrieved pages actually answer my question (0–3)?"* — automatically widen domains, adjust date filters, or re-search when evidence is thin instead of letting your AI bluff through weak snippets.
2. **Hidden-catch, policy & risk verification:** *"Does this travel, license, or tax rule have an exception that changes my decision?"* or *"Is there any public litigation or regulatory enforcement in the last 3 years?"*
3. **Threshold-gated shortlist screening:** *"Screen these five tools or vendors on live specs and active maintenance; pass clear matches, rule out clear fails, and flag the uncertain middle band instead of burying me in 20 links."*
4. **Entity status & change checks:** *"Is this company still operating independently, acquired, or shut down?"* or *"Does it sell mainly to businesses rather than consumers?"*
5. **Qualification & fit scoring at scale:** *"How strongly does each account fit our developer-infrastructure ICP (0–3)?"* — score up to 100 typed criteria per entity in one `$0.007` search call.

**Why Exa's MCP integration is distinct right now:** Over hosted MCP today, Exa is the only search provider embedding calibrated `noul`/`choice`/`score` judgments plus automatic `refusal` directly inside filtered web Search (`web_search_advanced_exa` with domain, date, category, and freshness filters at `$0` extra over Search). By comparison, Perplexity Context `criteria` scores 1–5 yes/no checks over URLs you already know, and Parallel `web_decisions` runs as a separate standalone decision call rather than coupled to filtered Search or `outputSchema`.

## Try it in 2 minutes: plain-English MCP vs. direct API

### Option A: Plain-English hosted MCP (Claude, ChatGPT, Codex, OpenCode — zero JSON)

Wire the **scoped** hosted Exa MCP URL so you get filters and Decisions without enabling billable Agent tools:

```bash
https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa
```

- **Avoid the bare URL and 1-click directory trap:** Bare `https://mcp.exa.ai/mcp` exposes only `web_search_exa` and `web_fetch_exa` (**no `decisions`**). Signed-in 1-click Claude/ChatGPT directory connectors also omit `web_search_advanced_exa` while turning on billable **`agent_run`** by default. Append `&login` to the scoped URL above for OAuth + `$10/month` free credits (add `,agent_tools&login` only if you intentionally want Agent).
- **Ask in plain English:** You never have to write JSON or `snake_case` keys in chat. Ask *"Screen these four open-source tools for permissive licenses and active maintenance; pass clear matches, rule out clear fails, and flag anything uncertain"* and let your assistant populate `decisions` on `web_search_advanced_exa` (with `highlightsMaxCharacters: 250` to keep context compact—our live Playwright check returned all 3 scores plus highlights in **`5,747` bytes**).

### Option B: Direct REST API (`decisions` + `outputSchema` in one `$0.007` call)

In code, put exact extracted facts (names, URLs, dates, dollar amounts, with per-field grounding citations) in **`outputSchema`**, and put routable judgments in **`decisions`**. Both run together in one `POST https://api.exa.ai/search` (`type: "auto"`) call at **`$0` extra** beyond standard Search pricing (`Lite` `$4/1k`, `Auto` `$7/1k`, `Deep` metered; free Starter accounts include **$10/month recurring credits + $10 bonus**, no card).

Recorded live response for Supabase (`https://supabase.com`) on **9 December 2026** (`2,498 ms`, `8,979` bytes total, **`costDollars.total = $0.007`**; excerpt below with `results` and `grounding` omitted; [full artifact](https://github.com/goolamabbas/curated-skills/blob/main/examples/exa-decision-smoke/smoke-results.json)):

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

<details>
<summary>Inspect &amp; copy the full dual-request curl (Supabase, $0.007 live run)</summary>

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

## Live smoke checks and four engineering rules

| Live check (9 December 2026) | Surface & cost | Key live output | Lesson |
| --- | --- | --- | --- |
| **Dual extraction + judgment** (`Supabase`) | REST `POST /search` (`auto`, `$0.007`, `2.50 s`, `9.0 KB`) | `output`: Supabase / Postgres / URL + citations; `is_open_source = 1`, `operating = 1`, `fit = 3.0`, `evidence_sufficiency = 2.9` | Combine `outputSchema` (exact facts) + `decisions` (routable scores) in one `$0.007` call. |
| **Nonexistent entity** (`Zelquor Photonics`) | REST `POST /search` (`auto`, `$0.007`, `1.20 s`, `5.3 KB`) | `raised_series_c = 0.495`, `status = operating` (`0.3333` 3-way tie, `conf = 0.3333`), **`evidence_sufficiency = 0.02`** (`level 0: 0.98`) | Never trust `choice` without gating on both top probability (`>= 0.85`) and `evidence_sufficiency`. |
| **Compact MCP shortlist** (`microsoft/playwright`) | Hosted MCP `web_search_advanced_exa` (`highlightsMaxCharacters: 250`, **`5.7 KB`**) | `permissive_license = 1`, `maintenance_status = active (1.0)`, `evidence_sufficiency = 2.97` | Capping highlight length keeps agent context compact without hurting scores. |

### Four engineering rules that prevent silent bugs

1. **Name the exact domain in `decisionPrompt`:** Always pin the target website (e.g., `https://supabase.com`) so similarly named companies cannot pollute judgments. (`systemPrompt` does not affect decisions.)
2. **Gate on `evidence_sufficiency` and handle `refusal`:** Add a 0–3 `evidence_sufficiency` score instead of an `"unknown"` choice option, check `answer.type === "refusal"`, and require both high top probability (`>= 0.85`) and adequate evidence (`>= 2.0`) before auto-passing—or trigger a wider re-search when sufficiency is low.
3. **Know Exa's `confidence` scale:** Live runs returned raw top probability (`0.3333` on a 3-way tie), so a low cutoff like `confidence > 0.30` will not filter out uniform ties.
4. **Respect `lite`, compliance, and region gates:** Use `type: "auto"` with `maxAgeHours: 0` for fresh reads (`lite` is cache-only and rejects `maxAgeHours`/`subpages`). Exa Decisions works with Zero Data Retention (ZDR), but is currently **not** supported under HIPAA (`400 INVALID_REQUEST_BODY`) or on Exa's EU region endpoint (`400 FEATURE_UNAVAILABLE_IN_REGION`).

## Choosing across all four decision surfaces

| Surface | Input strength | Pricing & key extra |
| --- | --- | --- |
| **Exa Decisions** *(this guide)* | Live filtered web search (`domain`, `date`, `category`, `maxAgeHours`, up to 20 pages) + up to 100 Jev questions | **`$0` extra** over Search (`$4–$7/1k` for up to 10 results; extra results billed at Search rates; `$10/mo` free credits); pairs with `outputSchema`; automatic `refusal` |
| [**Perplexity Decisions**](../pplx-decision/guide.md) | Supplied text/images + optional `mode: "web_grounding"` + `locate` text spans | `$0.01–$0.02/M` input tokens (`$0` output); 256K context |
| [**Gemini Decisions**](../gemini-decision/guide.md) | Native **text, images, audio, video, and PDFs** + up to 1,000 isolated questions | `$0.10/M` input tokens (`$0` output) + free AI Studio tier; zero ASR/OCR fees |
| **TypeSafe/Jev (direct)** | Supplied text/images + independent parallel fan-out + `Box` image detection | `$0.042/M` input tokens (`$0` output); explicit versioned serving IDs |

Read the full side-by-side comparison in [Choose between Perplexity, TypeSafe/Jev, Gemini, and Exa](../pplx-decision/model-comparison.md).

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

Paste one of these prompts into your coding agent or chat assistant (replace bracketed placeholders before sending):

### Screen a shortlist from live web evidence (plain English for MCP/chat)

```text
Use the exa-decision skill to screen [4 companies, tools, or policies] against
these requirements: [list your 2-3 must-haves in plain English].
Pass clear high-confidence matches, rule out clear fails, flag anything
uncertain or thinly documented, and cite the exact official URLs behind each call.
```

### Run a self-checking policy or risk lookup (re-search when evidence is thin)

```text
Use the exa-decision skill to check [rule, policy exception, or vendor compliance
question] using live official sources. Score how completely the retrieved pages
actually answer the question; if evidence sufficiency is low or uncertain, widen
the query or domains once before reporting what is confirmed versus unsettled.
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
  auto-reject on noul <= 0.15 or a disqualifying choice/score >= 0.85 (with evidence_sufficiency >= 2.0),
  and send refusals or mid-band cases to human review.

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

[MIT](../../skills/exa-decision/LICENSE). Keep the license notice with copies of this skill.

[Read the agent instructions (SKILL.md)](../../skills/exa-decision/SKILL.md) · [REST & MCP baseline](../../skills/exa-decision/references/api-and-mcp-snapshot.md) · [Thresholding & evaluation](../../skills/exa-decision/references/evaluation-and-thresholding.md) · [Back to all skills](../../README.md)
