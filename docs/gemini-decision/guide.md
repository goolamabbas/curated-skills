# Gemini Decisions

Build applications that make fast, calibrated yes/no, multiple-choice, and rubric-scoring decisions directly across **text, images, audio, video, and PDFs** in a single pass—with zero output tokens and no separate OCR or speech-transcription step.

Covers Google's Gemini Decisions API (**`gemini-decision-1`**, `v1beta`), checked **8 December 2026**. All four multimodal examples and the cross-provider ticket checks below come from live calls recorded in [`examples/gemini-decision-smoke/smoke-results.json`](https://github.com/goolamabbas/curated-skills/blob/main/examples/gemini-decision-smoke/smoke-results.json) (small smoke checks, not a benchmark); the minimal single-question starter `curl` below was run live on 8 December 2026 outside that batch and is included in [`scripts/run-gemini-smoke.mjs`](https://github.com/goolamabbas/curated-skills/blob/main/scripts/run-gemini-smoke.mjs) for future re-runs. Independent guide authored by Yusuf Goolamabbas ([origin and license](#origin-and-license)).

## Why Gemini Decision 1 stands out

Like [Perplexity Decisions](../pplx-decision/guide.md) and TypeSafe/Jev, Gemini Decision 1 replaces fragile prompt-and-parse loops with typed probabilities (`noul`, `choice`, `score`). Its unique strength is **native full multimodality**: one forward pass can score up to **1,000 isolated questions** over shared **text, images, audio, video, and PDFs** (up to 262,144 tokens) at **$0.10 per 1M input tokens** and **$0 output tokens**, with a no-cost prototyping tier in [Google AI Studio](https://aistudio.google.com/api-keys).

### Your first request and response

Run one yes/no (`noul`) call against `POST https://generativelanguage.googleapis.com/v1beta/decisions` with your `GEMINI_API_KEY`:

```bash
curl https://generativelanguage.googleapis.com/v1beta/decisions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-decision-1",
    "input": "The blue mug I ordered on Monday arrived cracked on Wednesday.",
    "questions": {
      "is_damaged": {
        "type": "noul",
        "instructions": "Did the item arrive damaged?"
      }
    }
  }'
```

Live response from `gemini-decision-1` (`100` text input tokens, `0` output tokens, `568 ms`; run on 8 December 2026 outside the 12-record multimodal fixture batch):

```json
{
  "answers": {
    "is_damaged": {"type": "noul", "noul": 0.99, "confidence": 0.99}
  },
  "usage": {
    "total_tokens": 100,
    "total_input_tokens": 100,
    "input_tokens_by_modality": [{"modality": "text", "tokens": 100}],
    "total_output_tokens": 0
  }
}
```

Notice two Gemini-specific details immediately: the context field is **`input`** (not `state`), and **`noul` returns `confidence`** while clamping probabilities to **`0.01`–`0.99`** (so never write a threshold `> 0.99`).

## Install this skill

- **Any coding agent or app with local file access** (Claude Code, Codex, OpenCode, Command Code, ChatGPT Desktop, Cursor, Droid, etc.): Paste this prompt (omit `for all my projects` if you only want it inside one repository):

```text
Install the gemini-decision skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

- **Claude Web, Desktop, or Cowork ZIP upload:** First turn on **Settings → Capabilities → Create and edit files** (or organization settings on Team/Enterprise plans), download [`gemini-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/gemini-decision.zip), and upload it in **Customize → Skills → + Create skill → Upload a skill** if you want to explore designs or draft standalone code without local repository access. To inspect or edit an existing codebase, use a coding agent with local file access above.

<details>
<summary>Manual folder copy & CLI options</summary>

- **Command Code CLI:** `cmd skills add goolamabbas/curated-skills --skill gemini-decision --global` (installs directly from the repository rather than the checksummed release ZIP).
- **Manual folder install:** Unzip [`gemini-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/gemini-decision.zip) and copy the entire `gemini-decision/` folder (`SKILL.md`, `README.md`, `LICENSE`, `references/`, and `agents/`) into your app's skills folder: `~/.claude/skills/` (Claude Code), `~/.agents/skills/` (Codex / ChatGPT Desktop), `~/.config/opencode/skills/` (OpenCode), or `~/.commandcode/skills/` (Command Code).
- **Verify it loaded:** In a fresh chat, ask: *"Find the installed gemini-decision skill, read its instructions, and tell me which file you loaded. Do not change any files."*

</details>

See the [full installation guide](../../README.md#installation) for checksums and troubleshooting. Installing the skill installs no packages or credentials; live calls use your own `GEMINI_API_KEY`.

## Four live multimodal examples

Every example below ran live against `gemini-decision-1` on **8 December 2026** using self-generated MIT-licensed fixtures committed in [`examples/gemini-decision-smoke/`](https://github.com/goolamabbas/curated-skills/tree/main/examples/gemini-decision-smoke) (plus Google's public `ForBiggerBlazes.mp4` clip for video).

### 1. PDF invoice triage (`application/pdf` — layout + watermark)

A 1-page A4 vendor invoice ([`invoice-draft.pdf`](../../examples/gemini-decision-smoke/invoice-draft.pdf), `214 KB`) has a blank PO field (`Pending`) and a diagonal red **`DRAFT — DO NOT PAY`** watermark across the page. Four questions (`has_po_number`, `is_draft`, `expense_category`, `payment_readiness`) ran in one pass at both `low` and `medium` resolution:

| Resolution | Tokens (`input_tokens_by_modality`) | Latency | Live outputs |
| --- | --- | :---: | --- |
| `low` | `737` text + **`266` image** (`1,003` total) | `792 ms` | `has_po = 0.042`, `is_draft = 0.951`, `cloud_infrastructure (0.990)`, `payment_readiness = 0.029` (Hold, conf `0.974`) |
| `medium` | `737` text + **`532` image** (`1,269` total) | `662 ms` | `has_po = 0.028`, `is_draft = 0.957`, `cloud_infrastructure (0.996)`, `payment_readiness = 0.028` (Hold, conf `0.974`) |

**Takeaway:** `resolution: "low"` cut PDF page-image tokens in half (`266` vs. `532`) while catching the watermark, missing PO number, and expense category with nearly identical probabilities. Keep default page images enabled whenever stamps, checkboxes, or visual layout cues matter; use `processing.page_options` to restrict layers or page ranges on long PDFs.

### 2. Customer return photo + order JSON (`image/jpeg` + `text`)

Pairing a customer photo ([`return-mug.jpg`](../../examples/gemini-decision-smoke/return-mug.jpg), showing a cracked cobalt-blue ceramic mug beside an intact cardboard box) with serialized order JSON (`price_usd: 24`, `days_since_delivery: 2`, `customer_tier: "Gold"`):

![Customer return photo showing a cracked blue ceramic mug next to an intact cardboard shipping box](../../examples/gemini-decision-smoke/return-mug.jpg)

```python
import base64, json
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})
order_meta = json.dumps({
    "order_id": "ORD-8821", "item": "Cobalt Ceramic Mug (12 oz)",
    "price_usd": 24, "customer_tier": "Gold", "days_since_delivery": 2,
})
with open("return-mug.jpg", "rb") as f:
    img_b64 = base64.b64encode(f.read()).decode("utf-8")

result = client.decisions.create(
    model="gemini-decision-1",
    input=[
        {"type": "text", "text": f'Order metadata: {order_meta}\nCustomer note: "Arrived cracked right out of the box."\n'},
        {"type": "image", "data": img_b64, "mime_type": "image/jpeg", "resolution": "low"},
    ],
    questions={
        "visible_product_damage": {
            "type": "noul",
            "instructions": "Does the photo show physical damage to the ceramic mug itself? Ignore the shipping box.",
            "criteria": {
                "true_description": "A visible crack, chip, shatter, or structural break on the mug.",
                "false_description": "The mug appears intact with no visible damage.",
            },
        },
        "shipping_box_damaged": {
            "type": "noul",
            "instructions": "Does the cardboard shipping box itself look crushed, torn, or visibly damaged?",
        },
        "resolution_action": {
            "type": "choice",
            "instructions": "Which support resolution fits the photo and order metadata?",
            "criteria": {
                "instant_replacement": "Low-cost item (<$50) with clear visible product damage within 14 days of delivery.",
                "carrier_claim_review": "Severe shipping-box crushing requiring carrier damage documentation.",
                "request_clearer_photo": "Damage cannot be verified from the photo.",
                "human_escalation": "",
            },
        },
        "damage_severity": {
            "type": "score",
            "instructions": "Rate the severity of damage to the mug.",
            "criteria": [
                "No visible damage.",
                "Minor cosmetic scuff only; still usable.",
                "Cracked, chipped, or unsafe to use.",
            ],
        },
    },
)
```

| Resolution | Tokens (`input_tokens_by_modality`) | Latency | Live outputs |
| --- | --- | :---: | --- |
| `low` | `448` text + **`266` image** (`714` total) | `778 ms` | `visible_product_damage = 0.965`, `shipping_box_damaged = 0.058`, `instant_replacement (0.973)`, `severity = 1.990` (conf `0.990`) |
| `medium` | `448` text + **`540` image** (`988` total) | `768 ms` | `visible_product_damage = 0.945`, `shipping_box_damaged = 0.069`, `instant_replacement (0.960)`, `severity = 1.991` (conf `0.992`) |

**Takeaway:** At `low` resolution (`266` image tokens), the model separated the cracked mug (`0.965`) from the intact shipping box (`0.058`) and routed cleanly to `instant_replacement`.

### 3. Raw voicemail audio triage (`audio/m4a` — zero transcription step)

Two short spoken voicemails (`76 KB` each) sent directly as `audio/m4a` without running Whisper or any speech-to-text pipeline:

- Routine invoice callback: [`voicemail-routine.m4a`](../../examples/gemini-decision-smoke/voicemail-routine.m4a)
- Urgent double charge + account lockout before a 2 PM demo: [`voicemail-urgent.m4a`](../../examples/gemini-decision-smoke/voicemail-urgent.m4a)

| Audio clip | Tokens (`input_tokens_by_modality`) | Latency | Live outputs |
| --- | --- | :---: | --- |
| `voicemail-routine.m4a` | `309` text + **`367` audio** (`676` total) | `635 ms` | `requires_immediate_escalation = 0.055`, `department = billing (0.987)`, `caller_urgency = 0.234` (conf `0.784`) |
| `voicemail-urgent.m4a` | `309` text + **`367` audio** (`676` total) | `657 ms` | `requires_immediate_escalation = 0.970`, `department = billing_and_access (0.949)`, `caller_urgency = 1.944` (conf `0.946`) |

### 4. Video clip check (`video/mp4` via public HTTPS URI)

Passing Google's public sample clip (`https://storage.googleapis.com/generativeai-downloads/videos/ForBiggerBlazes.mp4`, `resolution: "low"`) returned in `2,628 ms` (`307` text + `990` image + `525` audio = `1,822` tokens): `shows_fire = 0.907`, `content_style = promotional_ad (0.986)`, `visual_intensity = 1.802` (conf `0.830`). Notice that video frames bill as `image` tokens and the audio track bills as `audio` tokens.

## Schema & confidence gotchas to remember

1. **`input`, not `state` (and explicit separators):** Pass a string, a `Content` block, or `Content[]`. Serialize JSON objects/arrays with `json.dumps` / `JSON.stringify`, and add `\n` or spaces between adjacent text blocks because the API concatenates them with no separator.
2. **`noul` bounds and criteria keys:** `noul` probabilities always stay between **`0.01` and `0.99`**, and optional criteria keys are **`true_description`** and **`false_description`** (not `"true"` / `"false"`).
3. **`choice` sorts keys alphabetically:** Option keys sort in UTF-8 byte order before evaluation—making `choice` immune to JSON key-order bias (verified bit-identical across all 3 permutations in our live check), but putting `"none_of_the_above"` ahead of `"shipping"` or `"technical"`. Use `"other"` for a catch-all, and `""` (not `null`) for self-explanatory keys.
4. **Confidence differs across providers:** Gemini sets `confidence` to the raw top-outcome probability (`max(probabilities)`, or `max(noul, 1 - noul)` on `noul`). That differs from both Perplexity and TypeSafe/Jev—never copy cutoffs across providers without re-tuning.
5. **Fail closed on safety blocks:** Input safety filters return HTTP `400` (`safety`, `image_safety`, `content_blocked`, etc.) instead of `answers`. Route blocked or missing answers to human review—never coerce them to `0`.
6. **Current API limitations (`v1beta`):** Media is not allowed inside `instructions`; YouTube URLs, `gs://` URIs, context caching, and the Batch API are not supported.

## How Gemini compares across all four decision surfaces

Gemini Decision 1, Perplexity Decisions (`v1.3`), TypeSafe/Jev (`1.14`), and Exa Decisions share the same `instructions` vs. `criteria` design pattern (`noul`, `choice`, `score`), with different strengths:

- Choose **Gemini Decision 1 (`$0.10/M`)** when your inputs include **audio, video, or PDFs**, when you want up to **1,000 strictly isolated questions** in one pass, or when you want a **no-cost prototyping tier** in Google AI Studio.
- Choose **Perplexity Standard/Flash (`$0.02/$0.01/M`)** for lower-cost text/image routing, built-in `mode: "web_grounding"`, or `locate` text-span extraction.
- Choose **TypeSafe/Jev (`$0.042/M`)** for independent parallel text/image evaluation with explicit versioned serving IDs in every response or `Box` image-region detection.
- Choose [**Exa Decisions**](../exa-decision/guide.md) (`$0` extra over Search) when judgments must run directly over **live filtered web search** (`includeDomains`, `date`, `category`, `outputSchema`, automatic `refusal`).

Read the full side-by-side comparison across all four surfaces in [Choose between Perplexity, TypeSafe/Jev, Gemini, and Exa](../pplx-decision/model-comparison.md) and the [3-ticket worked example](../pplx-decision/worked-example.md).

## Copyable examples

Paste one of these prompts into your coding agent with your repository open. Replace bracketed placeholders before sending.

### Build a multimodal intake prototype

```text
Use the gemini-decision skill to build a small multimodal triage demo in a new
folder called gemini-intake-demo. Recommend a simple Python or TypeScript stack
using google-genai (>= 3.2, api_version="v1beta") or @google/genai (apiVersion: "v1beta").

Inputs: [e.g., vendor invoice PDFs or customer return photos + order JSON or support voicemails].
Questions:
1. [yes/no gate (noul) using true_description/false_description]
2. [routing category (choice) with an explicit "other" catch-all]
3. [ordered urgency/severity rubric (score, 0-2)]

Start image/PDF/video blocks at resolution="low", log usage.input_tokens_by_modality,
store raw probabilities alongside verdicts, and route HTTP 400 safety blocks or
low-confidence answers to human review. Verify all routing and error paths with
offline unit tests first. Ask before making any live API call (stating expected spend).
```

### Assess an existing project for multimodal decisions

```text
Use the gemini-decision skill to inspect [repository/path] and identify where
Gemini Decision 1 could replace brittle generative prompt parsing or multi-step
OCR/transcription pipelines for [goal].

Keep this pass read-only: list the concrete input modalities, proposed questions,
resolution settings, action rules in code, and simpler alternatives. Do not edit
files or make live API calls.
```

### Evaluate `low` vs. `medium` resolution and thresholds

```text
Use the gemini-decision skill to design an evaluation plan comparing
resolution="low" vs. "medium" (and content_layers if using PDFs) on my labelled
[modality] dataset for [workflow].

Keep development tuning cases separate from held-out test cases, track
usage.input_tokens_by_modality, missed escalations, wrong auto-routes, and
safety-block rate, and check whether thresholds stay strictly inside 0.01-0.99
for noul. Do not run live calls until I confirm the budget.
```

## Origin and license

Authored and maintained by Yusuf Goolamabbas as part of [Curated Skills](../../README.md), grounded in Google's official [Gemini Decisions API documentation](https://aistudio.google.com/docs/decisions-api) and live multimodal verification runs. Independent practical guide, not an official Google publication.

[MIT](../../skills/gemini-decision/LICENSE). Keep the license notice with copies of this skill.

[Read the agent instructions (SKILL.md)](../../skills/gemini-decision/SKILL.md) · [API baseline snapshot](../../skills/gemini-decision/references/api-snapshot.md) · [Multimodal & evaluation guide](../../skills/gemini-decision/references/multimodal-and-evaluation.md) · [Back to all skills](../../README.md)
