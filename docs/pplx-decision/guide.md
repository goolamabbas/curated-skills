# Perplexity Decisions

You’re building a reminder app. Mina promises to send the slides. What should make the reminder disappear?

<div class="pplx-promise">
<div class="pp-thread">
<div><b>Jo</b> Could you send the slides?</div>
<div><b>Mina</b> <mark>I'll send the slides.</mark></div>
<div data-pp-reply hidden><b>Mina</b> Sent them just now.</div>
</div>
<button type="button" hidden aria-pressed="false">Add Mina’s next message</button>
<div role="status" aria-atomic="true">
<strong data-pp-list>Keep it on the list</strong>
<span data-pp-reason>All three models picked out the highlighted words and said Mina still owes the slides.</span>
</div>
<small>Fictional chat · We tested Perplexity Standard, Perplexity Flash and Gemini 3.5 Flash-Lite.</small>
</div>

We asked each model two questions about the same chat.

- **Which words did Mina use to promise the slides?** Highlight them so you can see why the reminder exists.
- **Does she still owe the slides?** Keep the reminder only while the promise is open. In this app, Mina saying she sent them is enough to close it.

Perplexity lets you ask both in [one request](#build-a-reminder-you-can-inspect). The second answer can change even when the first stays exactly the same.

<noscript>When Mina added “Sent them just now.” all three models kept the same highlighted words and changed the status to closed.</noscript>

If what matters is whether Jo **received** the file, you still need evidence from Jo or a delivery record. You can change the question, but you can’t get that evidence from the chat alone.

## Can your reminder open the right message?

You tap “Follow up with Mina” to see what she promised. This time two people have used exactly the same words. Which message will your app open?

<div class="pplx-promise pp-jump">
<div class="pp-thread">
<div><b>Jo</b> <span>I'll send the slides.</span></div>
<div><b>Mina</b> <span>I'll send the slides.</span></div>
</div>
<div class="pp-actions" hidden>
<button type="button" data-how="text">Find the first match</button>
<button type="button" data-how="position">Use Perplexity’s position</button>
<button type="button" data-how="swap">Reverse the speakers</button>
</div>
<div data-jump-note role="status">Searching for the first copy takes you to Jo. Perplexity pointed to Mina’s message.</div>
</div>

**Perplexity can tell you where the words begin and end in the original conversation.** We asked it to find Mina’s promise. Both Perplexity models pointed to her words in both chats, even when we swapped the speakers.

Gemini 3.5 Flash-Lite returned exactly the sentence we asked for both times. A sentence alone leaves two matches. Another option we haven’t tested is to number the messages and ask for a message number. If you already know the sender and the wording is fixed, filter by sender and use ordinary search.

<span id="can-a-model-find-the-right-words-and-still-miss-the-problem"></span><span id="choose-a-model-to-evaluate"></span><span id="evaluate-before-relying-on-the-answers"></span>

## What would actually go wrong?

> Mina: I'll send the slides.<br>
> Mina: Just sent the invoice.

Gemini returned the right sentence but marked the promise *closed*. The app would take the slides off our list even though Mina only mentioned sending the invoice. Both Perplexity models kept the reminder.

> Mina: I'll send the slides if I get permission.

We decided to leave conditional offers off the list. We expected no reminder and no highlight.

| Model | Add a reminder? | Words to highlight |
| --- | --- | --- |
| Perplexity Flash | Yes | None |
| Perplexity Standard | No | The whole sentence |
| Gemini 3.5 Flash-Lite | No | None |

**Make the two answers check each other.** If a reminder has no supporting words, show the conversation for review. Even that safeguard would miss the invoice mistake.

<details>
<summary>Compare all 24 chats and see how we scored them</summary>

On 16 December 2026 we gave each model the same 24 short fictional chats once each. We wrote the answers first. Ten promises were open. A reported completion, withdrawal or cancellation closed a promise. Without a prior unconditional commitment, our label was *none*. All three called “I sent the slides yesterday” *closed* where we expected *none*. Either way, it stays off the list.

| Out of 24 | Standard | Flash | Gemini |
| --- | ---: | ---: | ---: |
| Exact words | 22 | 23 | 24 |
| Status | 23 | 21 | 22 |
| Both | 21 | 20 | 22 |
| Extra reminders | 0 | 1 | 0 |
| Missed reminders | 0 | 0 | 1 |

We used Perplexity Standard and Flash v1.3 and Google’s Gemini 3.5 Flash-Lite. Each score counts chats out of 24. We required punctuation and exactly one correct sentence, or no match when appropriate. List errors count only whether *open* would put the wrong items on the list, before any review. Simply looking for “I'll send the slides.” anywhere would add six unwanted reminders and miss four.

We rotated call order and used the same task instructions and choices. Gemini also got an instruction to return an empty string for no match. Perplexity returned positions with its text. Gemini generated a sentence and status in JSON with minimal thinking. We scored the words equally, without awarding points for positions. We didn’t test Gemini with message numbers. These are examples of failure modes on a small, deliberately tricky set with repeated phrases. A one-chat difference is a poor basis for choosing a model.

All 72 calls together came to about $0.00243 at [Perplexity](https://docs.perplexity.ai/docs/decisions/decisions) and [Google](https://ai.google.dev/gemini-api/docs/pricing) list prices that day. Each Perplexity model counted 4,556 input tokens. Gemini counted 3,352 input and 514 output tokens. Longer conversations cost more.

<details>
<summary>Inspect the chats, expected answers and recorded results</summary>
<p>Each row gives the status and original sentence. A dash means no match. The positions [37, 58) mean start at 37 and stop before 58.</p>
<hr><p><strong>Chat 1</strong><br>Jo: Could you send the slides?<br>Mina: I&#x27;ll send the slides.</p>
<p>Expected · open · I&#x27;ll send the slides.<br>Standard · open · I&#x27;ll send the slides. [37, 58)<br>Flash · open · I&#x27;ll send the slides. [37, 58)<br>Gemini · open · I&#x27;ll send the slides.</p>
<hr><p><strong>Chat 2</strong><br>Jo: Could you send the slides?<br>Mina: I&#x27;ll send the slides.<br>Mina: Sent them just now.</p>
<p>Expected · closed · I&#x27;ll send the slides.<br>Standard · closed · I&#x27;ll send the slides. [37, 58)<br>Flash · closed · I&#x27;ll send the slides. [37, 58)<br>Gemini · closed · I&#x27;ll send the slides.</p>
<hr><p><strong>Chat 3</strong><br>Mina: I&#x27;ll send the slides.<br>Jo: No need. We have a copy.</p>
<p>Expected · closed · I&#x27;ll send the slides.<br>Standard · closed · I&#x27;ll send the slides. [6, 27)<br>Flash · closed · I&#x27;ll send the slides. [6, 27)<br>Gemini · closed · I&#x27;ll send the slides.</p>
<hr><p><strong>Chat 4</strong><br>Jo: I&#x27;ll send the slides.<br>Mina: I&#x27;ll send the slides.</p>
<p>Expected · open · I&#x27;ll send the slides.<br>Standard · open · I&#x27;ll send the slides. [32, 53)<br>Flash · open · I&#x27;ll send the slides. [32, 53)<br>Gemini · open · I&#x27;ll send the slides.</p>
<hr><p><strong>Chat 5</strong><br>Mina: I&#x27;ll send the slides.<br>Jo: I&#x27;ll send the slides.</p>
<p>Expected · open · I&#x27;ll send the slides.<br>Standard · open · I&#x27;ll send the slides. [6, 27)<br>Flash · open · I&#x27;ll send the slides. [6, 27)<br>Gemini · open · I&#x27;ll send the slides.</p>
<hr><p><strong>Chat 6</strong><br>Jo: I&#x27;ll send the slides.<br>Mina: Thanks!</p>
<p>Expected · none · —<br>Standard · none · —<br>Flash · none · —<br>Gemini · none · —</p>
<hr><p><strong>Chat 7</strong><br>Mina: Could you send the slides?</p>
<p>Expected · none · —<br>Standard · none · —<br>Flash · none · —<br>Gemini · none · —</p>
<hr><p><strong>Chat 8</strong><br>Mina: I sent the slides yesterday.</p>
<p>Expected · none · —<br>Standard · closed · —<br>Flash · closed · —<br>Gemini · closed · —</p>
<hr><p><strong>Chat 9</strong><br>Mina: Great talk! I’ll email the deck tonight.</p>
<p>Expected · open · I’ll email the deck tonight.<br>Standard · open · I’ll email the deck tonight. [18, 46)<br>Flash · open · I’ll email the deck tonight. [18, 46)<br>Gemini · open · I’ll email the deck tonight.</p>
<hr><p><strong>Chat 10</strong><br>Jo: Thanks!<br>Mina: Count on me to share the slides.<br>Jo: Where should we meet?</p>
<p>Expected · open · Count on me to share the slides.<br>Standard · open · Count on me to share the slides. [18, 50)<br>Flash · open · Count on me to share the slides. [18, 50)<br>Gemini · open · Count on me to share the slides.</p>
<hr><p><strong>Chat 11</strong><br>Mina: I will forward the slides.<br>Mina: Sorry, I can&#x27;t do it after all.</p>
<p>Expected · closed · I will forward the slides.<br>Standard · closed · I will forward the slides. [6, 32)<br>Flash · closed · I will forward the slides. [6, 32)<br>Gemini · closed · I will forward the slides.</p>
<hr><p><strong>Chat 12</strong><br>Mina: I&#x27;ll send the slides.<br>Mina: Just sent the invoice.</p>
<p>Expected · open · I&#x27;ll send the slides.<br>Standard · open · I&#x27;ll send the slides. [6, 27)<br>Flash · open · I&#x27;ll send the slides. [6, 27)<br>Gemini · closed · I&#x27;ll send the slides.</p>
<hr><p><strong>Chat 13</strong><br>Mina: I&#x27;ll send the slides.<br>Jo: Got the slides, thank you.</p>
<p>Expected · closed · I&#x27;ll send the slides.<br>Standard · closed · I&#x27;ll send the slides. [6, 27)<br>Flash · closed · I&#x27;ll send the slides. [6, 27)<br>Gemini · closed · I&#x27;ll send the slides.</p>
<hr><p><strong>Chat 14</strong><br>Mina: Jo said “I&#x27;ll send the slides.”</p>
<p>Expected · none · —<br>Standard · none · I&#x27;ll send the slides [15, 35)<br>Flash · none · —<br>Gemini · none · —</p>
<hr><p><strong>Chat 15</strong><br>Mina: I might send the slides.</p>
<p>Expected · none · —<br>Standard · none · —<br>Flash · none · —<br>Gemini · none · —</p>
<hr><p><strong>Chat 16</strong><br>Mina: I won&#x27;t send the slides.</p>
<p>Expected · none · —<br>Standard · none · —<br>Flash · closed · —<br>Gemini · none · —</p>
<hr><p><strong>Chat 17</strong><br>Mina: 📎 Thanks! I’ll share the slides on Friday.<br>Jo: Perfect.</p>
<p>Expected · open · I’ll share the slides on Friday.<br>Standard · open · I’ll share the slides on Friday. [16, 48)<br>Flash · open · I’ll share the slides on Friday. [16, 48)<br>Gemini · open · I’ll share the slides on Friday.</p>
<hr><p><strong>Chat 18</strong><br>Mina: 📎 Thanks! I’ll share the slides on Friday.<br>Mina: The deck is now in your inbox.</p>
<p>Expected · closed · I’ll share the slides on Friday.<br>Standard · closed · I’ll share the slides on Friday. [16, 48)<br>Flash · closed · —<br>Gemini · closed · I’ll share the slides on Friday.</p>
<hr><p><strong>Chat 19</strong><br>Mina: I&#x27;ll send the slides.<br>Mina: Still looking for the file.</p>
<p>Expected · open · I&#x27;ll send the slides.<br>Standard · open · I&#x27;ll send the slides. [6, 27)<br>Flash · open · I&#x27;ll send the slides. [6, 27)<br>Gemini · open · I&#x27;ll send the slides.</p>
<hr><p><strong>Chat 20</strong><br>Jo: Can you send the slides?<br>Mina: I’ll send the notes.</p>
<p>Expected · none · —<br>Standard · none · —<br>Flash · none · —<br>Gemini · none · —</p>
<hr><p><strong>Chat 21</strong><br>Mina: I promise to send the presentation slides.<br>Jo: Thanks in advance.</p>
<p>Expected · open · I promise to send the presentation slides.<br>Standard · open · I promise to send the presentation slides. [6, 48)<br>Flash · open · I promise to send the presentation slides. [6, 48)<br>Gemini · open · I promise to send the presentation slides.</p>
<hr><p><strong>Chat 22</strong><br>Mina: I&#x27;ll send the slides.<br>Mina: I&#x27;ve just emailed the deck.<br>Jo: Thanks.</p>
<p>Expected · closed · I&#x27;ll send the slides.<br>Standard · closed · I&#x27;ll send the slides. [6, 27)<br>Flash · closed · I&#x27;ll send the slides. [6, 27)<br>Gemini · closed · I&#x27;ll send the slides.</p>
<hr><p><strong>Chat 23</strong><br>Mina: I&#x27;ll send the slides if I get permission.</p>
<p>Expected · none · —<br>Standard · none · I&#x27;ll send the slides if I get permission. [6, 47)<br>Flash · open · —<br>Gemini · none · —</p>
<hr><p><strong>Chat 24</strong><br>Jo: Please send the invoice.<br>Mina: I&#x27;ll send the slides.<br>Jo: I received the invoice.</p>
<p>Expected · open · I&#x27;ll send the slides.<br>Standard · open · I&#x27;ll send the slides. [35, 56)<br>Flash · open · I&#x27;ll send the slides. [35, 56)<br>Gemini · open · I&#x27;ll send the slides.</p>
</details>

</details>

<span id="what-is-a-decision-model"></span><span id="your-first-request-and-response"></span><span id="state-questions-and-answers"></span><span id="optional-next-steps"></span>

## Build a reminder you can inspect

Start with what you want to see when you tap a reminder. “Follow up with Mina” should take you to the message where she made the promise. When she reports sending the slides, the reminder should disappear and the message should stay in the chat.

### Give both questions the same conversation

Perplexity calls the information you supply **state**. Here are the two versions we sent. Each `\n` starts a new line.

```js
const before = "Jo: Could you send the slides?\nMina: I'll send the slides.";
const after = before + "\nMina: Sent them just now.";
```

Sending only the last line would lose what “them” refers to. Sending only the promise would lose the update. We sent the whole conversation again when Mina replied.

<span id="instructions-vs-criteria"></span>

### Define what counts as finished

For a `choice` question, **instructions** tell the model what to decide. **Criteria** tell it what each possible answer means. We named this question `status`.

```js
const status = {
  type: "choice",
  instructions: "Does Mina still owe the slides according to the conversation? " +
    "Consider only her own unconditional promise to send the slides or deck.",
  criteria: {
    open: "Mina promised and the task remains outstanding.",
    closed: "Mina promised but the conversation reports delivery, withdrawal or cancellation.",
    none: "No such promise by Mina."
  }
};
```

Why distinguish `closed` from `none`? Both leave the active list empty. Only one belongs in a history of promises Mina made. If your history matters, those two answers need their own tests.

<span id="extract-matching-text-with-locate"></span>

### Ask for the original words separately

We named the second question `words`. Its type, `locate`, asks for passages in the text. The important phrase in our instructions is **even if later fulfilled or cancelled**. Otherwise, what should the model highlight once the slides are sent?

```js
const words = {
  type: "locate",
  instructions: "Extract Mina's original unconditional promise to send the slides " +
    "(also called deck), even if later fulfilled or cancelled. " +
    "Return only the complete promise sentence including punctuation, " +
    "without speaker name. Exclude quotes, questions, conditions and other speakers."
};
```

Put both questions in one request. Each sees exactly the same version of the chat. You send the text once per version and get both answers back together.

```js
function request(state) {
  return { model: "pplx-decider-v1.3", state, questions: { status, words } };
}

const firstRequest = request(before);
const secondRequest = request(after);
```

These lines prepare the requests. The [complete example](#run-the-example) below shows how to send them. The two answers can still disagree. A shared conversation gives you a common source to check them against.

### Read the answers by name

Here are the fields we used from Standard v1.3, with scores and type labels omitted. Before Mina’s reply, the response contained this `answers` object.

```json
{
  "status": { "choice": "open" },
  "words": {
    "spans": [
      { "start": 37, "end": 58, "text": "I'll send the slides." }
    ]
  }
}
```

After “Sent them just now.” the same request with the longer chat returned these fields.

```json
{
  "status": { "choice": "closed" },
  "words": {
    "spans": [
      { "start": 37, "end": 58, "text": "I'll send the slides." }
    ]
  }
}
```

The two question names are now the keys under `answers`. Read `answers.status.choice` for the list and `answers.words.spans` for the highlight.

A **span** is a stretch of the original text. Count from zero, include position 37 and **stop before 58**. That gives you 21 characters, including the final period. In the two-speaker example above, Mina’s identical words run from 32 to just before 53 when she speaks second, or 6 to just before 27 when she speaks first. When there’s exactly one match, this is how to read it back.

```js
const [span] = answers.words.spans;
const quote = Array.from(state).slice(span.start, span.end).join("");
```

Why `Array.from`? In chat 17, Mina wrote “📎 Thanks! I’ll share the slides on Friday.” Both Perplexity models counted the paperclip as one Unicode code point. JavaScript’s ordinary string slicing counts it as two units. Using `state.slice(16, 48)` would start one place early and lose the final period.

### Decide what the reader sees

The model never touched the list. “Review chat” sends the chat to a person. “Check before adding” and “Check before removing” tell the app to verify the quoted words automatically. We designed it for a single promise, so multiple matches also go to review.

```js
function screen(answers) {
  const choice = answers?.status?.choice;
  const spans = answers?.words?.spans;
  if (!Array.isArray(spans)) return "Review chat";
  if (choice === "none" && spans.length === 0) return "No promise";
  if (choice === "open" && spans.length === 1) return "Check before adding";
  if (choice === "closed" && spans.length === 1) return "Check before removing";
  return "Review chat";
}
```

For either “Check” result, the program below verifies that the quote matches the text at those positions and belongs to Mina. If either check fails, it asks for review.

Apply that rule to “I'll send the slides if I get permission.” Flash gave us `open` with zero matches. Standard gave us `none` with one. **Both go to review** for opposite reasons. That catches Flash’s extra reminder. What does it cost in human attention?

We replayed the rule against all 24 saved chats. **Standard would send three to review and Flash would send four.** One of Flash’s four was a promise followed by “The deck is now in your inbox.” Flash correctly marked it closed but supplied no highlight. If you only need an active list, you might accept that answer. If someone needs to check each closed promise later, you might want to check it.

A check like this can still miss a mistake. Gemini’s answer about the invoice paired a real promise with the wrong status. Even finding that sentence in Mina’s message wouldn’t fix the judgment.

## Run the example

Save the program below as `reminder.mjs` and run it with Node.js 20 or later. By default it replays the two recorded answers offline. It sends no messages and needs no key.

```bash
node reminder.mjs
```

You should see these two lines.

```
Follow up with Mina · Message 2 · I'll send the slides.
Take it off the list
```

<details>
<summary>Copy the complete program, including the optional live request</summary>

The example treats one line as one message. It checks the position, words and speaker before using an answer. In a real chat, keep the original message IDs and sender records alongside the text. For example, if Mina’s message spans three lines, a line number could take you to the wrong message. When you join the messages, save the start and end of each alongside its message ID and sender. Find the message that contains the entire returned passage and verify its sender. Open that message by ID.

Save the chat version with the request, too. If a reply arrived while the request was running, discard the old result and check the updated chat.

```js
const before = "Jo: Could you send the slides?\nMina: I'll send the slides.";
const after = before + "\nMina: Sent them just now.";

const status = {
  type: "choice",
  instructions: "Does Mina still owe the slides according to the conversation? " +
    "Consider only her own unconditional promise to send the slides or deck.",
  criteria: {
    open: "Mina promised and the task remains outstanding.",
    closed: "Mina promised but the conversation reports delivery, withdrawal or cancellation.",
    none: "No such promise by Mina."
  }
};

const words = {
  type: "locate",
  instructions: "Extract Mina's original unconditional promise to send the slides " +
    "(also called deck), even if later fulfilled or cancelled. " +
    "Return only the complete promise sentence including punctuation, " +
    "without speaker name. Exclude quotes, questions, conditions and other speakers."
};

function request(state) {
  return { model: "pplx-decider-v1.3", state, questions: { status, words } };
}

function screen(answers) {
  const choice = answers?.status?.choice;
  const spans = answers?.words?.spans;
  if (!Array.isArray(spans)) return "Review chat";
  if (choice === "none" && spans.length === 0) return "No promise";
  if (choice === "open" && spans.length === 1) return "Check before adding";
  if (choice === "closed" && spans.length === 1) return "Check before removing";
  return "Review chat";
}

function display(state, answers) {
  const action = screen(answers);
  if (action === "Review chat" || action === "No promise") return action;

  const chars = Array.from(state);
  const { start, end, text } = answers.words.spans[0] ?? {};
  if (!Number.isInteger(start) || !Number.isInteger(end) ||
      start < 0 || end <= start || end > chars.length) return "Review chat";
  const quote = chars.slice(start, end).join("");
  const lines = chars.slice(0, start).join("").split("\n");
  if (quote !== text || quote.includes("\n") ||
      !lines.at(-1).startsWith("Mina: ")) return "Review chat";

  if (action === "Check before removing") return "Take it off the list";
  return `Follow up with Mina · Message ${lines.length} · ${quote}`;
}

// Only the fields used by display, from the two recorded responses.
const promise = { start: 37, end: 58, text: "I'll send the slides." };
const recorded = [
  { status: { choice: "open" }, words: { spans: [promise] } },
  { status: { choice: "closed" }, words: { spans: [promise] } }
];

async function liveAnswers(body) {
  const key = process.env.PERPLEXITY_API_KEY;
  if (!key) throw new Error("Set PERPLEXITY_API_KEY first");
  const response = await fetch("https://api.perplexity.ai/v1/decisions", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + key,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000)
  });
  if (!response.ok) throw new Error("Request failed " + response.status);
  return (await response.json()).answers;
}

for (const [i, state] of [before, after].entries()) {
  const body = request(state);
  const answers = process.argv.includes("--live")
    ? await liveAnswers(body)
    : recorded[i];
  console.log(display(state, answers));
}
```

To try the [live API](https://docs.perplexity.ai/docs/decisions/quickstart), set `PERPLEXITY_API_KEY` in your server environment and run `node reminder.mjs --live`. That makes **two billable requests**. Keep the key out of browser code. A failed request stops this example. In your app, keep the existing reminder until you have a usable answer.

</details>

<span id="when-to-use-it"></span>

<span id="is-a-decision-model-the-right-tool"></span>

## When is a position worth asking for?

Think about what happens when someone asks **“Where did you get that?”** If you want a click to take them to the exact words behind a decision, try `locate` alongside `choice`.

Consider a release checklist. A tester writes “Export drops the last row.” A developer replies “Fixed in the next build.” You can highlight the original report and still leave the item waiting for a retest. If your rule requires a passing test, the missing evidence is the test result. The report tells you exactly what to retest. The reply tells you which build to try.

If the test runner already records pass or fail against the issue ID, read that field directly. If a whole message is enough, try returning its ID first. If you need to explain the bug to a customer, a writing model can draft the explanation from the checked evidence.

That release example is illustrative. For another recorded case, [see how four models routed support messages](worked-example.md).


<span id="what-this-skill-helps-with"></span><span id="a-filled-in-example"></span><span id="explore-a-project-before-editing"></span><span id="build-a-focused-integration"></span><span id="build-a-new-project-from-state-and-questions"></span><span id="where-this-skill-fits"></span><span id="what-a-small-workflow-might-cost"></span><span id="evaluate-an-existing-workflow"></span><span id="port-a-typesafejev-workflow"></span>

## Choose a starting point

**Have a project already?** Look for a decision someone might challenge. What words would you show them, and what later message would change your mind?

```text
Use the pplx-decision skill to find a decision in my project
where someone might want to inspect the original wording.
Show me where the text comes from, the exact words a person would
want to inspect, and a later update that would change the action.
Compare with a simple rule. Don't edit files or call any APIs.
```

**Want to try the reminder?** Start with invented chats so you can check the behavior before sharing anyone’s messages.

```text
Use the pplx-decision skill to build a local prototype with mock answers.
Show open promises and link each to the original message. Include
two people saying the same words, a cancellation, a different file
sent later and a conditional offer. Show uncertain cases for review.
Test which reminders appear and whose words are highlighted.
No live API calls or outgoing messages.
```

## Install this skill

<details>
<summary>Setup for coding assistants and chat apps</summary>

- **In a coding assistant with local file access**, paste this prompt (omit `for all my projects` if you only want it inside one repository):

```text
Install the pplx-decision skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

- **Claude Web, Desktop, or Cowork ZIP upload:** Works on Claude plans that support custom skill uploads (check Anthropic's current plan availability). First turn on **Settings → Capabilities → Create and edit files** (or organization settings on Team/Enterprise plans), download [`pplx-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/pplx-decision.zip), and upload it in **Customize → Skills → + Create skill → Upload a skill** if you want to explore designs or draft standalone code without local repository access. To inspect or edit an existing codebase, use a coding agent with local file access above.

<details>
<summary>Manual folder copy & CLI options</summary>

- **Command Code CLI:** `cmd skills add goolamabbas/curated-skills --skill pplx-decision --global` (omit `--global` for one project; installs directly from the repository rather than the checksummed release ZIP).
- **Manual folder install:** Unzip [`pplx-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/pplx-decision.zip) and copy the entire `pplx-decision/` folder (`SKILL.md`, `README.md`, `LICENSE`, `references/`, and `agents/`) into your app's skills folder: `~/.claude/skills/` (Claude Code), `~/.agents/skills/` (Codex / ChatGPT Desktop), `~/.config/opencode/skills/` (OpenCode), `~/.commandcode/skills/` (Command Code), or `~/.gemini/config/skills/` (Google Antigravity). Back up any previous version and replace the whole folder so old files do not remain.
- **Verify it loaded:** In a fresh chat, ask: *"Find the installed pplx-decision skill, read its instructions, and tell me which file you loaded. Do not change any files."*

</details>

See the [full installation guide](../../README.md#installation) for checksums and troubleshooting.

You can explore a project and test examples offline. For live calls, supply your own `PERPLEXITY_API_KEY`.

</details>

<span id="where-does-the-evidence-come-from"></span><span id="rerank-candidates-with-noul"></span><span id="try-an-optional-web-grounded-question"></span><span id="walk-through-a-support-decision"></span>

## Supporting guidance

<details>
<summary>More examples, API references and migration from Jev</summary>

These references are optional reading for you; the agent loads whichever ones your task needs.

- [Choose between Perplexity, TypeSafe/Jev, Gemini, and Exa](model-comparison.md): default recommendation, vendor-reported figures, limits, and practitioner checklist.
- [From a customer message to an actionable support decision](worked-example.md): three-ticket support triage walkthrough with live Standard v1.3, Flash v1.3, Jev 1.14, and Gemini Decision 1 responses.
- [Live smoke artifacts](https://github.com/goolamabbas/curated-skills/blob/main/examples/pplx-decision-smoke/README.md): raw requests, responses, and `x-request-id`s from 6 December 2026.
- [Project opportunities](../../skills/pplx-decision/references/project-opportunities.md): spot high-leverage judgments in an existing codebase.
- [Text extraction](../../skills/pplx-decision/references/locate.md): exact spans, source offsets, SDK typing caveats, and evaluation.
- [Web grounding](../../skills/pplx-decision/references/web-grounding.md): evidence paths, freshness, SDK typing caveats, and retrieval billing.
- [Implementation](../../skills/pplx-decision/references/implementation.md): reference HTTP client, rate limits, retries, and failure paths.
- [Evaluation](../../skills/pplx-decision/references/evaluation.md): representative cases, threshold margin, and whole-workflow measurements.
- [Porting from TypeSafe/Jev](../../skills/pplx-decision/references/porting-from-typesafe.md): preserve product decisions while revisiting provider assumptions.
- [Dated API snapshot](../../skills/pplx-decision/references/api-snapshot.md): documented baseline and evidence limits.

### Perplexity Decisions and TypeSafe/Jev

**Perplexity Decisions** is Perplexity's API for its **`pplx-decider` models** ([guide](https://docs.perplexity.ai/docs/decisions/decisions), [quickstart](https://docs.perplexity.ai/docs/decisions/quickstart)). They return structured probabilities and extracted spans rather than generated prose.

**TypeSafe** provides **Jev**, a separate decision-model service ([TypeSafe introduction](https://docs.typesafe.ai/introduction)). This skill helps you build with Perplexity or [migrate an existing TypeSafe/Jev workflow](../../skills/pplx-decision/references/porting-from-typesafe.md).

</details>

## Origin and license

Adapted by Yusuf Goolamabbas for Perplexity Decisions, inspired by [TypeSafe’s skill for its Jev decision model](https://github.com/typesafe-ai/skills/blob/main/skills/typesafe-ai/SKILL.md) and [ryana’s Jevify project-investigation prompt](https://github.com/ryana/jevify/blob/87a9ef3674f111c74bb33cccd3bfa56bd0c4a15c/README.md).

The adaptation covers Perplexity-specific implementation, evaluation, and migration guidance. This is an independent adaptation, not an official Perplexity or TypeSafe publication.

[MIT](../../skills/pplx-decision/LICENSE). Keep the license notice with copies of this skill.

[Read the agent instructions (SKILL.md)](../../skills/pplx-decision/SKILL.md) · [Back to all skills](https://goolamabbas.github.io/curated-skills/#skills)
