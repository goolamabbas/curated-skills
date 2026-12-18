# Cold-Eyes Audit

What will someone take away from your draft if you aren’t there to explain it?

When you’ve spent hours on a draft, it’s easy to read what you meant into what you wrote. I did that with one of the guides on this site. Try the opening we set aside before I tell you what I wanted you to learn.

<section class="ce-scene">

<small>From an early draft</small>

## Would you approve this request?

You sit on the committee that runs six public libraries. On Monday you’ll vote on whether to keep them open later on Fridays. Lee, the library director, sends you this email.

<div class="ce-mail">

**Lee** · To the library committee

Hi everyone,

We tried the later closing time at Riverside Library for four Fridays. I recommend we extend Friday opening until 8 pm at all six branches for the next three months.

The pilot averaged 35 visitors between 6 and 8 pm, above our minimum of 25. Can we approve this on Monday?

Lee

</div>

There’s money for all six. The committee has one rule. **Each branch** must average at least 25 visitors between 6 and 8 pm over four trial Fridays.

### What would you ask Lee before you vote?

<!-- reader-note -->

<details class="ce-reveal">
<summary>Compare your question with mine</summary>

**Did the other five branches run a trial? If so, how many people came to each one?**

If Lee has those figures and all six branches qualify, the committee needs to see them. If only Riverside ran a trial, Lee has enough evidence to ask for longer hours at just one branch.

That was the choice we gave readers in our draft. What do you think we were teaching?

</details>
</section>

## What did you just practise?

We wanted someone to finish our [Minto guide](https://goolamabbas.github.io/curated-skills/skills/minto/index.html) able to write a persuasive email. Barbara Minto’s Pyramid Principle gives the writer a way to organise it. Start with the recommendation. Give the reasons for it. Put the facts that support each reason underneath it.

Now think back to the question you asked Lee. **Did you have to organise an argument to spot the five missing figures?**

You could solve our exercise without ever trying the thing we wanted you to learn.

## What did the assistant learn from Lee’s email?

We eventually chose a different email for the Minto guide. Later, we gave the discarded draft to Codex with an early version of Cold-Eyes Audit. The skill asks an AI assistant to read your work as a newcomer and check whether the evidence supports what you’ve written.

We wanted to hear what came across before we explained our aim. Here are excerpts from that exchange.

<div class="ce-turn ce-author">

<small>Our first request · excerpt</small>

Use this review skill on the supplied draft.

</div>
<div class="ce-turn">

<small>Codex · first reading</small>

Before editing a recommendation, check whether the evidence supports it. Sometimes the writer has left out a crucial fact. Sometimes they need to make a smaller request.

</div>

I’d have been delighted with that answer if I’d been teaching people how to check a proposal. But I wanted someone to be able to **write** one. So we put that goal to the reviewer.

<div class="ce-turn ce-author">

<small>Our follow-up · excerpt</small>

The author now says: “Someone writing a decision email should be able to use Barbara Minto’s Pyramid Principle to make the case for a recommendation.” Does this change your assessment?

</div>
<div class="ce-turn">

<small>Codex · second reading</small>

Yes. It changes what I’d put first.

My original takeaway was that I should check whether the evidence supports my recommendation before editing it. I understood why that matters. I’m less sure I could use Minto’s Pyramid Principle to construct the argument myself.

**The worked example stops one step too soon.** “How Lee could open the email” shows me the recommendation. “Where the pyramid comes in” explains how to organise the reasons and evidence. I’d like to see those two things come together in one complete, short email.

</div>

We’d shown Lee’s opening sentence. We’d left the reader to write the rest.

<details>
<summary>See the email we could have shown</summary>

Here’s a new illustration. Suppose only Riverside ran the trial. The numbers and budget are the same ones you saw above.

<div class="ce-mail">

**Lee** · To the library committee

Hi everyone,

On Monday, can we approve keeping Riverside open until 8 pm on Fridays for the next three months and run four Friday trials at the other five branches?

**Riverside qualifies.** Over four Fridays, an average of 35 people visited between 6 and 8 pm. Our minimum is 25.

**We need figures for the other five.** Only Riverside has run a trial. After four Fridays we can bring you each branch’s average and ask you to approve the ones that qualify.

**We can afford it.** The budget covers longer hours at all six branches.

Lee

</div>

The opening gives the committee a proposal it can vote on. The rest answers three questions. Why Riverside? Why wait on the others? Can we pay for it? Lee has put each fact beside the question it answers.

</details>

<details>
<summary>What did we actually test?</summary>

These excerpts come from a prototype test in Codex. The second session received the original draft, the first review and our goal. We’ve shortened the requests and replies to show the exchange. The first request also included the skill instructions and the draft. The two sessions let us keep the first impression intact.

We also tried Claude Code and Antigravity. Each reviewed the draft with an ordinary prompt, the earlier skill and the first prototype. Across those nine first readings, two spotted the gap and suggested how to organise Lee’s case. After we supplied the goal, six did. We judged the replies ourselves. The reviewers also got a second chance to think. A good ordinary prompt helped too.

We chose the replacement email before running this test. The exercise helped us understand our earlier decision. It can’t tell us what a human reader will learn.

</details>

## Try the same two steps with your draft

Pick something you’re about to send. If your assistant helped write it, open a fresh chat. Give it the same material your reader will see. Keep your explanation of what you meant to yourself for now.

### 1. Send your draft

If you have [Cold-Eyes Audit installed](https://goolamabbas.github.io/curated-skills/install.html), copy this message, name your reader and paste your draft at the end.

```text
Use cold-eyes-audit to read my draft. What did you take away? What would you do next? If you had to guess at anything important, show me where. Leave the draft unchanged.

Who will read it:
My draft:
```

**Wait for the reply.** Imagine you’d written the library guide and the answer came back about checking evidence. Would you be happy if that was all your reader remembered?

If the answer matches your aim and there’s nothing important to fix, you can stop here.

### 2. If you expected something different, say what it was

Reply in the **same chat**, directly below the assistant’s first reading. Replace the words in brackets with one thing you wanted your reader to be able to do. The assistant already has your draft.

```text
I wanted my reader to be able to [describe the action]. How does that compare with what you took away? What would you keep, and what single change would help most?
```

In our case, the first reply told us what the assistant had learnt. The second gave us a specific edit we could make. We could show Lee’s entire email, right down to the reasons and figures supporting the request.

<details>
<summary>Can I try this without installing the skill?</summary>

Yes. Here’s an alternative first message for a fresh chat.

```text
Read this as someone seeing it for the first time. What did you take away, and what would you do next? Where did you have to guess? Leave the draft unchanged.

Who will read it:
My draft:
```

If the reply surprises you, stay in that chat. Tell the assistant what you hoped your reader could do and ask which change would help most.

</details>

## What if the reader understood you perfectly?

Even a clear sentence can give someone the wrong impression. Suppose your draft says, “We’ve cut the staff time needed to handle a customer request by 40%.” Here’s a fictional pilot you could give the assistant as supporting evidence.

| Staff time per request | Before | After |
| --- | ---: | ---: |
| Processing | 10 min | 6 min |
| Required human review | 0 min | 5 min |
| **Total** | **10 min** | **11 min** |

Processing took 40% less time. But the team spent an extra minute on each request once you include the required review. A reader planning tomorrow’s staffing would make a different decision depending on which figure you gave them.

For this separate check, start with the claim and the records behind it. Share only material you’re comfortable giving the assistant.

```text
Use cold-eyes-audit to check the claims in my draft against these records. What does the evidence support? Quote any wording that goes too far and suggest the smallest fix. Tell me what you couldn't verify.

Draft:
Records:
```

## When would you send it as it stands?

Imagine you’re confirming a workshop booking. A first-time visitor has the date and time but no address. They can’t plan their journey. Add the venue, street address and meeting point.

Now the assistant suggests a note about what to wear. Would turning up in ordinary clothes cause a problem? If you’re teaching screen printing, perhaps it would. If you’re discussing a novel, you can probably send the email.

**Ask what would go wrong if you left the draft alone.** Once you’ve fixed what matters, give it to someone who hasn’t been part of the conversation. Ask them what they took away. Let them finish before you tell them what you hoped they’d say.

[Read the skill instructions](SKILL.md) · [Developer and skill checks](references/developer-and-skills.md)

## Origin and license

Yusuf Goolamabbas developed Cold-Eyes Audit while reviewing guides, articles and newsletters. The question of what would go wrong for a reader draws on Paweł Huryn’s [independent-review skill](https://github.com/phuryn/product-engineering/tree/main/ai-shipping/skills/independent-review).

[MIT licence](LICENSE). Keep the licence notice with copies of this skill.
