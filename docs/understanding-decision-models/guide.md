# Understanding Decision Models

<section class="letter" id="try">
<span class="dm-tag">Thursday · A message to your bank</span>
<blockquote>“It still hasn’t arrived.”</blockquote>
<p>The customer is waiting for a replacement card. Has your bank missed the delivery date it promised?</p>
</section>
<p>I’d want to see what we told the customer. Here are two versions of the same conversation. All the messages are from the same week.</p>
<div class="week">
<div><span>Agent · Monday</span><p>“Your replacement card should arrive by <strong>Wednesday.</strong>”</p><hr><span>Customer · Thursday</span><p>“It still hasn’t arrived.”</p></div>
<div><span>Agent · Monday</span><p>“Your replacement card should arrive by <strong>Friday.</strong>”</p><hr><span>Customer · Thursday</span><p>“It still hasn’t arrived.”</p></div>
</div>
<p>On Thursday, Wednesday’s deadline has passed. Friday’s is still a day away.</p>
<p>Now read the customer’s words again. <strong>Do they sound concerned?</strong></p>
<p>To me, “still” suggests they might be. I’d reply in either case. I’d also ask the delivery team to investigate the order we promised for Wednesday.</p>
<h2>Which question do you want your app to answer?</h2>
<p>I started with “Has the customer waited longer than expected?” Then I realised I’d left something out. <em>Whose expectations?</em> The customer might have hoped to receive the card today even if we promised it for tomorrow.</p>
<p>I’d ask the app to help the support team spot customers who might need reassurance and the delivery team find overdue orders. The same conversation can tell us something about both.</p>
<p>A <strong>decision model</strong> is an AI model that answers questions in a form an app can use directly. For each of our two questions, we can ask for a number between 0 and 1 that tells us how likely the model thinks “yes” is. A result of 0.8 means 80%.</p>
<p>TypeSafe’s Jev was the first decision model I heard about. When I tried Perplexity Decision and Google’s Gemini Decision 2, I found I could describe the job to all three in much the same way.</p>
<h2>How would you describe the job?</h2>
<p>Start with the information the model needs. Here I’d include the bank’s promise and the day the customer wrote back. Jev and Perplexity call this information <code>state</code>. Gemini Decision 2 calls it <code>input</code>.</p>
<p>Next, describe each question. The <strong>type</strong> says what kind of answer you want. These models call a yes or no question <code>noul</code>. The <strong>instructions</strong> say what to decide. You can add <strong>criteria</strong> to explain what counts as yes or no.</p>
<section class="briefing" id="briefing">
<span class="dm-tag">One conversation · Two questions</span>
<blockquote>Monday, bank — “Your replacement card should arrive by Friday.”<br><br>Thursday, customer — “It still hasn’t arrived.”</blockquote>
<div class="askbox"><span class="dm-tag">Question 1 · Concern · noul</span>
<h3>Does the customer appear concerned about the wait?</h3>
<p><b>Count</b> signs of worry, impatience or disappointment, even indirect ones.</p><p><b>Leave out</b> neutral updates and routine questions.</p>
</div>
<div class="askbox"><span class="dm-tag">Question 2 · Deadline · noul</span>
<h3>Had the promised delivery date already passed when the customer wrote?</h3>
<p><b>Count</b> a reply after the promised day.</p><p><b>Leave out</b> replies on or before that day. For this test we also chose to leave out cases with missing dates.</p>
</div></section>
<p>You can send the conversation once with both questions. The model gives you two separate answers. Here’s what happened when we tried that with the two Thursday messages.</p>
<section class="slipbox" id="paired"><span class="dm-tag">When did the bank promise delivery?</span><div class="switch" id="days"><button>By Wednesday</button><button>By Friday</button></div><div aria-live="polite"><div id="promiseD"><p>On Monday the bank promised delivery by <b>Friday</b>. On Thursday the customer wrote “It still hasn’t arrived.”</p><table><caption>Probability of “yes” · First run</caption><thead><tr><th>Model</th><th>Sounds concerned?</th><th>Deadline passed?</th></tr></thead><tbody><tr><th scope="row">Jev 1.16</th><td>75.0%</td><td>4.0%</td></tr><tr><th scope="row">Jev 1.14</th><td>77.0%</td><td>8.0%</td></tr><tr><th scope="row">Perplexity Standard 1.3</th><td>66.7%</td><td>0.4%</td></tr><tr><th scope="row">Perplexity Flash 1.3</th><td>79.8%</td><td>40.0%</td></tr><tr><th scope="row">Gemini Decision 2</th><td>15.5%</td><td>0.6%</td></tr></tbody></table></div><div id="promiseC"><p>On Monday the bank promised delivery by <b>Wednesday</b>. On Thursday the customer wrote “It still hasn’t arrived.”</p><table><caption>Probability of “yes” · First run</caption><thead><tr><th>Model</th><th>Sounds concerned?</th><th>Deadline passed?</th></tr></thead><tbody><tr><th scope="row">Jev 1.16</th><td>83.0%</td><td>98.0%</td></tr><tr><th scope="row">Jev 1.14</th><td>77.0%</td><td>98.0%</td></tr><tr><th scope="row">Perplexity Standard 1.3</th><td>74.9%</td><td>99.9%</td></tr><tr><th scope="row">Perplexity Flash 1.3</th><td>82.0%</td><td>99.5%</td></tr><tr><th scope="row">Gemini Decision 2</th><td>20.9%</td><td>99.6%</td></tr></tbody></table></div></div><small>Switch the promised day. The customer’s words and the day they wrote stay the same. These are saved answers.</small></section>
<p>Take Jev 1.16 with delivery promised for Friday. It put the chance that the customer sounded concerned at 75% and the chance that the deadline had passed at just 4%. I’d ask the support team to reassure the customer that the card is due tomorrow. I’d wait before asking the delivery team to investigate.</p>
<p>All five models put the chance of a missed deadline above 50% for Wednesday and below 50% for Friday. They differed on whether the customer sounded concerned. Four put the chance of concern above 50% in both conversations. Gemini Decision 2 put it below 50% in both.</p>
<p>I can check the deadline against a calendar. I can’t check how the customer felt without asking them. <strong>I’d use the concern estimate to suggest a second look.</strong> I wouldn’t tell the customer how they feel.</p>
<details class="slipbox" id="pairedApi"><summary>See one complete request and both answers</summary>
<p>Here’s the Friday promise as we sent it to Jev 1.16. The conversation goes in <code>state</code>. We named the questions <code>concern</code> and <code>deadline</code>. Look for the same names under <code>answers</code>.</p>
<div class="codes"><div>Request<pre>{
  &quot;state&quot;: &quot;Agent, Monday: Your replacement card should arrive by Friday.\nCustomer, Thursday: It still hasn’t arrived.&quot;,
  &quot;questions&quot;: {
    &quot;concern&quot;: {
      &quot;type&quot;: &quot;noul&quot;,
      &quot;instructions&quot;: &quot;Does the customer appear concerned about the wait?&quot;,
      &quot;criteria&quot;: {
        &quot;true&quot;: &quot;The customer expresses worry, impatience or disappointment about waiting, even indirectly.&quot;,
        &quot;false&quot;: &quot;A neutral update or a routine question without signs of concern.&quot;
      }
    },
    &quot;deadline&quot;: {
      &quot;type&quot;: &quot;noul&quot;,
      &quot;instructions&quot;: &quot;Had the promised delivery date already passed when the customer wrote?&quot;,
      &quot;criteria&quot;: {
        &quot;true&quot;: &quot;The customer wrote after the delivery day given by the agent.&quot;,
        &quot;false&quot;: &quot;The customer wrote on or before that day, or the dates are missing. All days are in the same week.&quot;
      }
    }
  },
  &quot;model&quot;: &quot;jev-1.16.0&quot;
}</pre></div><div>Response<pre>{
  &quot;model&quot;: &quot;jev-1.16.0&quot;,
  &quot;answers&quot;: {
    &quot;concern&quot;: {
      &quot;type&quot;: &quot;noul&quot;,
      &quot;noul&quot;: 0.75
    },
    &quot;deadline&quot;: {
      &quot;type&quot;: &quot;noul&quot;,
      &quot;noul&quot;: 0.04
    }
  },
  &quot;usage&quot;: {
    &quot;input_tokens&quot;: 412,
    &quot;output_tokens&quot;: 37
  }
}</pre></div></div>
<p>These examples use the first of three runs. We also tested a Friday reply to a Wednesday promise and a Tuesday reply to a Friday promise. Across all four conversations, five model versions and three runs, a 50% cutoff gave the expected calendar answer all 60 times. We wrote the examples ourselves. We have no independent measure of concern.</p></details>
<p>If your database already stores both dates, your app can compare them directly. Here the promise was buried in a conversation. What if it was in a voicemail? You could supply a transcript or choose a model that can listen to the audio. Gemini Decision 2, for example, accepts text, images, audio recordings, videos and PDFs.</p>
<h2>What type of answer does your app need?</h2>
<p>So far both questions have asked for a probability. Imagine a customer who has waited two weeks for a card. You might want to know whether they expected it sooner, which team should help or how urgent the problem is. Each question calls for a different <strong>type of answer</strong>. All three models use a field called <code>type</code>. Here are three answer types they share.</p>
<dl class="parts">
<dt>A yes or no question <code>noul</code></dt><dd>“Has this person waited longer than expected?” These models use the name <code>noul</code> for a question with two possible answers. You get the probability of “yes” as a number between 0 and 1. For example, 0.8 means the model puts the chance of “yes” at 80%. You can ask the question on its own or add criteria.</dd>
<dt>One of several options <code>choice</code></dt><dd>Which team should handle this? Give each option a name and describe when it applies. For example, you might send an undelivered card to the delivery team and a lost card to the security team.</dd>
<dt>A rating <code>score</code></dt><dd>How urgent is the problem? Give the model a list of descriptions in order, from least to most urgent. The score can fall between two levels. A customer who has a spare card might be happy to wait until Monday. Someone travelling tomorrow with no other way to pay might need help today. Both can be equally clear about the delay.</dd>
</dl>
<h2>What if your app needs all three answers?</h2>
<p>Imagine you’re the person who has to choose which customer to call first. You ask about the delay, the team and the urgency in one request. For urgency you define three levels. A general enquiry scores 0, routine help scores 1 and a problem that needs immediate attention scores 2.</p>
<section class="slipbox" id="trio">
<span class="dm-tag">One message · One request</span>
<blockquote>“My replacement card was due yesterday. I fly tonight and have no other way to pay.”</blockquote>
<div class="fork">
<div><code>noul</code><strong>Has the customer waited longer than expected?</strong><b>66.5%</b>probability of “yes”</div>
<div><code>choice</code><strong>Which team should help?</strong><b>Cards</b>chosen over transfers and refunds</div>
<div><code>score</code><strong>How urgent is it?</strong><b>1.99 / 2</b>near the top of our urgency scale</div>
</div>
<small>We wrote this example for the test. These are the answers Perplexity Decider Flash 1.3 returned in one call.</small>
</section>
<p>I’d put this customer near the front of the cards team’s queue. “Due yesterday” tells me the card is late. “I fly tonight and have no other way to pay” tells me why this customer needs a call now.</p>
<p>In that one request we mixed all three question types. Each answer can serve a different purpose in your app.</p>
<details class="slipbox" id="triple"><summary>See the complete request and all three answers</summary>
<p>We named the questions <code>delay</code>, <code>team</code> and <code>urgency</code>. Follow each name from <code>questions</code> to <code>answers</code>. For urgency, the first description is level 0, the next is 1 and the last is 2. The model gives each level a probability. Their weighted average is the score.</p>
<div class="codes"><div>Request<pre>{
  &quot;state&quot;: &quot;My replacement card was due yesterday. I fly tonight and have no other way to pay.&quot;,
  &quot;questions&quot;: {
    &quot;delay&quot;: {
      &quot;type&quot;: &quot;noul&quot;,
      &quot;instructions&quot;: &quot;Has the customer experienced a longer wait than expected?&quot;,
      &quot;criteria&quot;: {
        &quot;true&quot;: &quot;An actual late arrival, missed promise or complaint about waiting too long, even if now resolved.&quot;,
        &quot;false&quot;: &quot;A routine question, a future worry or a problem without evidence of delay.&quot;
      }
    },
    &quot;team&quot;: {
      &quot;type&quot;: &quot;choice&quot;,
      &quot;instructions&quot;: &quot;Which team owns the main issue?&quot;,
      &quot;criteria&quot;: {
        &quot;cards&quot;: &quot;Card orders, delivery or physical card problems.&quot;,
        &quot;transfers&quot;: &quot;Sending money to another person or account.&quot;,
        &quot;refunds&quot;: &quot;Money being returned for a purchase, including to a card.&quot;
      }
    },
    &quot;urgency&quot;: {
      &quot;type&quot;: &quot;score&quot;,
      &quot;instructions&quot;: &quot;How urgently does the customer need help?&quot;,
      &quot;criteria&quot;: [
        &quot;General information or resolved feedback.&quot;,
        &quot;Active issue needing routine assistance.&quot;,
        &quot;Immediate intervention or a deadline today.&quot;
      ]
    }
  },
  &quot;model&quot;: &quot;pplx-decider-flash-v1.3&quot;
}</pre></div><div>Response<pre>{
  &quot;model&quot;: &quot;pplx-decider-flash-v1.3&quot;,
  &quot;answers&quot;: {
    &quot;delay&quot;: {
      &quot;type&quot;: &quot;noul&quot;,
      &quot;noul&quot;: 0.6650280520750315
    },
    &quot;team&quot;: {
      &quot;type&quot;: &quot;choice&quot;,
      &quot;choice&quot;: &quot;cards&quot;,
      &quot;confidence&quot;: 0.99064680183854,
      &quot;probabilities&quot;: {
        &quot;cards&quot;: 0.9937645345590268,
        &quot;transfers&quot;: 0.002794900020786319,
        &quot;refunds&quot;: 0.003440565420187034
      }
    },
    &quot;urgency&quot;: {
      &quot;type&quot;: &quot;score&quot;,
      &quot;score&quot;: 1.9888786966719527,
      &quot;confidence&quot;: 0.9888786966719528,
      &quot;legend&quot;: {
        &quot;0&quot;: &quot;General information or resolved feedback.&quot;,
        &quot;1&quot;: &quot;Active issue needing routine assistance.&quot;,
        &quot;2&quot;: &quot;Immediate intervention or a deadline today.&quot;
      },
      &quot;probabilities&quot;: {
        &quot;0&quot;: 0.0010503841363725596,
        &quot;1&quot;: 0.009020535055302092,
        &quot;2&quot;: 0.9899290808083253
      }
    }
  },
  &quot;usage&quot;: {
    &quot;input_tokens&quot;: 220,
    &quot;output_tokens&quot;: 3
  }
}</pre></div></div>
<p>The app could use the team name to route the message and the urgency score to order that team’s queue. The delay probability could put it on a separate list of deliveries to investigate.</p></details>
<h2 id="whole-inbox">What if you had 3,080 messages to read?</h2>
<p>We’ve asked several questions about one conversation. Now imagine asking one question about every message in your inbox.</p>
<p>We used 3,080 messages from <a href="https://huggingface.co/datasets/PolyAI/banking77">Banking77</a>, a public collection of banking questions. These are individual messages. We don’t have the earlier conversations or the order records.</p>
<p>Your team replies to everyone. You also want someone to check individual orders when customers seem to have waited longer than they expected. Which of these two would you check?</p>
<section class="inbox" id="inbox">
<div class="mailhead"><span class="dm-tag">Support inbox · Card delivery</span><svg class="post" aria-hidden="true" viewBox="0 0 172 76" fill="none" stroke="currentColor" stroke-width="1.6"><g transform="rotate(-10 118 39)"><circle cx="119" cy="38" r="34"/><circle cx="119" cy="38" r="29" stroke-dasharray="2 3"/><rect x="100" y="26" width="38" height="25" rx="3"/><path d="M101 27l18 14 18-14m-36 23 13-13m23 13-13-13"/></g><path d="M3 19q14 -7 28 0t28 0t28 0"/><path d="M3 28q14 -7 28 0t28 0t28 0"/><path d="M3 37q14 -7 28 0t28 0t28 0"/><path d="M3 46q14 -7 28 0t28 0t28 0"/><path d="M3 55q14 -7 28 0t28 0t28 0"/></svg></div>
<div class="messages">
<div><b>Message A</b><p>“How long does a card delivery take?”</p></div>
<div><b>Message B</b><p>“I ordered a card and I still haven’t received it. It’s been two weeks. What can I do?”</p></div>
</div>
<fieldset id="choices"><legend>Which message would prompt you to look up an order?</legend>
<div class="picks"><button data-answer="A">A only</button><button data-answer="B">B only</button><button data-answer="Both">Both</button><button data-answer="Neither">Neither</button></div></fieldset>
<div id="outcome" aria-live="polite"></div>
<noscript>I’d check B. A asks about the usual delivery time. B has already waited two weeks.</noscript>
</section>

<p>I’d look up the order in message B. Message A could be from someone who hasn’t ordered a card yet. Message B suggests the customer expected it sooner. We’d need the order record to find out whether the bank missed a deadline.</p>
<p>We asked about the customer’s experience of waiting. We used Perplexity Decider 1.3, which I’ll call Standard, for this part of the experiment. We kept the model fixed so we could see what happened when we changed our wording.</p>
<p>We sent each message separately. On the first pass we asked just the question.</p>
<div class="slipbox">
<span class="dm-tag">Card delivery · First pass without criteria</span>
<blockquote>Has this customer already experienced a longer wait than they expected?</blockquote>
<div class="scalehead">The model’s probability of “yes”</div>
<div class="meter"><div>A · How long does delivery take? <strong>2.38%</strong></div><div class="track"><i style="width:2.37661%"></i></div></div><div class="meter"><div>B · Still waiting after two weeks <strong>94.24%</strong></div><div class="track"><i style="width:94.24341%"></i></div></div>
<small>The gold line marks our rule. At 50% or above, put the message on the review list.</small>
</div>
<p>For the customer who’d waited two weeks, the model returned 0.9424, or about 94%. That’s its estimate that the customer expected the card sooner. We still need the order record to tell whether the bank missed a delivery date.</p><p>We chose the 50% rule for this example. The app would ask a colleague to look up the second order. Both customers would still get a reply.</p>
<details class="slipbox" id="api"><summary>See Perplexity’s request and response for the two-week wait</summary>
<p>Each button shows a separate call to <code>POST /v1/decisions</code>. Start with the customer’s message in <code>state</code>. Under <code>questions</code>, we named our question <code>q</code>. Look for that same name under <code>answers</code> in the response.</p>
<div class="switch" id="types"><button>noul alone</button><button>noul with criteria</button><button>choice</button></div>
<div id="jsonpanel" aria-live="polite"></div>
<p>The two <code>noul</code> calls ask about the same two-week wait, first without criteria and then with them. The <code>choice</code> call uses those criteria to describe the options “yes” and “no”. To compare the results we used <code>answers.q.noul</code> or <code>answers.q.probabilities.yes</code>. Select <strong>choice</strong> and you’ll see two probabilities. “Yes” received about 95.55% and “no” about 4.45%. In this response, <code>confidence</code> is the gap between them, about 0.91. Our app uses the probability of “yes” because a model can also be very confident that the answer is “no”.</p>
<p>See <a href="https://docs.perplexity.ai/docs/decisions/decisions">Perplexity’s API guide</a> for the question types and fields.</p>
</details>
<h2 id="criteria">Does adding criteria always help?</h2>
<p>We asked whether the customer waiting two weeks for a card had expected it sooner. When we spelled out what counts as a delay, the model’s probability of “yes” rose from 94% to 96%. We’d still check the same order. To see where our wording mattered, we looked for messages that crossed the 50% line.</p>
<p>Here are two from the bank’s inbox. First we’ll look at a different job for the same model, finding reports of cash machines dispensing the wrong amount. Then we’ll return to unexpected waits. For each example we sent Perplexity Decision the same message and the same <code>noul</code> question twice. Only the second request included criteria.</p>
<h3>When the extra detail helped</h3>
<p>If you ask for £100 and get £20, the team responsible for cash machines will investigate. Would you send them this complaint?</p>
<section class="slipbox experiment"><span class="dm-tag">Cash withdrawals</span><blockquote>“The rate of exchange isn&#x27;t right for my cash withdrawal.”</blockquote>
<b>Does this customer report receiving the wrong amount of cash from an ATM?</b><small>Probability of “yes”</small>
<div class="meter"><div>noul without criteria <strong>75.01%</strong></div><div class="track"><i style="width:75.01408%"></i></div></div>
<div class="criterion"><strong>Criteria we added</strong><br>Count a difference between the cash dispensed and the amount requested or debited, including partial payouts. Exclude fees, exchange rates, declined withdrawals and cases where no cash came out.</div>
<button class="reveal" aria-expanded="false" aria-controls="result1511">Add the criteria</button>
<div id="result1511" hidden><div class="meter"><div>noul with criteria <strong>3.07%</strong></div><div class="track"><i style="width:3.06687%"></i></div></div><small>At 50%, this message leaves the review list.</small></div></section>
<p>The customer questions the rate used to convert their money. They never say the machine handed out too much or too little cash. Once we explicitly excluded exchange-rate complaints, the probability of “yes” fell from 75% to 3%. I’d ask someone who handles currency conversions to follow up instead.</p>
<h3>When the extra detail got in the way</h3>
<p>Now we’re looking for people who’ve waited longer than they expected. Here’s a message that went onto the list only after we added criteria.</p>
<section class="slipbox experiment"><span class="dm-tag">Unexpected waits</span><blockquote>“My ATM got stuck and I&#x27;m not sure what to do.”</blockquote>
<b>Has this customer already experienced a longer wait than they expected?</b><small>Probability of “yes”</small>
<div class="meter"><div>noul without criteria <strong>8.02%</strong></div><div class="track"><i style="width:8.01933%"></i></div></div>
<div class="criterion"><strong>Criteria we added</strong><br>Count reports of something late, stuck or taking too long. Exclude routine timing questions and problems with no evidence of delay.</div>
<button class="reveal" aria-expanded="false" aria-controls="result2196">Add the criteria</button>
<div id="result2196" hidden><div class="meter"><div>noul with criteria <strong>62.77%</strong></div><div class="track"><i style="width:62.77061%"></i></div></div><small>At 50%, this message joins the review list.</small></div></section>
<p>The probability rose from 8% to 63%, so the message went on the list for unexpected waits. But the customer could be describing a jammed machine. They haven’t said how long they’ve waited.</p>
<p>I had a transfer in mind when I wrote “stuck”. A transfer can be stuck in processing for days. A card can get stuck in a machine in a second. I wonder whether that difference explains the result. We added several criteria at once, so we can’t tell which words made the difference.</p>
<p><strong>Criteria give you a way to explain what you mean.</strong> They can also introduce an ambiguity you hadn’t thought of. I’d want to see which messages changed before deciding whether to keep my new wording.</p>
<h3>How much did the list change?</h3>
<p>We asked Perplexity Decision the same question about each of the 3,080 messages in the bank’s inbox.</p>
<blockquote>Has this customer already experienced a longer wait than they expected?</blockquote>
<p>We used <code>noul</code> twice, first without criteria and then with criteria. Both times, our app added a message to the review list when the probability of “yes” reached 50%.</p>
<figure class="slipbox" id="movement">
<span class="dm-tag">Messages sent for review · 50% cutoff</span>
<div class="duodots"><div><b>204 · Question alone</b><svg aria-hidden="true" viewBox="0 0 242 168"><circle cx="7.0" cy="7" r="4.8" fill="#34715b"/><circle cx="20.4" cy="7" r="4.8" fill="#34715b"/><circle cx="33.8" cy="7" r="4.8" fill="#34715b"/><circle cx="47.2" cy="7" r="4.8" fill="#34715b"/><circle cx="60.6" cy="7" r="4.8" fill="#34715b"/><circle cx="74.0" cy="7" r="4.8" fill="#34715b"/><circle cx="87.4" cy="7" r="4.8" fill="#34715b"/><circle cx="100.8" cy="7" r="4.8" fill="#34715b"/><circle cx="114.2" cy="7" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="7" r="4.8" fill="#34715b"/><circle cx="141.0" cy="7" r="4.8" fill="#34715b"/><circle cx="154.4" cy="7" r="4.8" fill="#34715b"/><circle cx="167.8" cy="7" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="7" r="4.8" fill="#34715b"/><circle cx="194.6" cy="7" r="4.8" fill="#34715b"/><circle cx="208.0" cy="7" r="4.8" fill="#34715b"/><circle cx="221.4" cy="7" r="4.8" fill="#34715b"/><circle cx="234.8" cy="7" r="4.8" fill="#34715b"/><circle cx="7.0" cy="21" r="4.8" fill="#34715b"/><circle cx="20.4" cy="21" r="4.8" fill="#34715b"/><circle cx="33.8" cy="21" r="4.8" fill="#34715b"/><circle cx="47.2" cy="21" r="4.8" fill="#34715b"/><circle cx="60.6" cy="21" r="4.8" fill="#34715b"/><circle cx="74.0" cy="21" r="4.8" fill="#34715b"/><circle cx="87.4" cy="21" r="4.8" fill="#34715b"/><circle cx="100.8" cy="21" r="4.8" fill="#34715b"/><circle cx="114.2" cy="21" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="21" r="4.8" fill="#34715b"/><circle cx="141.0" cy="21" r="4.8" fill="#34715b"/><circle cx="154.4" cy="21" r="4.8" fill="#34715b"/><circle cx="167.8" cy="21" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="21" r="4.8" fill="#34715b"/><circle cx="194.6" cy="21" r="4.8" fill="#34715b"/><circle cx="208.0" cy="21" r="4.8" fill="#34715b"/><circle cx="221.4" cy="21" r="4.8" fill="#34715b"/><circle cx="234.8" cy="21" r="4.8" fill="#34715b"/><circle cx="7.0" cy="35" r="4.8" fill="#34715b"/><circle cx="20.4" cy="35" r="4.8" fill="#34715b"/><circle cx="33.8" cy="35" r="4.8" fill="#34715b"/><circle cx="47.2" cy="35" r="4.8" fill="#34715b"/><circle cx="60.6" cy="35" r="4.8" fill="#34715b"/><circle cx="74.0" cy="35" r="4.8" fill="#34715b"/><circle cx="87.4" cy="35" r="4.8" fill="#34715b"/><circle cx="100.8" cy="35" r="4.8" fill="#34715b"/><circle cx="114.2" cy="35" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="35" r="4.8" fill="#34715b"/><circle cx="141.0" cy="35" r="4.8" fill="#34715b"/><circle cx="154.4" cy="35" r="4.8" fill="#34715b"/><circle cx="167.8" cy="35" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="35" r="4.8" fill="#34715b"/><circle cx="194.6" cy="35" r="4.8" fill="#34715b"/><circle cx="208.0" cy="35" r="4.8" fill="#34715b"/><circle cx="221.4" cy="35" r="4.8" fill="#34715b"/><circle cx="234.8" cy="35" r="4.8" fill="#34715b"/><circle cx="7.0" cy="49" r="4.8" fill="#34715b"/><circle cx="20.4" cy="49" r="4.8" fill="#34715b"/><circle cx="33.8" cy="49" r="4.8" fill="#34715b"/><circle cx="47.2" cy="49" r="4.8" fill="#34715b"/><circle cx="60.6" cy="49" r="4.8" fill="#34715b"/><circle cx="74.0" cy="49" r="4.8" fill="#34715b"/><circle cx="87.4" cy="49" r="4.8" fill="#34715b"/><circle cx="100.8" cy="49" r="4.8" fill="#34715b"/><circle cx="114.2" cy="49" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="49" r="4.8" fill="#34715b"/><circle cx="141.0" cy="49" r="4.8" fill="#34715b"/><circle cx="154.4" cy="49" r="4.8" fill="#34715b"/><circle cx="167.8" cy="49" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="49" r="4.8" fill="#34715b"/><circle cx="194.6" cy="49" r="4.8" fill="#34715b"/><circle cx="208.0" cy="49" r="4.8" fill="#34715b"/><circle cx="221.4" cy="49" r="4.8" fill="#34715b"/><circle cx="234.8" cy="49" r="4.8" fill="#34715b"/><circle cx="7.0" cy="63" r="4.8" fill="#34715b"/><circle cx="20.4" cy="63" r="4.8" fill="#34715b"/><circle cx="33.8" cy="63" r="4.8" fill="#34715b"/><circle cx="47.2" cy="63" r="4.8" fill="#34715b"/><circle cx="60.6" cy="63" r="4.8" fill="#34715b"/><circle cx="74.0" cy="63" r="4.8" fill="#34715b"/><circle cx="87.4" cy="63" r="4.8" fill="#34715b"/><circle cx="100.8" cy="63" r="4.8" fill="#34715b"/><circle cx="114.2" cy="63" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="63" r="4.8" fill="#34715b"/><circle cx="141.0" cy="63" r="4.8" fill="#34715b"/><circle cx="154.4" cy="63" r="4.8" fill="#34715b"/><circle cx="167.8" cy="63" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="63" r="4.8" fill="#34715b"/><circle cx="194.6" cy="63" r="4.8" fill="#34715b"/><circle cx="208.0" cy="63" r="4.8" fill="#34715b"/><circle cx="221.4" cy="63" r="4.8" fill="#34715b"/><circle cx="234.8" cy="63" r="4.8" fill="#34715b"/><circle cx="7.0" cy="77" r="4.8" fill="#34715b"/><circle cx="20.4" cy="77" r="4.8" fill="#34715b"/><circle cx="33.8" cy="77" r="4.8" fill="#34715b"/><circle cx="47.2" cy="77" r="4.8" fill="#34715b"/><circle cx="60.6" cy="77" r="4.8" fill="#34715b"/><circle cx="74.0" cy="77" r="4.8" fill="#34715b"/><circle cx="87.4" cy="77" r="4.8" fill="#34715b"/><circle cx="100.8" cy="77" r="4.8" fill="#34715b"/><circle cx="114.2" cy="77" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="77" r="4.8" fill="#34715b"/><circle cx="141.0" cy="77" r="4.8" fill="#34715b"/><circle cx="154.4" cy="77" r="4.8" fill="#34715b"/><circle cx="167.8" cy="77" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="77" r="4.8" fill="#34715b"/><circle cx="194.6" cy="77" r="4.8" fill="#34715b"/><circle cx="208.0" cy="77" r="4.8" fill="#34715b"/><circle cx="221.4" cy="77" r="4.8" fill="#34715b"/><circle cx="234.8" cy="77" r="4.8" fill="#34715b"/><circle cx="7.0" cy="91" r="4.8" fill="#34715b"/><circle cx="20.4" cy="91" r="4.8" fill="#34715b"/><circle cx="33.8" cy="91" r="4.8" fill="#34715b"/><circle cx="47.2" cy="91" r="4.8" fill="#34715b"/><circle cx="60.6" cy="91" r="4.8" fill="#34715b"/><circle cx="74.0" cy="91" r="4.8" fill="#34715b"/><circle cx="87.4" cy="91" r="4.8" fill="#34715b"/><circle cx="100.8" cy="91" r="4.8" fill="#34715b"/><circle cx="114.2" cy="91" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="91" r="4.8" fill="#34715b"/><circle cx="141.0" cy="91" r="4.8" fill="#34715b"/><circle cx="154.4" cy="91" r="4.8" fill="#34715b"/><circle cx="167.8" cy="91" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="91" r="4.8" fill="#34715b"/><circle cx="194.6" cy="91" r="4.8" fill="#34715b"/><circle cx="208.0" cy="91" r="4.8" fill="#34715b"/><circle cx="221.4" cy="91" r="4.8" fill="#34715b"/><circle cx="234.8" cy="91" r="4.8" fill="#34715b"/><circle cx="7.0" cy="105" r="4.8" fill="#34715b"/><circle cx="20.4" cy="105" r="4.8" fill="#34715b"/><circle cx="33.8" cy="105" r="4.8" fill="#34715b"/><circle cx="47.2" cy="105" r="4.8" fill="#34715b"/><circle cx="60.6" cy="105" r="4.8" fill="#34715b"/><circle cx="74.0" cy="105" r="4.8" fill="#34715b"/><circle cx="87.4" cy="105" r="4.8" fill="#34715b"/><circle cx="100.8" cy="105" r="4.8" fill="#34715b"/><circle cx="114.2" cy="105" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="105" r="4.8" fill="#34715b"/><circle cx="141.0" cy="105" r="4.8" fill="#34715b"/><circle cx="154.4" cy="105" r="4.8" fill="#34715b"/><circle cx="167.8" cy="105" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="105" r="4.8" fill="#34715b"/><circle cx="194.6" cy="105" r="4.8" fill="#34715b"/><circle cx="208.0" cy="105" r="4.8" fill="#34715b"/><circle cx="221.4" cy="105" r="4.8" fill="#34715b"/><circle cx="234.8" cy="105" r="4.8" fill="#34715b"/><circle cx="7.0" cy="119" r="4.8" fill="#34715b"/><circle cx="20.4" cy="119" r="4.8" fill="#34715b"/><circle cx="33.8" cy="119" r="4.8" fill="#34715b"/><circle cx="47.2" cy="119" r="4.8" fill="#34715b"/><circle cx="60.6" cy="119" r="4.8" fill="#34715b"/><circle cx="74.0" cy="119" r="4.8" fill="#34715b"/><circle cx="87.4" cy="119" r="4.8" fill="#34715b"/><circle cx="100.8" cy="119" r="4.8" fill="#34715b"/><circle cx="114.2" cy="119" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="119" r="4.8" fill="#34715b"/><circle cx="141.0" cy="119" r="4.8" fill="#34715b"/><circle cx="154.4" cy="119" r="4.8" fill="#34715b"/><circle cx="167.8" cy="119" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="119" r="4.8" fill="#34715b"/><circle cx="194.6" cy="119" r="4.8" fill="#34715b"/><circle cx="208.0" cy="119" r="4.8" fill="#34715b"/><circle cx="221.4" cy="119" r="4.8" fill="#34715b"/><circle cx="234.8" cy="119" r="4.8" fill="#34715b"/><circle cx="7.0" cy="133" r="4.8" fill="#34715b"/><circle cx="20.4" cy="133" r="4.8" fill="#34715b"/><circle cx="33.8" cy="133" r="4.8" fill="#34715b"/><circle cx="47.2" cy="133" r="4.8" fill="#34715b"/><circle cx="60.6" cy="133" r="4.8" fill="#34715b"/><circle cx="74.0" cy="133" r="4.8" fill="#34715b"/><circle cx="87.4" cy="133" r="4.8" fill="#34715b"/><circle cx="100.8" cy="133" r="4.8" fill="#34715b"/><circle cx="114.2" cy="133" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="133" r="4.8" fill="#34715b"/><circle cx="141.0" cy="133" r="4.8" fill="#34715b"/><circle cx="154.4" cy="133" r="4.8" fill="#34715b"/><circle cx="167.8" cy="133" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="133" r="4.8" fill="#34715b"/><circle cx="194.6" cy="133" r="4.8" fill="#34715b"/><circle cx="208.0" cy="133" r="4.8" fill="#34715b"/><circle cx="221.4" cy="133" r="4.8" fill="#34715b"/><circle cx="234.8" cy="133" r="4.8" fill="#34715b"/><circle cx="7.0" cy="147" r="4.8" fill="#34715b"/><circle cx="20.4" cy="147" r="4.8" fill="#34715b"/><circle cx="33.8" cy="147" r="4.8" fill="#34715b"/><circle cx="47.2" cy="147" r="4.8" fill="#34715b"/><circle cx="60.6" cy="147" r="4.8" fill="#34715b"/><circle cx="74.0" cy="147" r="4.8" fill="#34715b"/><circle cx="87.4" cy="147" r="4.8" fill="#34715b"/><circle cx="100.8" cy="147" r="4.8" fill="#34715b"/><circle cx="114.2" cy="147" r="4.8" fill="#b55335"/><circle cx="127.60000000000001" cy="147" r="4.8" fill="#b55335"/><circle cx="141.0" cy="147" r="4.8" fill="#b55335"/><circle cx="154.4" cy="147" r="4.8" fill="#b55335"/><circle cx="167.8" cy="147" r="4.8" fill="#b55335"/><circle cx="181.20000000000002" cy="147" r="4.8" fill="#b55335"/><circle cx="194.6" cy="147" r="4.8" fill="#b55335"/><circle cx="208.0" cy="147" r="4.8" fill="#b55335"/><circle cx="221.4" cy="147" r="4.8" fill="#b55335"/><circle cx="234.8" cy="147" r="4.8" fill="#b55335"/><circle cx="7.0" cy="161" r="4.8" fill="#b55335"/><circle cx="20.4" cy="161" r="4.8" fill="#b55335"/><circle cx="33.8" cy="161" r="4.8" fill="#b55335"/><circle cx="47.2" cy="161" r="4.8" fill="#b55335"/><circle cx="60.6" cy="161" r="4.8" fill="#b55335"/><circle cx="74.0" cy="161" r="4.8" fill="#b55335"/></svg></div><div><b>203 · With criteria</b><svg aria-hidden="true" viewBox="0 0 242 168"><circle cx="7.0" cy="7" r="4.8" fill="#34715b"/><circle cx="20.4" cy="7" r="4.8" fill="#34715b"/><circle cx="33.8" cy="7" r="4.8" fill="#34715b"/><circle cx="47.2" cy="7" r="4.8" fill="#34715b"/><circle cx="60.6" cy="7" r="4.8" fill="#34715b"/><circle cx="74.0" cy="7" r="4.8" fill="#34715b"/><circle cx="87.4" cy="7" r="4.8" fill="#34715b"/><circle cx="100.8" cy="7" r="4.8" fill="#34715b"/><circle cx="114.2" cy="7" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="7" r="4.8" fill="#34715b"/><circle cx="141.0" cy="7" r="4.8" fill="#34715b"/><circle cx="154.4" cy="7" r="4.8" fill="#34715b"/><circle cx="167.8" cy="7" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="7" r="4.8" fill="#34715b"/><circle cx="194.6" cy="7" r="4.8" fill="#34715b"/><circle cx="208.0" cy="7" r="4.8" fill="#34715b"/><circle cx="221.4" cy="7" r="4.8" fill="#34715b"/><circle cx="234.8" cy="7" r="4.8" fill="#34715b"/><circle cx="7.0" cy="21" r="4.8" fill="#34715b"/><circle cx="20.4" cy="21" r="4.8" fill="#34715b"/><circle cx="33.8" cy="21" r="4.8" fill="#34715b"/><circle cx="47.2" cy="21" r="4.8" fill="#34715b"/><circle cx="60.6" cy="21" r="4.8" fill="#34715b"/><circle cx="74.0" cy="21" r="4.8" fill="#34715b"/><circle cx="87.4" cy="21" r="4.8" fill="#34715b"/><circle cx="100.8" cy="21" r="4.8" fill="#34715b"/><circle cx="114.2" cy="21" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="21" r="4.8" fill="#34715b"/><circle cx="141.0" cy="21" r="4.8" fill="#34715b"/><circle cx="154.4" cy="21" r="4.8" fill="#34715b"/><circle cx="167.8" cy="21" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="21" r="4.8" fill="#34715b"/><circle cx="194.6" cy="21" r="4.8" fill="#34715b"/><circle cx="208.0" cy="21" r="4.8" fill="#34715b"/><circle cx="221.4" cy="21" r="4.8" fill="#34715b"/><circle cx="234.8" cy="21" r="4.8" fill="#34715b"/><circle cx="7.0" cy="35" r="4.8" fill="#34715b"/><circle cx="20.4" cy="35" r="4.8" fill="#34715b"/><circle cx="33.8" cy="35" r="4.8" fill="#34715b"/><circle cx="47.2" cy="35" r="4.8" fill="#34715b"/><circle cx="60.6" cy="35" r="4.8" fill="#34715b"/><circle cx="74.0" cy="35" r="4.8" fill="#34715b"/><circle cx="87.4" cy="35" r="4.8" fill="#34715b"/><circle cx="100.8" cy="35" r="4.8" fill="#34715b"/><circle cx="114.2" cy="35" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="35" r="4.8" fill="#34715b"/><circle cx="141.0" cy="35" r="4.8" fill="#34715b"/><circle cx="154.4" cy="35" r="4.8" fill="#34715b"/><circle cx="167.8" cy="35" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="35" r="4.8" fill="#34715b"/><circle cx="194.6" cy="35" r="4.8" fill="#34715b"/><circle cx="208.0" cy="35" r="4.8" fill="#34715b"/><circle cx="221.4" cy="35" r="4.8" fill="#34715b"/><circle cx="234.8" cy="35" r="4.8" fill="#34715b"/><circle cx="7.0" cy="49" r="4.8" fill="#34715b"/><circle cx="20.4" cy="49" r="4.8" fill="#34715b"/><circle cx="33.8" cy="49" r="4.8" fill="#34715b"/><circle cx="47.2" cy="49" r="4.8" fill="#34715b"/><circle cx="60.6" cy="49" r="4.8" fill="#34715b"/><circle cx="74.0" cy="49" r="4.8" fill="#34715b"/><circle cx="87.4" cy="49" r="4.8" fill="#34715b"/><circle cx="100.8" cy="49" r="4.8" fill="#34715b"/><circle cx="114.2" cy="49" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="49" r="4.8" fill="#34715b"/><circle cx="141.0" cy="49" r="4.8" fill="#34715b"/><circle cx="154.4" cy="49" r="4.8" fill="#34715b"/><circle cx="167.8" cy="49" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="49" r="4.8" fill="#34715b"/><circle cx="194.6" cy="49" r="4.8" fill="#34715b"/><circle cx="208.0" cy="49" r="4.8" fill="#34715b"/><circle cx="221.4" cy="49" r="4.8" fill="#34715b"/><circle cx="234.8" cy="49" r="4.8" fill="#34715b"/><circle cx="7.0" cy="63" r="4.8" fill="#34715b"/><circle cx="20.4" cy="63" r="4.8" fill="#34715b"/><circle cx="33.8" cy="63" r="4.8" fill="#34715b"/><circle cx="47.2" cy="63" r="4.8" fill="#34715b"/><circle cx="60.6" cy="63" r="4.8" fill="#34715b"/><circle cx="74.0" cy="63" r="4.8" fill="#34715b"/><circle cx="87.4" cy="63" r="4.8" fill="#34715b"/><circle cx="100.8" cy="63" r="4.8" fill="#34715b"/><circle cx="114.2" cy="63" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="63" r="4.8" fill="#34715b"/><circle cx="141.0" cy="63" r="4.8" fill="#34715b"/><circle cx="154.4" cy="63" r="4.8" fill="#34715b"/><circle cx="167.8" cy="63" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="63" r="4.8" fill="#34715b"/><circle cx="194.6" cy="63" r="4.8" fill="#34715b"/><circle cx="208.0" cy="63" r="4.8" fill="#34715b"/><circle cx="221.4" cy="63" r="4.8" fill="#34715b"/><circle cx="234.8" cy="63" r="4.8" fill="#34715b"/><circle cx="7.0" cy="77" r="4.8" fill="#34715b"/><circle cx="20.4" cy="77" r="4.8" fill="#34715b"/><circle cx="33.8" cy="77" r="4.8" fill="#34715b"/><circle cx="47.2" cy="77" r="4.8" fill="#34715b"/><circle cx="60.6" cy="77" r="4.8" fill="#34715b"/><circle cx="74.0" cy="77" r="4.8" fill="#34715b"/><circle cx="87.4" cy="77" r="4.8" fill="#34715b"/><circle cx="100.8" cy="77" r="4.8" fill="#34715b"/><circle cx="114.2" cy="77" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="77" r="4.8" fill="#34715b"/><circle cx="141.0" cy="77" r="4.8" fill="#34715b"/><circle cx="154.4" cy="77" r="4.8" fill="#34715b"/><circle cx="167.8" cy="77" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="77" r="4.8" fill="#34715b"/><circle cx="194.6" cy="77" r="4.8" fill="#34715b"/><circle cx="208.0" cy="77" r="4.8" fill="#34715b"/><circle cx="221.4" cy="77" r="4.8" fill="#34715b"/><circle cx="234.8" cy="77" r="4.8" fill="#34715b"/><circle cx="7.0" cy="91" r="4.8" fill="#34715b"/><circle cx="20.4" cy="91" r="4.8" fill="#34715b"/><circle cx="33.8" cy="91" r="4.8" fill="#34715b"/><circle cx="47.2" cy="91" r="4.8" fill="#34715b"/><circle cx="60.6" cy="91" r="4.8" fill="#34715b"/><circle cx="74.0" cy="91" r="4.8" fill="#34715b"/><circle cx="87.4" cy="91" r="4.8" fill="#34715b"/><circle cx="100.8" cy="91" r="4.8" fill="#34715b"/><circle cx="114.2" cy="91" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="91" r="4.8" fill="#34715b"/><circle cx="141.0" cy="91" r="4.8" fill="#34715b"/><circle cx="154.4" cy="91" r="4.8" fill="#34715b"/><circle cx="167.8" cy="91" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="91" r="4.8" fill="#34715b"/><circle cx="194.6" cy="91" r="4.8" fill="#34715b"/><circle cx="208.0" cy="91" r="4.8" fill="#34715b"/><circle cx="221.4" cy="91" r="4.8" fill="#34715b"/><circle cx="234.8" cy="91" r="4.8" fill="#34715b"/><circle cx="7.0" cy="105" r="4.8" fill="#34715b"/><circle cx="20.4" cy="105" r="4.8" fill="#34715b"/><circle cx="33.8" cy="105" r="4.8" fill="#34715b"/><circle cx="47.2" cy="105" r="4.8" fill="#34715b"/><circle cx="60.6" cy="105" r="4.8" fill="#34715b"/><circle cx="74.0" cy="105" r="4.8" fill="#34715b"/><circle cx="87.4" cy="105" r="4.8" fill="#34715b"/><circle cx="100.8" cy="105" r="4.8" fill="#34715b"/><circle cx="114.2" cy="105" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="105" r="4.8" fill="#34715b"/><circle cx="141.0" cy="105" r="4.8" fill="#34715b"/><circle cx="154.4" cy="105" r="4.8" fill="#34715b"/><circle cx="167.8" cy="105" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="105" r="4.8" fill="#34715b"/><circle cx="194.6" cy="105" r="4.8" fill="#34715b"/><circle cx="208.0" cy="105" r="4.8" fill="#34715b"/><circle cx="221.4" cy="105" r="4.8" fill="#34715b"/><circle cx="234.8" cy="105" r="4.8" fill="#34715b"/><circle cx="7.0" cy="119" r="4.8" fill="#34715b"/><circle cx="20.4" cy="119" r="4.8" fill="#34715b"/><circle cx="33.8" cy="119" r="4.8" fill="#34715b"/><circle cx="47.2" cy="119" r="4.8" fill="#34715b"/><circle cx="60.6" cy="119" r="4.8" fill="#34715b"/><circle cx="74.0" cy="119" r="4.8" fill="#34715b"/><circle cx="87.4" cy="119" r="4.8" fill="#34715b"/><circle cx="100.8" cy="119" r="4.8" fill="#34715b"/><circle cx="114.2" cy="119" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="119" r="4.8" fill="#34715b"/><circle cx="141.0" cy="119" r="4.8" fill="#34715b"/><circle cx="154.4" cy="119" r="4.8" fill="#34715b"/><circle cx="167.8" cy="119" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="119" r="4.8" fill="#34715b"/><circle cx="194.6" cy="119" r="4.8" fill="#34715b"/><circle cx="208.0" cy="119" r="4.8" fill="#34715b"/><circle cx="221.4" cy="119" r="4.8" fill="#34715b"/><circle cx="234.8" cy="119" r="4.8" fill="#34715b"/><circle cx="7.0" cy="133" r="4.8" fill="#34715b"/><circle cx="20.4" cy="133" r="4.8" fill="#34715b"/><circle cx="33.8" cy="133" r="4.8" fill="#34715b"/><circle cx="47.2" cy="133" r="4.8" fill="#34715b"/><circle cx="60.6" cy="133" r="4.8" fill="#34715b"/><circle cx="74.0" cy="133" r="4.8" fill="#34715b"/><circle cx="87.4" cy="133" r="4.8" fill="#34715b"/><circle cx="100.8" cy="133" r="4.8" fill="#34715b"/><circle cx="114.2" cy="133" r="4.8" fill="#34715b"/><circle cx="127.60000000000001" cy="133" r="4.8" fill="#34715b"/><circle cx="141.0" cy="133" r="4.8" fill="#34715b"/><circle cx="154.4" cy="133" r="4.8" fill="#34715b"/><circle cx="167.8" cy="133" r="4.8" fill="#34715b"/><circle cx="181.20000000000002" cy="133" r="4.8" fill="#34715b"/><circle cx="194.6" cy="133" r="4.8" fill="#34715b"/><circle cx="208.0" cy="133" r="4.8" fill="#34715b"/><circle cx="221.4" cy="133" r="4.8" fill="#34715b"/><circle cx="234.8" cy="133" r="4.8" fill="#34715b"/><circle cx="7.0" cy="147" r="4.8" fill="#34715b"/><circle cx="20.4" cy="147" r="4.8" fill="#34715b"/><circle cx="33.8" cy="147" r="4.8" fill="#34715b"/><circle cx="47.2" cy="147" r="4.8" fill="#34715b"/><circle cx="60.6" cy="147" r="4.8" fill="#34715b"/><circle cx="74.0" cy="147" r="4.8" fill="#34715b"/><circle cx="87.4" cy="147" r="4.8" fill="#34715b"/><circle cx="100.8" cy="147" r="4.8" fill="#34715b"/><circle cx="114.2" cy="147" r="4.8" fill="#3469a0"/><circle cx="127.60000000000001" cy="147" r="4.8" fill="#3469a0"/><circle cx="141.0" cy="147" r="4.8" fill="#3469a0"/><circle cx="154.4" cy="147" r="4.8" fill="#3469a0"/><circle cx="167.8" cy="147" r="4.8" fill="#3469a0"/><circle cx="181.20000000000002" cy="147" r="4.8" fill="#3469a0"/><circle cx="194.6" cy="147" r="4.8" fill="#3469a0"/><circle cx="208.0" cy="147" r="4.8" fill="#3469a0"/><circle cx="221.4" cy="147" r="4.8" fill="#3469a0"/><circle cx="234.8" cy="147" r="4.8" fill="#3469a0"/><circle cx="7.0" cy="161" r="4.8" fill="#3469a0"/><circle cx="20.4" cy="161" r="4.8" fill="#3469a0"/><circle cx="33.8" cy="161" r="4.8" fill="#3469a0"/><circle cx="47.2" cy="161" r="4.8" fill="#3469a0"/><circle cx="60.6" cy="161" r="4.8" fill="#3469a0"/></svg></div></div><div class="dotkey"><b>− 16 left</b><b>+ 15 joined</b></div>
<figcaption>Each dot represents one message. The 188 green dots appear in both lists.</figcaption>
</figure>
<p>If I’d seen just the totals, I’d have thought we’d made almost no difference. Yet <strong>31 messages moved on or off</strong> our review list. Sixteen came off it and fifteen joined it.</p>
<p>One message that came off the list read “Ordered awhile back, what is the ETA in the US?” I’d still want to check that order.</p>
<details class="changes"><summary>Read the 16 messages that left the list</summary><small>Probability of “yes” before and after adding criteria. The cutoff stays at 50%.</small><div><span>“A cheque deposit hasn&#x27;t posted to my account, when will my balance update?”</span><b>77.07% → 46.09%</b></div><div><span>“I got some cash of an ATM earlier but this shows up as pending in the app. How can this be still pending, I&#x27;ve got the cash already?”</span><b>58.65% → 46.70%</b></div><div><span>“I received cash from the ATM earlier, but this shows up as pending in the app.  I&#x27;ve got the cash already.  How can this be still pending?”</span><b>60.04% → 42.56%</b></div><div><span>“I&#x27;m not quite understanding why my cash withdrawal is showing as pending.”</span><b>54.95% → 44.84%</b></div><div><span>“Did my refund go through? It&#x27;s not on my statement.”</span><b>69.17% → 29.52%</b></div><div><span>“I need my card now!”</span><b>68.74% → 47.84%</b></div><div><span>“How can I get the cash deposit to show up on my account?”</span><b>53.93% → 20.12%</b></div><div><span>“Where is my cash deposit?”</span><b>52.31% → 33.37%</b></div><div><span>“Why is my refund missing from my  statement?”</span><b>51.28% → 44.50%</b></div><div><span>“My refund doesn&#x27;t seem to be showing on my statement.”</span><b>55.47% → 46.23%</b></div><div><span>“I have a pending payment from stuff I bought this morning.”</span><b>58.01% → 46.45%</b></div><div><span>“Why can&#x27;t I see a recent refund in my statement?”</span><b>54.19% → 41.94%</b></div><div><span>“What does it mean when my top up is saying  still pending?”</span><b>61.39% → 39.36%</b></div><div><span>“Could you explain why my top-up has gone through yet?”</span><b>56.41% → 43.03%</b></div><div><span>“Why is my ATM cash withdrawal showing up as a pending transaction?”</span><b>50.61% → 28.53%</b></div><div><span>“Ordered awhile back, what is the ETA in the US?”</span><b>61.47% → 42.48%</b></div></details><details class="changes"><summary>Read the 15 messages that joined it</summary><small>Probability of “yes” before and after adding criteria. The cutoff stays at 50%.</small><div><span>“My transfer is pending.”</span><b>44.39% → 54.76%</b></div><div><span>“Hey I tried to get some money out earlier but the machine didn&#x27;t work. Now just saw the transaction still seems in progress! Can you please check what&#x27;s going there, seems something is broken, I don&#x27;t want to be charged for money that I haven&#x27;t actually received!”</span><b>34.72% → 65.53%</b></div><div><span>“i was supposed to get a refund but my balance hasn&#x27;t changed, why not?”</span><b>29.72% → 64.98%</b></div><div><span>“The top-up is pending.”</span><b>40.39% → 52.82%</b></div><div><span>“I made a deposit of cash and check that has not been added to my balance.”</span><b>48.98% → 58.33%</b></div><div><span>“I did a transfer to my account but it doesn&#x27;t show up”</span><b>4.00% → 54.15%</b></div><div><span>“Hi,I tried to get some money out but the machine was not working .The transaction still seems in progress! Can you please check what&#x27;s going on.I don&#x27;t want to be charged for money that I did not received.”</span><b>25.38% → 65.57%</b></div><div><span>“I understand that this is extremely late. After going over my transactions for the last couple of months I noticed a large charge that I&#x27;m sure I did not make. Is there anyway I can still dispute this?”</span><b>36.16% → 58.97%</b></div><div><span>“I made a transfer and it doesnt&#x27; show up in my account.”</span><b>37.20% → 55.37%</b></div><div><span>“My ATM got stuck and I&#x27;m not sure what to do.”</span><b>8.02% → 62.77%</b></div><div><span>“Why has my payment not gone through?”</span><b>33.50% → 55.37%</b></div><div><span>“What is stopping my money from transferring?”</span><b>18.75% → 56.50%</b></div><div><span>“What should I do with my atm that got stuck?”</span><b>12.97% → 65.95%</b></div><div><span>“My refund is missing”</span><b>45.66% → 59.35%</b></div><div><span>“I have a pending cash withdrawal”</span><b>27.48% → 53.20%</b></div></details>
<h2>How would you write better criteria?</h2>
<p>I went back to the message about the stuck cash machine. I wanted the model to distinguish a transaction that’s taking too long from a machine that’s jammed. Here’s what we tried.</p>
<div class="slipbox" id="rewrite">
<span class="dm-tag">Same question · Has the customer waited longer than expected?</span>
<h3>Original criteria</h3><p><b>Include</b> · They report something late, stuck or taking too long, including a missed promised date.</p><p><b>Exclude</b> · Ordinary timing questions, future expectations or a problem with no evidence of delay.</p><div class="meter"><div>“My ATM got stuck…” <strong>62.77%</strong></div><div class="track"><i style="width:62.77061%"></i></div></div><h3>Revised criteria</h3><p><b>Include</b> · The customer indicates the wait has exceeded expectations, for example a transfer still pending past a promised date or a delivery they say is taking too long.</p><p><b>Exclude</b> · Routine timing questions, future concerns or problems without evidence of an unexpected wait. A card physically stuck in a cash machine alone does not count.</p><div class="meter"><div>“My ATM got stuck…” <strong>1.25%</strong></div><div class="track"><i style="width:1.25437%"></i></div></div><small>The gold line marks our 50% cutoff. Each bar shows the probability of an unexpected wait.</small>
</div>
<p>We sent all 3,080 messages through Standard again. With the revised criteria, 38 messages left the list and two joined it. The message about the stuck ATM came off. So did “i have not received my card”. Would you want someone to check that order?</p>
<p>Here’s how I’d write the next version with the support team.</p>
<ol class="advice">
<li><strong>Describe what happened.</strong> “The promised date has passed” gives the model more to work with than “stuck”.</li>
<li><strong>Give it two examples that sound alike.</strong> A transfer stuck in processing past its deadline counts. A card stuck in a machine needs help for a different reason.</li>
<li><strong>Agree on the difficult cases.</strong> Does “I haven’t received my card” deserve a check even when we don’t know the delivery date? Decide that with the people who will act on the answer.</li>
<li><strong>Read what changed.</strong> Keep a few messages aside while you write. Try the new wording on those too. We already knew about the ATM when we wrote our revision.</li>
</ol>
<h2>Who gets a second look?</h2>
<p>Your colleague has time to review 150 messages. The original criteria gave you 203. You can shorten that list without asking the model anything again.</p>
<p>The minimum probability your app accepts is called a <strong>threshold</strong>. Ours was 50%. Raise it to 70% and watch what happens to the customer asking about a refund.</p>
<section class="desk" id="desk">
<span class="dm-tag">3,080 messages · Standard 1.3</span>
<p class="queue-question">Has this customer already experienced a longer wait than they expected?</p>
<div class="countline"><strong id="total"></strong> <span>for review</span></div>
<div class="switch" id="filters"><button>Original criteria</button><button>Question alone</button><button>Revised criteria</button></div>
<label for="limit">Minimum probability of “yes” <output id="cut" for="limit"></output></label>
<input type="range" id="limit" min="0" max="100" value="50">
<div class="ends"><span>0% · All messages</span><span>100%</span></div>
<div class="switch" id="steps"><button>50%</button><button>70%</button><button>90%</button></div>
<div id="tickets" aria-live="polite"></div>
<small>These are saved answers to one <code>noul</code> question. The total covers the full inbox. We’ve shown three messages so you can follow them.</small></section>
<p>With Standard and the original criteria, the refund enquiry received 58%. At 70% it drops off the list. <strong>The model’s answer is still 58%.</strong> Only the rule in our app has changed.</p>
<p>Now keep the threshold at 70% and select “Question alone”. The model gave the same enquiry 80% without criteria. It’s back on the list.</p>
<h3>Which 150 would you read first?</h3>
<p>You could sort the messages from the highest probability of a delay to the lowest and work down the list. That gives you another way to see what the rewrite did.</p>
<div class="slipbox" id="rank"><span class="dm-tag">Position in the queue · Standard · 3,080 messages</span>
<p>We sorted the inbox twice, once with the original criteria and once with the revised wording. Position 1 means the highest probability of a delay.</p>
<div class="matrix"><div><span>Customer message</span><span>Original</span><span>Revised</span></div><div><span>i have not received my card</span><span>116</span><span>173</span></div><div><span>Why isn&#x27;t a recent refund on my statement?</span><span>185</span><span>186</span></div><div><span>My ATM got stuck and I&#x27;m not sure what to do.</span><span>174</span><span>1,086</span></div></div></div>
<p>“i have not received my card” moved from 116th to 173rd. If you have time for 150 messages, that customer loses their place. The refund enquiry barely moved, from 185th to 186th, even though its probability fell from 58% to 37%. With a 50% cutoff it would disappear too. <strong>When you rewrite the criteria, check whether your old cutoff still makes sense.</strong></p>
<h2>Could you switch to a cheaper model?</h2>
<p>These services charge for the text you send. They divide it into small pieces called <strong>tokens</strong>, which can be words or parts of words. At the prices we used, Perplexity charged one US cent per million input tokens for Flash 1.3 and two cents for Standard 1.3. We gave both the same 3,080 messages, the same question about unexpected waits and the same original criteria. At 50%, the totals looked close.</p>
<div class="slipbox"><span class="dm-tag">Who would get a follow-up?</span>
<div class="overlap"><div><b>29</b>Standard only</div><div><b>174</b>Both</div><div><b>19</b>Flash only</div></div>
<small>Standard flagged 203 messages. Flash flagged 193. The two lists differed on 48 messages.</small></div>
<p>Even when we took the top 203 from each model, switching to Flash replaced 24 messages with 24 others. We can tell you which customers would get a second look. Banking77 doesn’t tell us whose wait was actually overdue.</p>
<details class="slipbox"><summary>Compare both models with all three versions of the question</summary>
<p>Has this customer already experienced a longer wait than they expected? These counts use a 50% threshold.</p>
<div class="matrix"><div><span>Messages flagged</span><span>Standard</span><span>Flash</span></div><div><span>Question alone</span><span>204</span><span>128</span></div><div><span>Original criteria</span><span>203</span><span>193</span></div><div><span>Revised criteria</span><span>167</span><span>101</span></div></div>
<p>For “Why isn’t a recent refund on my statement?”, adding the original criteria moved Standard from 80% to 58% and Flash from 34% to 67%. The same extra detail moved their estimates in opposite directions.</p></details>
<h2 id="same-question">Would another model make the same decision?</h2>
<p>What happens when we take one question to three different providers?</p>
<p>We went back to the team investigating cash machines that pay out the wrong amount. For this experiment we used <code>choice</code>. We gave Jev, Perplexity Decision and Gemini Decision 2 the same two options.</p>
<section class="slipbox splitcase" id="withdrawal">
<span class="dm-tag">Customer message</span>
<blockquote>“My cash withdrawal was partly declined”</blockquote>
<strong>Does this customer report receiving the wrong amount of cash from an ATM?</strong>
<div class="boundaries"><div><b>Yes</b><span>The machine paid out a different amount from what the customer requested or what the bank debited. A partial payout counts.</span></div>
<div><b>No</b><span>Anything else, including a declined withdrawal, no cash, a fee or an exchange-rate complaint.</span></div></div>
<p>Would you count “partly declined” as a partial payout or a declined withdrawal?</p>
<div class="dm-tag">How the three models answered</div>
<div class="verdicts"><div><strong>TypeSafe Jev</strong><b>Yes</b><span>68.00% for “yes”</span></div><div><strong>Perplexity Decision</strong><b>Yes</b><span>61.50% for “yes”</span></div><div><strong>Gemini Decision 2</strong><b>No</b><span>49.45% for “yes”</span></div></div>
<small>Each percentage is the probability the model assigned to “yes”, even when it chose “no”.</small>
<p>Gemini Decision 2 came close to an even split. It gave “yes” 49.45% and “no” 50.55%.</p>
</section>
<p>I can see why a person might hesitate. Did the machine give the customer some of the money? Or did the bank decline the request before any cash came out?</p>
<p>I’d ask the customer, “How much did you ask for, and how much cash did you actually receive?” That’s information none of the models had.</p>
<p><strong>You can take the same question to another model.</strong> Before you let it route messages to a team, try a few where the wording leaves room for doubt. This is one we picked after seeing the answers. We’d need to look across the inbox to say how often the models disagree.</p>
<h2>Would you use the AI you already have?</h2>
<p>If your app already uses a general-purpose language model to draft replies, you could ask it the same question. We gave Google’s Gemini 3.5 Flash-Lite, a general-purpose model, the same message and criteria and asked for a structured “yes” or “no”. It chose “yes” for “partly declined”.</p>
<p>How much reading would each approach leave for the team? For this cash test, the Perplexity model was Standard and the Jev version was 1.14. We tried all four models across the 3,080 messages and compared them with a word search for terms such as “cash” and “withdraw”.</p>
<p>We chose the cash question for this comparison because Banking77 identifies 40 messages as reports of receiving the wrong amount. It has no equivalent label for unexpected waits. Those 40 give us a common reference, although the person who labelled a message could interpret it differently from you or me.</p>
<div class="qcompare">
<span class="dm-tag">One of the 40 messages</span>
<h3>“I asked for 100 but only got 20.”</h3>
<p>All four models picked it up. Our search for words like “cash” and “ATM” missed it. Can we be sure the customer meant a cash machine? We can’t. That’s how the collection labelled it.</p>
<div role="table" aria-label="Cost and results for 3,080 messages"><div role="row" class="qrow"><b role="columnheader">Method</b><b role="columnheader">Found<br>of 40</b><b role="columnheader">Other<br>labels</b><b role="columnheader">Cost in<br>US cents</b></div>
<div role="row" class="qrow"><span role="cell">Word search</span><span role="cell">33</span><span role="cell">311</span><span role="cell">0</span></div>
<div role="row" class="qrow"><span role="cell">Perplexity Decision</span><span role="cell">37</span><span role="cell">7</span><span role="cell" class="money" style="--bar:5.418381344307271%">0.79¢</span></div>
<div role="row" class="qrow"><span role="cell">Jev</span><span role="cell">36</span><span role="cell">7</span><span role="cell" class="money" style="--bar:32.441700960219485%">4.73¢</span></div>
<div role="row" class="qrow"><span role="cell">Gemini Decision 2</span><span role="cell">32</span><span role="cell">1</span><span role="cell" class="money" style="--bar:27.640603566529492%">4.03¢</span></div>
<div role="row" class="qrow"><span role="cell">Gemini 3.5 Flash-Lite</span><span role="cell">38</span><span role="cell">6</span><span role="cell" class="money" style="--bar:100.0%">14.58¢</span></div>
</div><small>Each row covers the whole collection. The bars compare the cost of the four models. “Other labels” counts messages the method also picked up that Banking77 put in a different category. Costs cover model calls only.</small>
</div>
<p>The word search left 344 messages for someone to read. Perplexity Decision picked 37 from the group of 40 and seven filed under other topics. Flash-Lite picked 38 from that group and six filed elsewhere.</p><p>Both lists came to <strong>44 messages</strong>. When we compared them, 43 appeared on both lists. Each model picked one the other left out.</p><p>Flash-Lite cost about 18 times as much as Perplexity Decision for this job. That’s a difference of about 14 US cents across the whole inbox. I’d want to read the messages each model missed before choosing between them.</p>
<p>Across the whole inbox, the price difference between those two models was about 14 cents. I’d want to read the messages they missed before deciding whether that saving was worth it.</p>
<details class="qfold"><summary>What exactly did we count?</summary>
<p>We asked whether the customer reported receiving the wrong amount of cash from an ATM. We included partial payouts and excluded fees, exchange rates, declined withdrawals and cases where no cash came out.</p>
<p>One message all four missed was “Will declined funds I tried to withdraw be returned to me?” Banking77 put it among the 40. We’d specifically excluded declined withdrawals, so I agree with the models on that one.</p><p>The categories can overlap, too. One person asked about exchange rates and also said the cash amount seemed wrong. Banking77 filed it under exchange rates.</p>
<p>Our broad search included ATM, ATMs, cash, money machine and words beginning with “withdraw” or “cashpoint”. Adding a second requirement for words such as “wrong”, “less” or “amount” cut the list to 52 and found 26 of the 40.</p>
<p>We used Perplexity’s pplx-decider-v1.3, TypeSafe’s Jev 1.14.0, Gemini Decision 2 and Gemini 3.5 Flash-Lite. Each received the same question and criteria, one message per request. Flash-Lite returned structured JSON. We used the tokens each service reported and its published rates on 19 December 2026. Different questions, message lengths and prices will change the comparison.</p>
<p>Rates from <a href="https://docs.perplexity.ai/docs/getting-started/pricing">Perplexity</a>, <a href="https://docs.typesafe.ai/models">TypeSafe</a> and <a href="https://aistudio.google.com/docs/pricing">Google</a>.</p></details>


<h2>What does the next question cost?</h2>
<p>“My replacement card was due yesterday. I fly tonight and have no other way to pay.” We wanted to know about a delay, which team to call and how urgently to act. If you ask separately, you send the conversation three times. Group the questions and you can send it once.</p>
<p>We tried both approaches with 24 short messages, including the one about the flight. Then we tried again with the longer chats. The figures below add up the input tokens for three runs of each set, so each model returned 72 sets of answers per format.</p>
<div class="slipbox" id="savings">
<span class="dm-tag">Input tokens saved by asking three questions together</span>
<div class="switch" id="lengthcost"><button>Short messages</button><button>Longer chats</button></div>
<div id="savingsview" aria-live="polite"></div>
<small>Each bar compares three calls with one. The two Jev versions reported identical token counts, as did the two Perplexity versions, so we’ve shown each pair together. Prices can still differ.</small>
</div>
<p>Grouping saved between 24% and 53% on short messages and between 49% and 58% on longer chats. With more text to send, there was more to save.</p>
<p>There’s a catch. Take this request for a bank transfer.</p>
<blockquote>“My scheduled transfer is set for tomorrow. Can you change the reference?”</blockquote>
<p>On our scale, 1 meant routine help and 2 meant immediate attention. Suppose we alert a colleague at 1.5. Standard gave this message <strong>1.64</strong> when we asked about urgency alone and <strong>1.22</strong> when we included the delay and team questions. The alert would go out only in the first case.</p>
<p>That happened on all three attempts. It was the only one of the 48 messages where grouping changed one of Standard’s decisions under our rules. <strong>If your app asks three questions together, test them together.</strong></p>
<details class="slipbox"><summary>How we tested grouping, including speed and consistency</summary>
<p>We wrote 24 support cases. For each, we also made a longer chat by adding the same conversation about finding support before the customer’s message. We sent each version to each model three times in both formats. These are 48 variations on 24 cases, separate from Banking77.</p>
<p>We used a 50% cutoff for delay, the chosen team and the nearest urgency level. Grouping changed at least one of those outcomes in three variants for Flash, one for Standard and none for Jev 1.14, Jev 1.16 or Gemini Decision 2. Individual scores could still move.</p>
<p>For two rounds we sent separate requests one after another. For the third we sent them concurrently. Grouping beat sequential calls in our tests. Concurrent calls often came close. On Flash, the median was 307 milliseconds either way in that third round. These times include the network.</p>
<p>On longer chats, Standard and Flash each counted 62,208 input tokens separately and 28,320 grouped across 72 sets. Extra questions still cost tokens. Grouping several questions about one conversation is different from submitting many conversations to a batch service.</p></details>
<h2>What would you start checking?</h2>
<p>When I first heard about Jev, I wondered, “Isn’t this a fancy classifier?”</p>
<p>A classifier sorts things into categories. For about five US cents, Jev sorted 3,080 messages according to whether someone reported getting the wrong amount of cash. Then we saw how little it could cost to ask more questions about the same conversation. What else could we afford to ask about every message?</p>
<aside class="qjev">
<span class="dm-tag">Jevons paradox</span>
<p>In 1865, <a href="https://dev.oll.libertyfund.org/titles/jevons-the-coal-question/read">William Stanley Jevons</a> argued that more efficient steam engines could make steam power useful in so many more places that people would burn more coal overall. I later discovered that <a href="https://typesafe.ai/blog/introducing-system-one-models-and-jev">TypeSafe named Jev after him</a>.</p>
<p>Imagine it costs $1 to ask one question about every message in your inbox. Then the price drops to 10 cents for the same job. You’d save 90 cents if you stopped there. What if the lower price makes it worth asking twenty different questions instead?</p>
<div class="bill"><div>Before · 1 check <b>$1</b><i></i></div><div>After · 20 checks <b>$2</b><i></i></div></div>
<p>Each check costs a tenth as much. You use so many more that your bill doubles. That’s an illustration of the idea. We haven’t measured how a support team would respond to a price cut.</p></aside>
<p>So far we’ve looked at what the customer wrote. I’d like to try checking our own replies before we send them. <strong>Are we about to ask a customer to do something they’ve already tried?</strong></p>
<div class="slipbox"><span class="dm-tag">Try this in a chat with your AI assistant</span>
<div id="sample">Customer — “I’ve reinstalled the app twice and I still can’t log in.”

Draft reply — “Please reinstall the app and try again.”

Does the reply ask the customer to repeat something they’ve already tried? Count an action they say they completed. Exclude actions they’ve only asked about. Answer yes or no and quote the words you used.</div>
<button id="copytext">Copy example</button> <span role="status" id="copied"></span></div>
<p>Keep the draft reply asking the customer to reinstall the app. Change only the customer’s message to “I still can’t log in. Should I reinstall the app?” Would you expect the answer to change?</p>
<p>The customer’s message and the proposed reply together form the <strong>state</strong>. The <strong>instructions</strong> ask whether we’re repeating advice. The <strong>criteria</strong> draw a line between asking about a step and having tried it.</p>
<p>I’d expect “yes” for “I’ve reinstalled the app twice” and “no” for “Should I reinstall the app?” In the first case I’d show the customer’s earlier attempt to the person writing the reply, so they could suggest a different next step. Think of the last time you had to tell a support team, “I’ve already done that.” That’s the exchange I’d like to save someone.</p>
<details class="slipbox"><summary>Where can I find other decision models?</summary>
<p>OpenRouter’s <a href="https://openrouter.ai/models?output_modalities=decisions">decision model catalogue</a> includes several versions of some models. Its <a href="https://openrouter.ai/docs/guides/features/decisions">Decisions API guide</a> also describes options from Cloudflare, Inception and Liquid AI. We haven’t tested those here.</p>
<p>For the three providers we tried, you can compare the examples from <a href="https://docs.typesafe.ai/introduction">TypeSafe</a>, <a href="https://docs.perplexity.ai/docs/decisions/decisions">Perplexity</a> and <a href="https://aistudio.google.com/docs/decisions-api">Google</a>. Look for where the message goes and how each question is described.</p></details>
<p class="credit">Examples from <a href="https://huggingface.co/datasets/PolyAI/banking77">Banking77 by PolyAI</a> under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. We selected and regrouped the messages, adjusted typography and added our own tests.</p>
