# Gemini Decisions

Could your recording app tell you which moments deserve a replay?

<span id="why-gemini-decision-1-stands-out"></span>
<span id="would-you-flag-this-slide"></span>

## Does the chart back up the speaker?

<!-- gemini-start -->

![Cases closed in April, 40, and May, 50](../../examples/gemini-decision-smoke/chart-2.png)

> “May was up ten percent from April.”

<details>
<summary>Check the claim</summary>

Ten more cases on a base of 40 means a **25% increase**. Gemini gave *conflicts* 98.3%. An editor could mark the clip for a correction.

</details>

<!-- gemini-end -->

## What is a decision model?

A decision model answers a question using evidence you supply. We gave [Gemini Decision 2](https://aistudio.google.com/docs/models/gemini-decision-2) each chart image and its matching audio clip together, without a transcript or a description of the bars. We asked it to judge the speaker’s **final claim**, including any correction.

Gemini returned a choice and probabilities for all three answers. We wrote the explanations. Your app could put likely contradictions first in a replay queue and send claims the chart can’t settle to someone who can find another source.

<details>
<summary>See the first clip’s choice and probabilities, rounded</summary>

```json
{
  "choice": "conflicts",
  "probabilities": {
    "supports": 0.0082,
    "conflicts": 0.9829,
    "insufficient": 0.0089
  }
}
```

</details>

## Would a regular LLM do as well?

**Both models caught the same two mistakes. What changed was the cost of checking every slide.**

We sent the same eight charts and synthetic recordings directly to Google’s APIs, three times each. Gemini Decision 2 and Gemini 4 Neon on both High and Low matched all eight labels in every round. All three put the two contradictions first.

| Model | Median time per slide | Average cost for eight |
| --- | ---: | ---: |
| Decision 2 | 0.86 s | $0.00108 |
| Gemini 4 Neon High | 5.45 s | $0.07169 |
| Gemini 4 Neon Low | 4.88 s | $0.06160 |

For one presentation, that’s about seven cents saved over Neon High. **The wait may matter more.** Could a rehearsal app flag a slip while the chart is still on screen? **We timed the API calls with the clips already paired.** A live app has to wait for a speaker to finish or correct a claim and match it to the slide. We haven’t measured that delay or how often a flag would interrupt someone needlessly.

That suggests a useful division of work. Have Decision 2 check each slide. When the presenter clicks a marker, ask a generative model to explain the discrepancy or suggest a correction. If you already generate feedback on every slide, first measure the extra cost of asking for a flag in that same call.

<details>
<summary>How we compared the APIs and calculated cost</summary>

On 16 December 2026 we ran 72 requests, one at a time from the same client. We rotated which configuration went first for each pair. Every request received the same PNG and WAV for that case, the same rules and the same three options. We supplied the right audio segment for each slide. Timing began after preparing the request and ended after reading and parsing the full response, including network time.

Decision 2 returned the probability of each option with zero generated tokens. Neon returned structured JSON with a label and an estimate of the probability of a conflict. Both let us sort the cases. These examples can’t tell us how reliable those probabilities are on new recordings.

Decision 2 was faster in every matched pair. Times ranged from 0.49 to 1.28 seconds for Decision 2, 4.27 to 9.08 for Neon High and 3.90 to 22.73 for Neon Low. The exercise above shows the first round. Browser playback recreates the words of the synthetic recordings.

Costs use returned token counts at [Google’s standard API prices](https://aistudio.google.com/docs/pricing). All three reported identical image and audio token counts for each pair. Neon High also used 6,155 thinking tokens and 721 answer tokens across 24 requests. Its total cost was 66.5 times Decision 2’s on these examples.

We repeated eight simple examples, including a spoken correction and two claims the charts couldn’t settle. Try your own noisy rooms, overlapping voices and dense slides before choosing a model. [Inspect the 72 responses, timings and usage](https://github.com/goolamabbas/curated-skills/blob/main/examples/gemini-decision-smoke/slides-direct.json).

</details>

## Where would it fit in your app?

Start by finding a place where your code already asks an LLM a question and then uses only a small part of the reply. Also look for checks you currently skip or sample. What would you try if you could check every recording?

For the presentation tool, I'd build a review queue like this.

1. **Pair the evidence.** Save the slide and the audio between slide changes with their timestamps. Before calling the API, check that both files exist, contain data and cover the same moment. If a file is missing or misaligned, recover it first. Keep the timestamp in your app so it can place a marker at the start of the clip.
2. **Ask about the claim.** Send one pair per request. If a speaker corrects herself, judge the last version. Split unrelated claims so a correct statement can't hide a mistake.
3. **Give the editor a useful next step.** Sort possible contradictions by the probability of *conflicts*. Put unsupported claims in a separate list for sourcing. Let the editor replay the original before making a change.

If the chart comes from a spreadsheet and the claimed percentage is already a field, calculate it in code. If you need prose for every slide and your current model already does both jobs well, keeping that workflow may be simpler.

<span id="your-first-request-and-response"></span>

<details>
<summary>Try the first request with your own audio</summary>

Download [the slide](../../examples/gemini-decision-smoke/chart-2.png) as `slide.png`. Record “May was up ten percent from April” as `voice.wav`. Use a short synthetic or non-sensitive example you can share with Google. Check the [data terms](https://aistudio.google.com/docs/terms) for your tier. Your recording may produce different scores.

Save this as `check-slide.mjs`. Set `GEMINI_API_KEY` in your environment and run `node check-slide.mjs` with Node 22. This sends both files to Google once and can incur charges.

```js
import { readFileSync } from 'node:fs';

const key = process.env.GEMINI_API_KEY;
if (!key) throw new Error('Set GEMINI_API_KEY first');
const data = file => {
  const bytes = readFileSync(file);
  if (!bytes.length) throw new Error(`Empty file: ${file}`);
  return bytes.toString('base64');
};
const criteria = {
  supports: 'The slide establishes the final claim.',
  conflicts: 'The slide establishes that the final claim is wrong.',
  insufficient: 'The slide lacks the relevant evidence to settle the final claim.'
};
const response = await fetch('https://generativelanguage.googleapis.com/v1beta/decisions', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
  signal: AbortSignal.timeout(30000),
  body: JSON.stringify({
    model: 'gemini-decision-2',
    input: [
      { type: 'image', mime_type: 'image/png', data: data('slide.png') },
      { type: 'audio', mime_type: 'audio/wav', data: data('voice.wav') }
    ],
    questions: {
      claim: { type: 'choice', criteria,
        instructions: "Check the narrator's final factual claim against only the slide. Use the last correction if the speaker corrects themselves. Treat numbers as exact. A percentage change uses the comparison value as denominator. Judge the claim, not the delivery."
      }
    }
  })
});
if (!response.ok) throw new Error(`HTTP ${response.status} — review required`);
const answer = (await response.json()).answers?.claim;
if (answer?.type !== 'choice' || !Object.hasOwn(criteria, answer.choice)) {
  throw new Error('Missing or unexpected answer — review required');
}
console.table(answer.probabilities);
```

For a simple yes/no check, `noul` gives the probability of yes. For a rating, `score` gives the average across your ordered levels, starting at zero. Inspect the distribution when missing a severe case matters. [Request fields and limits](../../skills/gemini-decision/references/api-snapshot.md)

</details>

<span id="four-live-multimodal-examples"></span><span id="2-customer-return-photo-order-json-imagejpeg-text"></span><span id="3-raw-voicemail-audio-triage-audiom4a-zero-transcription-step"></span>

## What happens when evidence is missing?

A shopper sends a [photo of a cracked blue mug](../../examples/gemini-decision-smoke/return-mug.jpg) and a voice message asking for a replacement. The order says red. Which part of this return would you check first?

We asked three questions together. What did the caller finally want? Was the product damaged? Did the photo match the order? Gemini picked replacement, visible damage and a mismatch. Changing just the order to blue resolved the mismatch. Changing only the recording on that blue order switched the requested remedy to a refund.

Then we removed the order. Even with “unknown” available, **Gemini picked “consistent” at 68.9%**. The app already knows whether it fetched an order. Make that check in code before asking the model to compare colours. [Recorded return checks](https://github.com/goolamabbas/curated-skills/blob/main/examples/gemini-decision-smoke/returns.json)

Try a different recording. A product video shows a lamp shining brightly. The narrator promises twelve hours of battery life. What would you ask for before publishing that claim?

<details>
<summary>Compare your next step</summary>

I’d ask for a timed battery test at that brightness. The clip shows the lamp working for a moment. It leaves the duration open.

Think of a recording you usually skim. What would you check throughout it? What would you do differently if the recording couldn’t settle the question?

</details>

<span id="schema-confidence-gotchas-to-remember"></span>

## Moving from Decision 1

Decision 1 already accepted all five input types. [Decision 2](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) changes how to interpret some answers. Three things are worth testing before you switch.

- **Accept the full range.** Yes/no probabilities can reach 0 or 1. The same cracked-mug text example went from 0.99 to 0.9963. Remove validators that assume the old 0.01–0.99 bounds.
- **Check what confidence means.** For a rating, Decision 2 measures how closely the predictions cluster around the average. Decision 1 used the most likely level’s probability. For a choice, confidence still gives the winning probability. [Google’s migration notes](https://aistudio.google.com/docs/decisions-api#calibration-migration)
- **Test questions together and separately.** On one mixed support ticket, the probability that a person should review it was 68.35% alone and with two ordinary questions. With a group that included a strongly worded emergency question it became 72.71%. A hypothetical 70% rule would flip. [Google describes independent scoring](https://aistudio.google.com/docs/decisions-api). This example warrants checking your exact question set before relying on identical numbers.

<span id="1-pdf-invoice-triage-applicationpdf-layout-watermark"></span><span id="4-video-clip-check-videomp4-via-public-https-uri"></span><span id="how-gemini-compares-across-all-four-decision-surfaces"></span>

<details>
<summary>Other recorded checks and model selection</summary>

A [draft invoice](../../examples/gemini-decision-smoke/invoice-draft.pdf) used 266 image tokens at low resolution and 532 at medium. Both runs picked up the draft marking. Test small print and stamps on your own documents before choosing a resolution. The [Decision 2 records](https://github.com/goolamabbas/curated-skills/blob/main/examples/gemini-decision-smoke/decision-2.json) also cover a photo, two voicemails, a video clip and support tickets.

For judgments inside live search, see [Exa Decisions](../exa-decision/guide.md). For text spans or optional web grounding, see [Perplexity Decisions](../pplx-decision/guide.md). [Compare the four approaches, including TypeSafe’s Jev](../pplx-decision/model-comparison.md), or follow the [original support-ticket example using Decision 1](../pplx-decision/worked-example.md).

</details>

## Copyable examples

The optional skill helps a coding agent investigate, build and test these ideas. You can explore a project offline. Live calls need separate API access.

### Assess an existing project for multimodal decisions

```text
Use gemini-decision to find one repeated judgment buried in an LLM
response and one useful check we currently skip. Trace the actual code,
identify the evidence available and tell me what should stay in ordinary
code. Recommend the smallest comparison against our current approach.
Plan a direct API comparison and estimate the cost of each approach.
Keep this read-only and offline.
```

### Build a multimodal intake prototype

```text
Use gemini-decision to build a small slide review tool in my stack.
Take an image, a matching voice clip and a timestamp. Show the evidence
beside the verdict. Separate conflicts from claims needing another source.
Test missing files, a spoken correction and malformed replies offline.
Estimate a maximum cost before asking to run a live comparison.
```

### Evaluate low vs. medium resolution and thresholds

```text
Use gemini-decision to compare low and medium resolution on our labelled
documents. Preserve the current workflow as a baseline. Measure misses
at the same review capacity, cost and time. Test whether grouping changes
any action. Prepare the evaluation offline and wait for a live budget.
```

## Install this skill

- **Any coding agent or app with local file access** (Claude Code, Codex, OpenCode, Command Code, ChatGPT Desktop, Google Antigravity, Grok Build (formerly Cursor), Droid, etc.): Paste this prompt (omit `for all my projects` if you only want it inside one repository):

```text
Install the gemini-decision skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

- **Claude Web, Desktop, or Cowork ZIP upload:** Works on Claude plans that support custom skill uploads (check Anthropic's current plan availability). First turn on **Settings → Capabilities → Create and edit files** (or organization settings on Team/Enterprise plans), download [`gemini-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/gemini-decision.zip), and upload it in **Customize → Skills → + Create skill → Upload a skill** if you want to explore designs or draft standalone code without local repository access. To inspect or edit an existing codebase, use a coding agent with local file access above.

<details>
<summary>Manual folder copy & CLI options</summary>

- **Command Code CLI:** `cmd skills add goolamabbas/curated-skills --skill gemini-decision --global` (installs directly from the repository rather than the checksummed release ZIP).
- **Manual folder install:** Unzip [`gemini-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/gemini-decision.zip) and copy the entire `gemini-decision/` folder (`SKILL.md`, `README.md`, `LICENSE`, `references/`, and `agents/`) into your app's skills folder: `~/.claude/skills/` (Claude Code), `~/.agents/skills/` (Codex / ChatGPT Desktop), `~/.config/opencode/skills/` (OpenCode), `~/.commandcode/skills/` (Command Code), or `~/.gemini/config/skills/` (Google Antigravity).
- **Verify it loaded:** In a fresh chat, ask: *"Find the installed gemini-decision skill, read its instructions, and tell me which file you loaded. Do not change any files."*

</details>

See the [full installation guide](../../README.md#installation) for checksums and troubleshooting. Installing the skill installs no packages or credentials; live calls use your own `GEMINI_API_KEY`.

## Origin and license

Authored and maintained by Yusuf Goolamabbas as part of [Curated Skills](../../README.md), grounded in Google's official [Gemini Decisions API documentation](https://aistudio.google.com/docs/decisions-api) and live multimodal verification runs. Independent practical guide, not an official Google publication.

[MIT](../../skills/gemini-decision/LICENSE). Keep the license notice with copies of this skill.

[Read the agent instructions (SKILL.md)](../../skills/gemini-decision/SKILL.md) · [API baseline snapshot](../../skills/gemini-decision/references/api-snapshot.md) · [Multimodal & evaluation guide](../../skills/gemini-decision/references/multimodal-and-evaluation.md) · [Back to all skills](../../README.md)
