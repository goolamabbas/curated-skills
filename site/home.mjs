const drawings = [
`<g transform="rotate(-10 66 55)"><rect x="25" y="12" width="73" height="84" rx="4" fill="#fffdf3"/><path d="M38 31h44M38 43h34M38 55h44M38 67h28"/><path stroke="#dba053" stroke-width="7" d="M38 78h32"/></g><g transform="rotate(33 91 57)"><path fill="#edb559" d="M85 16h13v69l-6 15-7-15Z"/><path d="M85 25h13M85 82h13M91 82V26"/><path fill="currentColor" d="M89 94h5l-2 6Z"/></g>`,
`<circle cx="55" cy="49" r="39" fill="#f8fbfa"/><ellipse cx="55" cy="49" rx="18" ry="39"/><path d="M16 49h78M24 26q31 14 62 0M24 72q31-14 62 0"/><circle cx="79" cy="65" r="25" fill="#d7e9f2" fill-opacity=".84" stroke-width="4"/><path d="M97 83l19 19" stroke-width="10"/><path d="M63 62q2-10 13-13" stroke="white" stroke-width="5"/>`,
`<rect x="12" y="16" width="98" height="73" rx="7" fill="#fffdf7"/><path d="M12 34h98M24 25h1m7 0h1m7 0h1" stroke-width="3"/><path d="m40 50-12 10 12 10m12 0 8-20m10 0 12 10-12 10"/><path fill="#e2ac6c" d="m81 66 35 16-15 5-6 16Z"/>`]
const art=i=>`<svg viewBox="0 0 128 112" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.4">${drawings[i]}</svg>`
const guides = [
['everyday','Writing and thinking','Can you make a stronger case with the same facts?'],
['search','Searching the web','What if you kept your AI assistant and changed its search engine?'],
['craft','Building with AI','Which instructions does your coding assistant really need?']]
const skill=(id,label)=>`<a class="go" href="skills/${id}/index.html">${label} →</a>`
const letter=`<div class="subject">
  <small>Original subject</small>
  <p>Thoughts on the Q1 website refresh</p>
  <small>Rewritten with Minto</small>
  <p>Q1 website refresh: <mark>pause redesign to fix sign-up first?</mark></p></div>`
const craft=`<section id="skills-craft" class="chapter case">
<div>
  <small>Building with AI &nbsp; / &nbsp; AGENTS.md Author</small>
  <h2>What belongs in AGENTS.md?</h2>
  <p>You want to change a description on the homepage. Your assistant finds two files that describe the skill. Would you trust the project instructions?</p>
  ${skill('agents-md-author','Try the homepage edit')}</div>
<div class="subject">
  <small>The project instructions</small>
  <p>“Homepage layout and skill cards live in <code>site/build.mjs</code>.”</p>
  <small>The other file your assistant found</small>
  <p><code>site/home.mjs</code></p>
</div></section>`
const end=`<section id="installation" class="endcap">
  <div id="install">
  <small id="basics">Getting started</small>
  <h2>What’s a skill?</h2>
  <p>A skill is a set of instructions your AI assistant can reuse. Once you’ve installed Minto, for example, you can ask it to review a proposal without explaining the Pyramid Principle each time.</p><a class="go" href="install.html">All skills &amp; downloads →</a></div>
<div id="about">
  <small>Yusuf Goolamabbas</small>
  <h2>Why I’m building this</h2>
  <p>I often find out what I think by trying to explain it to someone else. Here I share examples you can try for yourself and the instructions I use with my AI assistants.</p><a class="go" href="https://goolamabbas.substack.com/" target="_blank" rel="noopener noreferrer">Read my Substack ↗</a></div></section>`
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
${skill('minto','Compare the two emails')}</div>${letter}</div></section>`
  return `<div class="collection">${lead}${writing}${search}${craft}${end}</div>`
}
