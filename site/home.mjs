const skill=(id,label)=>`<a class="go" href="skills/${id}/index.html">${label} →</a>`
const letter=`<div class="subject">
  <small>Original subject</small>
  <p>Thoughts on the Q1 website refresh</p>
  <small>Rewritten with Minto</small>
  <p>Q1 website refresh: <mark>pause redesign to fix sign-up first?</mark></p></div>`
const end=`<section id="installation" class="endcap">
  <div id="install">
  <small id="basics">Getting started</small>
  <h2>What’s a skill?</h2>
  <p>A skill is a set of instructions your AI assistant can reuse. Once you’ve installed Minto, for example, you can ask it to review a proposal without explaining the Pyramid Principle each time.</p><a class="go" href="install.html">Install Minto →</a></div>
<div id="about">
  <small>Yusuf Goolamabbas</small>
  <h2>Why I’m building this</h2>
  <p>I often find out what I think by trying to explain it to someone else. Here I share examples you can try for yourself and the instructions I use with my AI assistants.</p><a class="go" href="https://goolamabbas.substack.com/" target="_blank" rel="noopener noreferrer">Read my Substack ↗</a></div></section>`
export function homepage() {
  const lead=`<header class="intro">
  <small>Writing with Minto</small>
  <h1>Can you make a stronger case<br> with the <i>same facts?</i></h1>
  <p>Minto helps you put your recommendation first and show how the evidence supports it.</p>
  </header>`
  const writing=`<section class="chapter" id="skills-everyday"><span id="example"></span>
  <div class="case">
  <div>
  <small>Before and after</small>
<h2>What can a subject line tell your manager?</h2>
<p>An agency has quoted $18,000 to redesign your website. You want to fix one sign-up screen first. Which email makes your proposal clear before your manager opens it?</p>
${skill('minto','Compare the two emails')}</div>${letter}</div></section>`
  return `<div class="collection" id="skills">${lead}${writing}${end}</div>`
}
