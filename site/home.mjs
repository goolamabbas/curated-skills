const search = 'https://goolamabbas.github.io/separate-intelligence-and-search/'
const council = 'https://goolamabbas.github.io/portable-llm-council/'
const post = 'https://goolamabbas.substack.com/p/keep-your-ai-upgrade-how-it-searches'
const icons = {
  writing: '<rect x="6" y="14" width="48" height="33" rx="4"/><path d="m7 16 23 17 23-17M8 45l15-17m29 17L37 28"/>',
  research: '<circle cx="25" cy="25" r="18"/><path d="M14 27c0-7 4-12 11-13m13 24 14 14" stroke-width="4"/>',
  decisions: '<g><path id="seat" d="M23 17V8q7-6 14 0v9z"/><use href="#seat" transform="rotate(72 30 30)"/><use href="#seat" transform="rotate(144 30 30)"/><use href="#seat" transform="rotate(216 30 30)"/><use href="#seat" transform="rotate(288 30 30)"/></g><circle cx="30" cy="30" r="8"/>'
}
function link(url, text, cls='') {
  const out = url.startsWith('https:')
  return `<a class="${cls}" href="${url}"${out?' target="_blank" rel="noopener noreferrer"':''}>${text}<span aria-hidden="true">&nbsp;${out?'↗':'→'}</span>${out?'<span class="sr-only"> (opens in a new tab)</span>':''}</a>`
}
function entry(id, title, description, example, guide, setup) {
  return `<section class="entry ${id}" id="${id}" aria-labelledby="${id}-name">
    <div class="intro"><div class="topic">${id}</div><h2 id="${id}-name">${title}</h2><p>${description}</p></div>
    <div class="sample"><svg viewBox="0 0 60 60" width="50" height="50" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${icons[id]}</svg>${example}</div>
    <div class="routes">${link(...guide,'read')}${link(...setup,'setup').replace('class="setup"', 'class="setup" aria-label="Install the skill for '+title+(setup[0].startsWith('https:')?' (opens in a new tab)':'')+'"')}</div>
  </section>`
}
export function homepage() {
  return `<div class="directory">
    <header class="opening" id="basics"><h1>Skills for your <i>AI assistant</i></h1>
    <p>A skill is a set of instructions your AI assistant can reuse. I wrote or adapted these skills for my own use. I’m sharing them here in case you find them useful too.</p>
    <p>You can explore every example without installing anything. If you’d like to use a skill yourself, each guide explains which AI applications support it and how to get started.</p></header>
    <div id="skills"><div id="skills-everyday"><div id="example"></div></div>
    ${entry('writing','Minto',
    'You’ve written four paragraphs about a website redesign. Can your manager tell what you’re proposing from the subject line alone? Minto puts your recommendation first and groups the evidence behind it.',
    `<div><small>Original subject</small><p>Thoughts on the Q1 website refresh</p>
    <small>Rewritten with Minto</small><p>Q1 website refresh: <mark>pause redesign to fix sign-up first?</mark></p></div>`,
    ['skills/minto/index.html','Compare the two emails'],['install.html','Install the skill'])}
    ${entry('research','Multi-Provider Research',
    'I looked for a coworking day pass in Singapore. My assistant used one search service, Octen, to find options and another, Exa, to check what the pass included. This skill helps it choose among the services I’ve connected.',
    `<div><small>First search · Octen</small><p>Where can I work near City Hall station?</p>
    <small>Second search · Exa</small><p>The day pass included access to a phone booth. Could I <mark>reserve one for 3 pm?</mark> The search results didn’t say.</p></div>`,
    [search,'Explore how AI searches'],[search+'#skill','Install the skill'])}
    ${entry('decisions','Portable LLM Council',
    `A hotel wants your bakery to deliver breakfast three mornings a week for six months. Would you take the order?</p>
    <p>Ask once and the Council runs the whole discussion using one AI model. Five advisers consider the order separately, each from a different point of view. Five reviewers assess all five answers independently, without seeing who wrote them. A chair weighs the arguments and recommends what to do next.</p>
    <p>You can read the full transcript and decide for yourself.`,
    `<div><small>One adviser saw an opening</small><p>Breakfast deliveries could lead to banquet orders.</p>
    <small>Two reviewers pushed back</small><p>What would it cost to open on Tuesday, when the bakery is closed?</p>
    <small>The chair’s recommendation</small><p>Ask for the full terms and explore <mark>a short paid trial on Thursdays</mark>, when the bakery already makes deliveries.</p></div>`,
    [council,'Follow the Council’s reasoning'],[council+'#setup','Install the skill'])}
    </div>
    <section id="about" class="stories" aria-labelledby="story-title">
      <div class="story-intro">
        <div><div class="topic">Yusuf Goolamabbas</div>
        <h2 id="story-title">The stories behind the skills</h2></div>
        <div><p>I often find out what I think by trying to explain it to someone else. Sometimes that leads me to write a skill. Sometimes I come away with a question I can ask the next time I’m talking to my AI.</p>
        <p>On Substack, I write about what caught my attention, what I tried and where I changed my mind.</p></div>
      </div>
      <div class="posts">
        <article><div class="topic">Multi-Provider Research</div>
          <h3>Keep Your AI. Upgrade How It Searches.</h3>
          <p>I used to think the people who built my AI assistant got to choose its search engine. Then I discovered I could choose one myself.</p>
          ${link(post,'Read the story on Substack')}
        </article>
        <article><div class="topic">Portable LLM Council</div>
          <h3>Five points of view from the same AI</h3>
          <p>Ole Lehmann had built a Council for Claude Code. I was using Droid. Could I bring the same discussion to the AI app I already used?</p>
          ${link('https://goolamabbas.substack.com/p/how-i-discovered-a-way-to-look-at','Read the story on Substack')}
        </article>
      </div>
    </section>
  </div>`
}
