# Exa Decisions

**What if a search engine could make a judgment?** Imagine asking it to find a venue’s hire page and, in the same search, tell you whether that page says guests can reach your meeting room without climbing stairs.

## Try a room search

You’re planning a workshop. You have 30 rooms on a list and one requirement that could rule out any of them. Guests must be able to get from the street to the room without using steps.

You might already ask an AI assistant to check all 30. So what caught my attention about [Exa Decisions](https://exa.ai/docs/search/decisions)?

Normally, I’d expect the search engine to find the pages and my assistant to read them and make a judgment. **Here, the judgment comes back with the search results.** Your assistant can send two things together.

- **What to look for** — Conway Hall London Russell Room entrance access steps lift restrictions
- **What to decide** — Does the page document a step-free route from the public entrance to this room?

For each search, Exa gives a probability for “yes”. Here’s what came back when we asked the same question in three separate searches on 15 December 2026. We checked each venue’s page ourselves.

| Room and probability of “yes” | What the page said |
| --- | --- |
| [Russell Room, Conway Hall](https://www.conwayhall.org.uk/russellroom/) **96.5%** | Ground floor, with a shallow ramp for wheelchair access. |
| [Centenary Room, Oxford Careers](https://www.ox.ac.uk/careers/what-we-offer/room-hire-and-event-spaces) **26.5%** | It lists seating capacities but leaves the route unexplained. |
| [Fletcher Room, Trinity College Oxford](https://www.trinity.ox.ac.uk/meeting-rooms) **0.5%** | The only way down to the room is by stairs. |

Which venue would you call first? I’d call about the **Centenary Room**. The Russell Room page describes a route. The Fletcher Room page rules it out. One phone call could change where the Centenary Room ends up on the list.

## Why did 100% need a second look?

For a fourth room, the Brockway Room, we asked whether [Conway Hall’s venue overview](https://www.conwayhall.org.uk/venue-hire/) documented step-free access. Exa came back with **100%**.

The overview wasn’t even in the search results. When we opened it ourselves, it described the room but said nothing about the route. A [separate access page](https://www.conwayhall.org.uk/visit-us/access/) in the results explicitly listed step-free access from the street.

An **organiser** can use that access page to keep the room in contention. An **editor** checking the venue overview has just found something to add. The same search helped both people, but the number alone would have misled the editor.

## When to ask for a judgment

If you have one page and want to know what it says, read it. In our small test across 12 rooms, ordinary search followed by reading the results did at least as well at checking what the specified pages said.

What interests me is what happens when you repeat a question 30 times. An assistant can already read results and make a table. With Decisions, each search can also return an answer in a form that software can use immediately. A booking tool could put rooms with possible access problems at the top of a review list and show the organiser the passages to check.

That raises a bigger question for search engines built for AI assistants. **How much of the work of evaluating what they find will happen during the search itself?**

You don’t need to name Exa or know when to use it. Tell your assistant what matters and what you’ll do with the answer. It can decide whether a first pass like this would help.

## How to ask better questions

Try giving your assistant a task like this.

```text
Compare these rooms for a Saturday workshop. Guests need a step-free
route from the public entrance to the room. Check each venue’s own
pages for the route and for Saturday hire. Link to the words that
settle each question. Which venues should I call, and what should I ask?
```

**Search for the words a venue might use.** Include the building, town and room name. A search for “entrance access steps lift restrictions” can find a warning about stairs as well as a promise of level access.

**Ask one question per requirement.** “Is this venue suitable?” mixes several judgments. Ask separately whether the operator describes a step-free route to that room and whether it offers Saturday hire. A weekend rate still leaves availability on your date open.

### Did the venue change its mind?

We asked the same question twice about Conway Hall’s Russell Room. **Does the page offer this room for hire on Saturdays?** We counted an explicit weekend hire option as a yes.

Both searches began with “Conway Hall London Russell Room”. Only the search terms that followed changed.

| Search terms we added | Probability of “yes” and the evidence |
| --- | --- |
| hire hours Saturday capacity catering entrance access steps lift restrictions | **99%** — The room page listed “Weekends / Bank Holidays” under hire options. |
| entrance access steps lift restrictions | **49.5%** — The excerpt still described the ramp but left out the weekend option. |

If your assistant suddenly sounded unsure about Saturdays, you might ask, “Did you find something that contradicts the first answer?”

It hadn’t. **The search terms help determine which words come back. The question tells Exa what to judge from those words.** When a follow-up leaves out something you’ve already verified, keep the original passage and its link.

Here’s the answer I’d want from my assistant.

> The [Russell Room page](https://www.conwayhall.org.uk/russellroom/) lists weekend hire and describes a shallow ramp. I’d ask the venue whether your particular Saturday is free.

## How to act on an answer

Exa uses TypeSafe’s Jev model to evaluate highlights from the top results. Each question gets one answer across the search. A percentage belongs to that question. It tells you neither which page supports the answer nor the odds that someone can get into the room.

- **High or low**, check the passage before keeping or ruling out a room. Look for the exact room, route and any restrictions.
- **50%** means the model gave equal odds to yes and no. A refusal means it declined to answer. Either way, the text may settle the question.
- **Still unclear?** Read the full page. If the gap could change your choice, check another relevant source within the agreed scope. Say what remains open and who could confirm it.

<details>
<summary>How we checked the room examples</summary>

The four rooms featured here come from a 12-room comparison. For each example we used Exa’s Auto search through its REST API, limited the search to the operator’s domain and requested seven results. We named the exact page in the instructions and asked the same access question alongside other checks. We counted an explicit wheelchair ramp as support and a stairs-only route as evidence against. A general claim about the building left the room’s route unresolved.

We compared the answers with the source pages and with ordinary search results read by two AI assistants. The examples illustrate how to interpret an answer. The comparison didn’t establish that adding judgments saves time or money.

</details>

## Connect Exa in chat

If your AI assistant can use Exa’s advanced search with Decisions enabled, it can already ask questions about the results. **You don’t need to install a skill to use Decisions.**

Two optional skills help with different parts of the job. [Multi-provider research](https://github.com/goolamabbas/multi-provider-research) helps your assistant choose among the search tools you have available. The [Exa Decisions skill](#install-this-skill) goes into more detail about when to ask Exa for a judgment, how to phrase the question and how to check the answer.

### Check your connection

If you’re unsure, ask your assistant, “Can you check your available tools and tell me whether Exa’s advanced search lets you send a question along with a search? You don’t need to run a search.”

<details>
<summary>Set up or check the Exa connection yourself</summary>

If your app accepts a custom [hosted MCP connection](https://exa.ai/docs/reference/exa-mcp), use this address for search, fetch and advanced search.

```bash
https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa
```

Check that your app exposes `web_search_advanced_exa` with `decisions`. Basic search can still find useful sources without it. Ask your assistant to explain any limitation that affects the result. You don't need the separately billed Agent tool for this workflow.

</details>

## Build a workflow

Imagine you’re building a booking app for someone who organises workshops every week. They start with a spreadsheet of 30 rooms. By lunchtime they want a short list of phone calls to make, with a specific question for each venue.

Here’s how the app could turn the Centenary Room search into one of those calls.

1. **Ask the same question for each room.** The app sends the room name and search terms to Exa along with the question about step-free access.
2. **Choose what to check.** Exa returns the probability in a field the app can read directly. The app uses it to bring rooms with possible access problems to the organiser’s attention first. At 26.5%, the Centenary Room gets a closer look.
3. **Read the venue’s page.** It gives seating capacities but leaves the route unclear. That gap is the reason to call.

The organiser sees one line in the app.

> **Call Oxford Careers** — Can guests reach the Centenary Room from the public entrance without using any steps?

The Fletcher Room also got a low probability. Its page explicitly says the route requires stairs, so the organiser can rule it out and skip that call. **The software can use the number to prioritise checks. The words on the page determine what happens next.**

Exa can also return a choice among options or a rating on a scale. The [search fee](https://exa.ai/pricing) covers Decisions. Each new search can still cost money.

<details>
<summary>Set up the search and save the evidence in your app</summary>

Start with one search per subject. Specify shared source rules in `decisions.decisionPrompt` and individual checks in `decisions.questions`. A domain filter narrows retrieval. Your code must still check the returned URLs, follow legitimate redirects and verify the passage for each important decision.

For a fictional venue, Riverside Centre, your application might keep a record like this.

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

</details>

<details>
<summary>Choose a question type and an action rule</summary>

- For `noul`, define evidence for yes and for no. Decide which direction matters. A high probability of “archived” can disqualify a project.
- For `choice`, inspect the probability of the qualifying outcome. A 95% probability on a disqualifying option cannot justify a pass. A tie needs review.
- For `score`, describe ordered levels starting at zero. An average of 2 can represent equal weight on 1 and 3. Inspect the distribution if the distinction matters.
- Keep `confidence` separate from the largest probability. A custom `evidence_sufficiency` question rates the same material. A single rating across multiple requirements cannot verify each one.

Set action thresholds using labelled cases and the cost of mistakes. Keep refusals, missing answers and unsupported types separate. Route ambiguous cases to review. Compare your workflow with ordinary reading before claiming it saves time or improves decisions.

See [evaluation and routing](../../skills/exa-decision/references/evaluation-and-thresholding.md) for test cases and a historical threshold example.

</details>

<span id="what-the-recorded-checks-show"></span>
<span id="live-smoke-checks-and-four-engineering-rules"></span>

<details>
<summary>What if Exa names a winner in a three-way tie?</summary>

We invented a company called Zelquor Photonics and asked Exa to choose its status. In the [9 December 2026 result](https://github.com/goolamabbas/curated-skills/blob/main/examples/exa-decision-smoke/smoke-results.json), it returned **operating**. Imagine copying that straight into a supplier list.

Look at the probabilities behind the label. Operating, acquired and shut down each got **33.33%**. We hadn’t offered “insufficient evidence” as a choice.

A supplier checker should leave the status unverified. Give it a way to record missing evidence and check the source before updating the list, even when Exa returns a label.

</details>

For developers, see the [request and response for a search that combines extraction and judgment](https://github.com/goolamabbas/curated-skills/blob/main/examples/exa-decision-smoke/supabase.md) and the [REST and MCP reference](../../skills/exa-decision/references/api-and-mcp-snapshot.md).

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

Authored and maintained by Yusuf Goolamabbas as part of [Curated Skills](../../README.md), grounded in Exa's official [Decisions](https://exa.ai/docs/search/decisions) and [MCP](https://exa.ai/docs/reference/exa-mcp) documentation, live checks on 9 December 2026 and a room comparison on 15 December 2026, and operational notes from [Separate Intelligence & Search](https://goolamabbas.github.io/separate-intelligence-and-search/) and [multi-provider-research](https://github.com/goolamabbas/multi-provider-research). Independent practical guide, not an official Exa or TypeSafe publication.

[MIT](../../skills/exa-decision/LICENSE). Keep the license notice with copies of this skill.

[Read the agent instructions (SKILL.md)](../../skills/exa-decision/SKILL.md) · [REST & MCP baseline](../../skills/exa-decision/references/api-and-mcp-snapshot.md) · [Thresholding & evaluation](../../skills/exa-decision/references/evaluation-and-thresholding.md) · [Back to all skills](../../README.md)
