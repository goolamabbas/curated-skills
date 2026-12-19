const drawings = [
`<g transform="rotate(-10 66 55)"><rect x="25" y="12" width="73" height="84" rx="4" fill="#fffdf3"/><path d="M38 31h44M38 43h34M38 55h44M38 67h28"/><path stroke="#dba053" stroke-width="7" d="M38 78h32"/></g><g transform="rotate(33 91 57)"><path fill="#edb559" d="M85 16h13v69l-6 15-7-15Z"/><path d="M85 25h13M85 82h13M91 82V26"/><path fill="currentColor" d="M89 94h5l-2 6Z"/></g>`,
`<path d="M64 23v17M64 70v11H23v9M64 81h41v9M64 81v9"/><path fill="#fffefa" d="M64 31l24 21-24 21-24-21Z"/><circle cx="64" cy="16" r="9" fill="#edb559"/><rect x="12" y="89" width="22" height="16" rx="4" fill="#fffefa"/><rect x="53" y="89" width="22" height="16" rx="4" fill="#fffefa"/><rect x="94" y="89" width="22" height="16" rx="4" fill="#edb559"/><path d="m57 52 5 5 10-11"/>`,
`<circle cx="55" cy="49" r="39" fill="#f8fbfa"/><ellipse cx="55" cy="49" rx="18" ry="39"/><path d="M16 49h78M24 26q31 14 62 0M24 72q31-14 62 0"/><circle cx="79" cy="65" r="25" fill="#d7e9f2" fill-opacity=".84" stroke-width="4"/><path d="M97 83l19 19" stroke-width="10"/><path d="M63 62q2-10 13-13" stroke="white" stroke-width="5"/>`,
`<rect x="12" y="16" width="98" height="73" rx="7" fill="#fffdf7"/><path d="M12 34h98M24 25h1m7 0h1m7 0h1" stroke-width="3"/><path d="m40 50-12 10 12 10m12 0 8-20m10 0 12 10-12 10"/><path fill="#e2ac6c" d="m81 66 35 16-15 5-6 16Z"/>`]
const art=i=>`<svg viewBox="0 0 128 112" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.4">${drawings[i]}</svg>`
const guides = [
['everyday','Writing and thinking','Can you make a stronger case with the same facts?'],
['decisions','Decision models','If a check cost a fraction of a cent, what would you start checking?'],
['search','Searching the web','What if you kept your AI assistant and changed its search engine?'],
['craft','Building with AI','Which instructions does your coding assistant really need?']]
const skill=(id,label)=>`<a class="go" href="skills/${id}/index.html">${label} →</a>`
const letter=`<div class="subject">
  <small>Original subject</small>
  <p>Thoughts on the Q1 website refresh</p>
  <small>Rewritten with Minto</small>
  <p>Q1 website refresh: <mark>pause redesign to fix sign-up first?</mark></p></div>`
const reading=`<div class="duo">
<div>
  <small>Reading the news</small>
  <h3>Who benefits from this story?</h3>
  <p>A company gains when bad news breaks about a rival. What would it take to show that it helped spread the story?</p>${skill('xray','Examine a headline with Xray')}</div>
<div>
  <small>Before you publish</small>
  <h3>What have you left unsaid?</h3>
  <p>The assistant that helped write your draft knows what you meant. Give it to a fresh chat and see where a newcomer gets lost.</p>${skill('cold-eyes-audit','Try a Cold-Eyes Audit')}</div></div>`
const specialists=`<div class="duo specialists" id="specialists">
<div>
  <small>Perplexity Decisions</small>
  <h3>Will your newsletter still go out?</h3>
  <p>You’re on the free plan. On 20 February you scheduled your newsletter for 10 March. Then your email service sent this notice, effective 1 March.</p>
  <div class="slip">
  <small>Notice to subscribers</small>“The free plan retires timed delivery.”</div>${skill('pplx-decision','Try three versions of the notice')}</div>
<div>
  <small>Gemini Decisions</small>
  <h3>Which mug went down first?</h3>
  <p>Watch five seconds of video. Change only the soundtrack. Does the model still see the same thing?</p>
  <img src="skills/gemini-decision/lesson/still.jpg" alt="Red and blue mugs from the demonstration" loading="lazy">${skill('gemini-decision','Watch the demonstration')}</div></div>`
const craft=`<section id="skills-craft" class="chapter">
  <small>Building with AI</small>
  <h2>Who needs to understand your project?</h2>
<div class="duo">
  <div>
  <small>Your coding assistant</small>
  <h3>What belongs in AGENTS.md?</h3>
  <p>Some rules belong in a test. Others, like when to ask before publishing, belong where your assistant will see them.</p>${skill('agents-md-author','Review your project instructions')}</div>
<div>
  <small>Your next reader</small>
  <h3>Could someone use what you built?</h3>
  <p>Turn a README into a guide that walks people through their first useful task. This collection is one example of what that can look like.</p>${skill('github-pages-guide','Build a GitHub Pages guide')}</div></div></section>`
const end=`<section id="installation" class="endcap">
  <div id="install">
  <small id="basics">Getting started</small>
  <h2>What’s a skill?</h2>
  <p>A skill is a set of instructions your AI assistant can reuse. Once you’ve installed Minto, for example, you can ask it to review a proposal without explaining the Pyramid Principle each time.</p><a class="go" href="install.html">All skills &amp; downloads →</a></div>
<div id="about">
  <small>Yusuf Goolamabbas</small>
  <h2>Why I’m building this</h2>
  <p>If I change only the soundtrack of a video, will AI give me a different answer about which mug landed first? That’s the sort of question that gets me curious enough to run an experiment. I share <a href="skills/gemini-decision/index.html">the clips</a> so you can judge for yourself.</p><a class="go" href="https://goolamabbas.substack.com/" target="_blank" rel="noopener noreferrer">Read my Substack ↗</a></div></section>`
export function homepage(search) {
  const lead=`<header class="intro">
  <small>Guides by Yusuf Goolamabbas</small>
  <h1>What else could you do with <i>AI?</i></h1>
<p>Pick a question and try an example. If you like the approach, a skill lets your AI assistant reuse it.</p>
  <div class="minor">Read any guide without installing anything. <a href="#basics">What’s a skill?</a></div></header>
<nav id="skills" aria-label="Browse the guides" class="directory">${guides.map(([id,title,q],i)=>`<a href="#skills-${id}">${art(i)}<div><strong>${title}</strong><span>${q}</span></div><b aria-hidden="true">↓</b></a>`).join('')}</nav>`
  const writing=`<section class="chapter" id="skills-everyday"><span id="example"></span>
  <div class="case">
  <div>
  <small>Writing and thinking &nbsp; / &nbsp; Minto</small>
<h2>What can a subject line tell your manager?</h2>
<p>An agency has quoted $18,000 to redesign your website. You want to fix one sign-up screen first. Which email makes your proposal clear before your manager opens it?</p>
${skill('minto','Compare the two emails')}</div>${letter}</div>${reading}</section>`
  const family=`<section class="decision-family" id="skills-decisions">
<div class="dm-feature">
  <div>
  <small>Decision models</small>
  <h2>Understanding Decision Models</h2>
<p>Your events app helps people find talks they can watch from home. The organiser has just changed the announcement. Does the conference still belong on the list?</p>
<a class="dm-go" href="understanding-decision-models/index.html">Compare your answer with five models →</a></div>
<a class="dm-ticket" href="understanding-decision-models/index.html"><span class="dm-tag">Your listing</span><span class="dm-quote">“You can join online.”</span><span class="dm-rule"></span><span class="dm-tag">The organiser’s update</span><span class="update">“Register online for the conference. A link to your booking will arrive by email.”</span><strong>Keep the claim, change it or find out more?</strong></a></div>
${specialists}</section>`
  return `<div class="collection">${lead}${writing}${family}${search}${craft}${end}</div>`
}
