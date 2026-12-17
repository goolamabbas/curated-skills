import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';
import { enhance as enhanceGemini } from './gemini-decision.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, '_site');
const repo = 'https://github.com/goolamabbas/curated-skills';
const releaseBase = `${repo}/releases/latest/download`;
const rawInstallUrl = 'https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md';
const siteUrl = 'https://goolamabbas.github.io/curated-skills/';

const searchRooms = 'https://goolamabbas.github.io/separate-intelligence-and-search/guide/#what-if-you-have-30-workshop-rooms';

const esc = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const extLink = (href, label, cls = '') =>
  `<a${cls ? ` class="${cls}"` : ''} href="${esc(href)}" target="_blank" rel="noopener noreferrer">${label} <span class="external" aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>`;

const skills = [
  {
    id: 'minto',
    group: 'everyday',
    name: 'Minto',
    category: 'Clearer arguments',
    hook: 'Lead with the point. Prove it cleanly.',
    summary:
      'Turns a rambling email, memo, or pitch into a top-down argument with the decision up front, grouped proof underneath, and missing assumptions flagged.',
    sampleAsk: 'Use the minto skill to tighten this proposal',
  },
  {
    id: 'xray',
    group: 'everyday',
    name: 'Xray',
    category: 'Critical reading',
    hook: 'Look past the headline.',
    summary:
      'Separates benefiting from causing and truth from placement—asking what actually changed, who benefits, and what could happen next without assuming a conspiracy.',
    sampleAsk: 'Use the xray skill on this announcement',
  },
  {
    id: 'cold-eyes-audit',
    group: 'everyday',
    name: 'Cold-Eyes Audit',
    category: 'Pre-publish audit',
    hook: 'Never audit your own draft in the same AI chat.',
    summary:
      'Pressure-tests your guide, README, article, or launch post in a fresh chat through separate outside lenses: a hostile skeptic checking claims against raw evidence, a busy newcomer reading the first 60 seconds, plus an optional Agent Skill pack check.',
    sampleAsk: 'Use the cold-eyes-audit skill on this draft before I publish',
  },
  {
    id: 'agents-md-author',
    group: 'craft',
    name: 'AGENTS.md Author',
    category: 'Agent instructions',
    hook: 'Keep the rules agents actually follow.',
    summary:
      'Stops AGENTS.md files from bloating into 400 lines of pasted runbooks and linter rules agents ignore—applying three pruning rules: code beats prose, pointers at the right moment, and clear safety gates.',
    sampleAsk: 'Use the agents-md-author skill to audit AGENTS.md',
  },
  {
    id: 'github-pages-guide',
    group: 'craft',
    name: 'GitHub Pages Guide',
    category: 'Documentation sites',
    hook: 'Turn a repo into a readable guide.',
    summary:
      'Builds or refines an educational GitHub Pages site from your maintained Markdown so newcomers understand what you built and take the right next step.',
    sampleAsk: 'Use the github-pages-guide skill to build a site',
  },
  {
    id: 'pplx-decision',
    group: 'decisions',
    guideSource: 'docs/pplx-decision/guide.md',
    name: 'Perplexity Decisions',
    category: 'Text · Personalised alerts',
    hook: 'Will your newsletter still go out?',
    summary: 'Change one sentence in a service announcement. See who needs a warning and how one request can serve many readers.',
    sampleAsk: 'Use the pplx-decision skill to check which customers need an alert about a service change.',
  },
  {
    id: 'gemini-decision',
    group: 'decisions',
    guideSource: 'docs/gemini-decision/guide.md',
    name: 'Gemini Decisions',
    category: 'Video and sound',
    hook: 'Did the demonstration follow the spoken instruction?',
    summary: 'Watch five seconds of video. Then change the soundtrack and see whether two models change their answers about what they saw.',
    sampleAsk: 'Use the gemini-decision skill to check a spoken instruction against a picture.',
  },
  {
    id: 'exa-decision',
    group: 'decisions',
    guideSource: 'docs/exa-decision/guide.md',
    name: 'Exa Decisions',
    category: 'Search and compare',
    hook: 'Which venue would you call first?',
    summary: 'See what a search can tell you about step-free access and why even a 100% score deserves a closer look.',
    sampleAsk: 'Which venues offer Saturday hire and step-free access? Show me the source for each finding.',
  },
];

const skillById = new Map(skills.map((s) => [s.id, s]));

function list(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((e) => (e.isDirectory() ? list(path.join(dir, e.name)) : [path.join(dir, e.name)]));
}

const workedExampleSource = 'docs/pplx-decision/worked-example.md';
const comparisonSource = 'docs/pplx-decision/model-comparison.md';
const introductionSource = 'docs/understanding-decision-models/guide.md';
const introductionPage = 'understanding-decision-models/index.html';
const documentationPages = new Map([
  [introductionSource, introductionPage],
  ['docs/pplx-decision/guide.md', 'skills/pplx-decision/index.html'],
  [comparisonSource, 'skills/pplx-decision/model-comparison.html'],
  [workedExampleSource, 'skills/pplx-decision/worked-example.html'],
  ['docs/gemini-decision/guide.md', 'skills/gemini-decision/index.html'],
  ['docs/exa-decision/guide.md', 'skills/exa-decision/index.html'],
]);

const publishedMedia = new Map([
  ...fs.readdirSync(path.join(root, 'docs/gemini-decision/assets'))
    .filter(name => /^(b[0-7]\.png|(?:a|alt)[0-3]\.wav|alternate\.json|clip[0-3][0-2]\.mp4|screen-results\.json|screen\.vtt|cue-[0-9]{2}\.wav|cues\.json|results\.json)$/.test(name))
    .map(name => [`docs/gemini-decision/assets/${name}`, `skills/gemini-decision/assets/${name}`]),
  ['examples/gemini-decision-smoke/invoice-draft.pdf', 'skills/gemini-decision/assets/invoice-draft.pdf'],
  ['examples/gemini-decision-smoke/return-mug.jpg', 'skills/gemini-decision/assets/return-mug.jpg'],
  ['examples/gemini-decision-smoke/voicemail-routine.m4a', 'skills/gemini-decision/assets/voicemail-routine.m4a'],
  ['examples/gemini-decision-smoke/voicemail-urgent.m4a', 'skills/gemini-decision/assets/voicemail-urgent.m4a'],
]);

const slides = JSON.parse(fs.readFileSync(path.join(root, 'examples/gemini-decision-smoke/slides-direct.json'), 'utf8')).cases;
for (const { image } of slides) {
  publishedMedia.set(`examples/gemini-decision-smoke/${image}`, `skills/gemini-decision/assets/${image}`);
}

const sources = [
  ...list(path.join(root, 'skills')).filter((f) => f.endsWith('.md')),
  ...[...documentationPages.keys()].map((rel) => path.join(root, rel)),
];

// Reader documentation is separate from the installable skill; records are not published.
const pageFor = (rel) =>
  documentationPages.has(rel)
    ? documentationPages.get(rel)
    : rel.endsWith('/README.md')
      ? rel.replace(/README\.md$/, 'index.html')
      : rel === 'README.md'
        ? 'index.html'
        : rel.replace(/\.md$/, '.html');

const relLink = (current, dest) => path.posix.relative(path.posix.dirname(current), dest) || path.posix.basename(dest);

function write(dest, data) {
  if (dest === 'ATTRIBUTION.html') data = data.replace('skills/minto/index.html#origin-and-adaptations','skills/minto/earlier.html#origin-and-adaptations');
  if (typeof data === 'string' && dest.endsWith('.html')) {
    data = data.replaceAll('href="skills/pplx-decision/index.html#','href="skills/pplx-decision/earlier.html#');
    if (['earlier.html','model-comparison.html','worked-example.html'].some(file => dest === 'skills/pplx-decision/'+file)) {
      data = data.replaceAll('href="index.html#','href="earlier.html#');
    }
  }
  fs.mkdirSync(path.dirname(path.join(out, dest)), { recursive: true });
  fs.writeFileSync(path.join(out, dest), data);
}

// Rebuild generated output from scratch so retired pages and downloads cannot linger.
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const docs = new Set([...sources.map((f) => path.relative(root, f)), 'ATTRIBUTION.md', 'README.md']);

function isDownloadUrl(href) {
  return /\.(?:zip|tar\.gz|tgz)(?:[?#]|$)/i.test(href) || /\/SHA256SUMS(?:[?#]|$)/.test(href);
}

const inlineMd = new Marked({ gfm: true });

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

function stripTags(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
}

// Keep links into the earlier Exa guide and its supporting pages usable.
const exaAnchors = {
  'when-to-ask-for-a-judgment': 'five-classes-of-questions-this-unlocks',
  'try-a-room-search': 'try-it-in-2-minutes-plain-english-mcp-vs-direct-api',
  'connect-exa-in-chat': 'option-a-plain-english-hosted-mcp-claude-chatgpt-codex-opencode-zero-json',
  'build-a-workflow': 'option-b-direct-rest-api-decisions-outputschema-in-one-0007-call',
  'what-the-recorded-checks-show': 'live-smoke-checks-and-four-engineering-rules',
  'how-to-act-on-an-answer': 'four-engineering-rules-that-prevent-silent-bugs',
  'compare-a-shortlist': 'screen-a-shortlist-from-live-web-evidence-plain-english-for-mcpchat',
  'investigate-a-possible-exception': 'run-a-self-checking-policy-or-risk-lookup-re-search-when-evidence-is-thin',
  'build-a-screening-workflow': 'build-a-dual-post-search-decisions-outputschema-pipeline',
  'audit-an-existing-setup': 'audit-an-existing-exa-search-or-mcp-setup-for-decisions-cost-traps',
  'use-exa-decisions': 'build-with-exa-decisions',
  'choose-the-simplest-useful-approach': 'choose-the-relevant-guidance',
  'frame-the-search-and-the-judgment': 'preserve-the-important-distinctions',
  'deliver-the-result': 'complete-the-requested-work',
  'evaluation-and-routing': 'evaluation-thresholding-and-chat-ux',
  'what-the-numbers-mean': 'threshold-bands-and-the-evidencesufficiency-pattern',
  'keep-the-source-and-the-verdict-separate': 'pairing-decisions-with-outputschema',
  'test-a-policy-against-simpler-alternatives': 'backtesting-and-plain-english-chat-prompts',
  'exa-decisions-on-rest-and-hosted-mcp': 'exa-decisions-rest-mcp-baseline',
  'match-the-fields': 'rest-api-post-search',
  'limits-and-costs': 'limits-and-schemas',
  'connect-and-inspect-the-tool': 'hosted-exa-mcp-websearchadvancedexa',
  'errors-and-spending': 'operational-errors-retries-compliance-checked-9-december-2026',
};

function render(text, source, current) {
  const toc = [];
  const ids = new Map();
  const md = new Marked({ gfm: true });
  const renderer = {
    heading({ tokens, depth }) {
      const body = this.parser.parseInline(tokens);
      const slug = decodeEntities(body.replace(/<[^>]+>/g, ''))
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s-]/gu, '')
        .trim()
        .replace(/\s+/g, '-');
      const count = ids.get(slug) || 0;
      ids.set(slug, count + 1);
      const id = count ? `${slug}-${count}` : slug;
      if (depth === 2 && body !== 'License') toc.push({ id, label: body });
      const legacy = source.includes('/exa-decision/') && Object.hasOwn(exaAnchors, id) && exaAnchors[id];
      const anchor = legacy ? `<span id="${legacy}"></span>` : '';
      return `${anchor}<h${depth} id="${id}">${body}</h${depth}>\n`;
    },
    code({ text: codeText, lang }) {
      const normalized = (lang || '').trim().toLowerCase();
      let headLabel = 'Example';
      let buttonLabel = '';
      if (normalized === 'text') {
        if (codeText.trimStart().startsWith('Install the ')) {
          headLabel = 'Install prompt';
          buttonLabel = 'Copy install prompt';
        } else {
          headLabel = 'Prompt to try';
          buttonLabel = 'Copy prompt';
        }
      } else if (normalized === 'bash' || normalized === 'sh' || normalized === 'shell') {
        headLabel = 'Command';
        buttonLabel = 'Copy command';
      } else if (normalized === 'json') {
        headLabel = 'Example JSON';
        buttonLabel = 'Copy JSON';
      } else if (normalized === 'python' || normalized === 'py') {
        headLabel = 'Python';
        buttonLabel = 'Copy Python';
      } else if (normalized === 'javascript' || normalized === 'js') {
        headLabel = 'JavaScript';
        buttonLabel = 'Copy code';
      } else if (normalized === 'ts' || normalized === 'typescript') {
        headLabel = 'TypeScript';
        buttonLabel = 'Copy code';
      }
      const copyBtn = buttonLabel ? `<button class="copy" type="button" data-label="${esc(buttonLabel)}">${esc(buttonLabel)}</button>` : '';
      return `<div class="code-wrap"><div class="code-head"><span>${esc(headLabel)}</span>${copyBtn}</div><pre><code>${esc(codeText)}</code></pre></div>`;
    },
    image({ href, text: alt }) {
      const style = 'display:block;max-width:540px;width:100%;height:auto;border-radius:10px;border:1px solid var(--line);margin:14px 0;';
      if (/^https?:/.test(href)) {
        return `<img src="${esc(href)}" alt="${esc(alt || '')}" style="${style}">`;
      }
      const target = path.posix.normalize(path.posix.join(path.posix.dirname(source), href));
      const dest = publishedMedia.get(target) || target;
      const url = relLink(current, dest);
      return `<img src="${esc(url)}" alt="${esc(alt || '')}" style="${style}">`;
    },
    link({ href, tokens }) {
      const label = this.parser.parseInline(tokens);
      if (href.startsWith(siteUrl)) {
        const target = new URL(href);
        const dest = target.pathname.slice(new URL(siteUrl).pathname.length) || 'index.html';
        return `<a href="${esc(relLink(current, dest) + target.search + target.hash)}">${label}</a>`;
      }
      if (/^https?:/.test(href) && isDownloadUrl(href)) {
        return `<a href="${esc(href)}">${label}</a>`;
      }
      if (/^https?:/.test(href)) {
        return extLink(href, label);
      }
      const [file, fragment] = href.split('#');
      const target = file ? path.posix.normalize(path.posix.join(path.posix.dirname(source), file)) : source;
      let url =
        path.posix.basename(target) === 'LICENSE'
          ? relLink(current, 'LICENSE.html')
          : publishedMedia.has(target)
            ? relLink(current, publishedMedia.get(target))
            : docs.has(target)
              ? relLink(current, pageFor(target))
              : relLink(current, target);
      if (fragment && target === 'docs/gemini-decision/guide.md') {
        url = relLink(current, 'skills/gemini-decision/earlier.html');
      }
      if (fragment) url += '#' + fragment;
      else if (target === 'README.md' && label.trim() === 'Back to all skills') url += '#skills';
      return `<a href="${esc(url)}">${label}</a>`;
    },
  };
  md.use({ renderer });
  const html = md
    .parse(text)
    .replace(/<table>/g, '<div class="table-scroll" role="region" aria-label="Scrollable table" tabindex="0"><table>')
    .replace(/<\/table>/g, '</table></div>');
  return { html, toc };
}

function shell(
  title,
  body,
  current = 'index.html',
  description = 'Free, open-source AI skill playbooks for sharper writing, critical news reading, pre-publish audits, cleaner AGENTS.md rules, GitHub Pages sites, and decision-model apps.'
) {
  const lesson = current === 'skills/gemini-decision/index.html';
  const home = relLink(current, 'index.html');
  const asset = (n) => relLink(current, n);
  const canonicalPath = current.replace(/(?:^|\/)index\.html$/, (m) => (m.startsWith('/') ? '/' : ''));
  const canonicalUrl = new URL(canonicalPath, siteUrl).href;
  const pageTitle = current === 'index.html' ? title : `${title} · Curated Skills`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(pageTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(canonicalUrl)}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(pageTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonicalUrl)}">
  <meta property="og:image" content="${siteUrl}og-card.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Curated Skills: 8 open-source Agent Skills under MIT">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(pageTitle)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${siteUrl}og-card.png">
  <link rel="icon" href="${asset('favicon.svg')}" type="image/svg+xml">
  <link rel="stylesheet" href="${lesson ? 'lesson.css' : asset('style.css')}">
  <script src="${lesson ? 'lesson.js' : asset('app.js')}" defer></script>
  ${current === 'index.html' || current === introductionPage ? `<link rel="stylesheet" href="${asset('decision-guide.css')}">` : ''}
  ${current === introductionPage ? `<script src="${asset('decision-guide.js')}" defer></script>` : ''}
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <div class="wrap">
    <header class="header">
      <a class="brand" href="${home}"><span class="mark" aria-hidden="true">c.</span>Curated Skills</a>
      <nav class="nav" aria-label="Main navigation">
        <a href="${home}#example">Before &amp; after</a>
        <a href="${home}#skills">Skills</a>
        <a href="${home}#installation">Install</a>
      </nav>
    </header>
    <main id="main">${body}</main>
    <footer class="footer">
      <div>Selected, adapted, and maintained by Yusuf Goolamabbas.<br>Free, open-source playbooks under MIT.</div>
      <nav aria-label="Footer">
        <a href="${asset('ATTRIBUTION.html')}">Attribution</a>
        <a href="${asset('LICENSE.html')}">MIT license</a>
        ${extLink('https://goolamabbas.substack.com/', 'Substack')}
        ${extLink(repo, 'GitHub repository')}
      </nav>
    </footer>
  </div>
  <p id="copy-status" class="sr-only" role="status" aria-live="polite"></p>
</body>
</html>
`;
}

// Parse the maintained Minto before-and-after example as the single source of truth.
const mintoGuide = fs.readFileSync(path.join(root, 'skills/minto/README.md'), 'utf8');
const workedBlock = mintoGuide.split('## Before and after\n\n')[1]?.split('\n## ')[0];
if (!workedBlock) throw new Error('Missing Minto Before and after section');

const beforePart = workedBlock.split('### Before\n\n')[1]?.split('\n### After\n\n')[0];
const afterPart = workedBlock.split('### After\n\n')[1]?.split('\n### What changed\n\n')[0];
const changedPart = workedBlock.split('### What changed\n\n')[1];
if (!beforePart || !afterPart || !changedPart) {
  throw new Error('Could not parse Before / After / What changed subsections from skills/minto/README.md');
}

const details = skills.map((skill) => {
  const rel = skill.guideSource || `skills/${skill.id}/README.md`;
  const md = fs.readFileSync(path.join(root, rel), 'utf8');
  const intro = md.split('\n\n')[1];
  return { ...skill, rel, md, intro };
});

function renderSkillCard(s, current = 'index.html') {
  const href = relLink(current, `skills/${s.id}/index.html`);
  return `<article class="card">
    <p class="eyebrow">${esc(s.category)}</p>
    <h3><a href="${href}">${esc(s.name)}</a></h3>
    <p class="card-hook">${esc(s.hook)}</p>
    <p>${esc(s.summary)}</p>
    ${s.group === 'decisions' ? '' : `<div class="sample-ask"><span>Try:</span> “${esc(s.sampleAsk)}”</div>`}
    <div class="card-links">
      <a href="${href}">Read guide &amp; examples <span aria-hidden="true">→</span></a>
    </div>
  </article>`;
}

const everydayCards = details.filter((s) => s.group === 'everyday').map(s => renderSkillCard(s)).join('\n');
const craftCards = details.filter((s) => s.group === 'craft').map(s => renderSkillCard(s)).join('\n');
function decisionCards(current) {
  const cards = details
    .filter(s => ['pplx-decision', 'gemini-decision'].includes(s.id))
    .map(s => renderSkillCard(s, current));
  return `<div class="cards cards-2">${cards.join('\n')}</div>`;
}

const zipDownloads = details
  .map(
    (s) =>
      `<a class="zip-pill" href="${releaseBase}/${s.id}.zip"><span>${s.id==='exa-decision'?'Web search skill (ZIP)':esc(s.id)+'.zip'}</span><span aria-hidden="true">↓</span></a>`
  )
  .join('\n');

const installPromptBlock = render(
  `\`\`\`text\nInstall the minto skill for all my projects by following ${rawInstallUrl}\n\`\`\``,
  'README.md',
  'index.html'
).html;

const cmdCliBlock = render(
  `\`\`\`bash\ncmd skills add goolamabbas/curated-skills --skill minto --global\n\`\`\``,
  'README.md',
  'index.html'
).html;

const searchGuide = searchRooms.split('#')[0];
const searchSection = `<section id="skills-search" class="dm-feature search-feature" aria-labelledby="search-title">
   <div><span class="dm-tag">Living guide · Web search</span>
   <h3 id="search-title"><a href="${searchGuide}" target="_blank" rel="noopener noreferrer">Separate Intelligence and Search</a></h3>
   <p>Keep the AI assistant you already use. See how changing its search engine changes what it finds and what it can check for you.</p>

   ${extLink(searchGuide,'Read the Search guide','dm-go')}</div>
   <a class="dm-ticket" href="${searchRooms}" target="_blank" rel="noopener noreferrer">
   <span class="dm-quote">What happens when a search engine uses a decision model?</span>
   <span class="dm-link">Read more ↗</span></a>
 </section>`;
const homeBody = `
<section class="hero">
  <p class="eyebrow">Curated skills by Yusuf Goolamabbas</p>
  <h1>Give your AI<br><em>sharper habits.</em></h1>
  <p class="lead">Most “prompt libraries” break the moment you need them—you copy a long prompt out of a notes app, forget the one guardrail that keeps AI from inventing numbers, and lose everything when you switch apps. An Agent Skill is a small folder of plain-text instructions (no executable code, no tracking, no extra account) that loads once and travels across Claude, Codex, OpenCode, Command Code, Google Antigravity, Grok Build (formerly Cursor), and any Agent Skills app.</p>
  <div class="actions">
    <a class="button" href="#example">See a before &amp; after <span aria-hidden="true">↓</span></a>
    <a class="text-link" href="#skills">Browse the skills <span aria-hidden="true">↓</span></a>
    <a class="text-link" href="#installation">Install in 1 minute <span aria-hidden="true">↓</span></a>
  </div>
  <div class="audience-jumps" aria-label="Jump by audience">
    <span class="jump-label">Jump to:</span>
    <a class="jump-pill" href="#skills-everyday">Everyday writing &amp; reading <span aria-hidden="true">↓</span></a>
    <a class="jump-pill" href="#skills-craft">Agent &amp; site craft <span aria-hidden="true">↓</span></a>
    <a class="jump-pill" href="#skills-decisions">Decision models &amp; APIs <span aria-hidden="true">↓</span></a>
    <a class="jump-pill" href="#skills-search">Web search <span aria-hidden="true">↓</span></a>
  </div>
</section>

<section class="section" id="example">
  <div class="section-head">
    <p class="eyebrow">Single observed run · 29 November 2026 (n = 1)</p>
    <h2>What a structured playbook changes in one pass.</h2>
    <p>Here is a realistic workplace email (fictional company details) before and after running the <strong>Minto</strong> skill: it moved the decision to Sentence 1, grouped the evidence into two parallel branches, and kept every caveat intact without inventing new facts or numbers.</p>
  </div>

  <div class="compare-grid">
    <article class="compare-card compare-before">
      <p class="eyebrow">Before · Messy draft</p>
      <div class="compare-body">${render(beforePart, 'skills/minto/README.md', 'index.html').html}</div>
    </article>
    <article class="compare-card compare-after">
      <p class="eyebrow">After · With the Minto skill</p>
      <div class="compare-body">${render(afterPart, 'skills/minto/README.md', 'index.html').html}</div>
    </article>
  </div>

  <div class="callout">
    <p><strong>What Minto changed</strong></p>
    ${render(changedPart, 'skills/minto/README.md', 'index.html').html}
  </div>

  <p class="section-cta"><a href="skills/minto/index.html">Explore the Minto guide &amp; prompts <span aria-hidden="true">→</span></a></p>
</section>

<section class="section" id="skills">
  <div class="section-head">
    <p class="eyebrow">The collection</p>
    <h2>Pick the skill for the job.</h2>
    <p>Every skill stands on its own. Start with the one problem you want your AI to handle better, whether you write memos for a living or ship software with coding agents.</p>
  </div>

  <div class="skill-group" id="skills-everyday">
    <div class="group-head">
      <h3>Everyday writing &amp; critical reading</h3>
      <p>Useful for founders, analysts, managers, and writers. No coding required.</p>
    </div>
    <div class="cards cards-3">
      ${everydayCards}
    </div>
  </div>

  <div class="skill-group" id="skills-craft">
    <div class="group-head">
      <h3>Agent &amp; site craft</h3>
      <p>For developers and teams maintaining standing agent instructions and educational GitHub Pages sites.</p>
    </div>
    <div class="cards cards-2">
      ${craftCards}
    </div>
  </div>

  <div class="skill-group decision-family" id="skills-decisions">
    <section class="dm-feature" aria-labelledby="dm-title">
    <div><span class="dm-tag">Living guide · Decision models</span>
    <h3 id="dm-title"><a href="${introductionPage}">Understanding Decision Models</a></h3>
    <p>Think of an app you’ve built. Where does it ask AI to make a decision? Try one yourself, then see how five models handled it.</p>
    <p class="dm-wonder">If each check cost a fraction of a cent, what would you start checking?</p>
    <a class="dm-go" href="${introductionPage}">Read the guide <span aria-hidden="true">→</span></a></div>
    <a class="dm-ticket" href="${introductionPage}">
    <span class="dm-tag">Your event listing</span>
    <span class="dm-quote">“You can join online.”</span>
    <span class="dm-rule"></span>
    <span class="dm-tag">The organiser’s update</span>
    <span class="update">“Register online for the conference. A link to your booking will arrive by email.”</span>
    <strong>Would you keep the claim, change it or find out more?</strong>
    <span class="dm-link">Try this decision →</span></a>
    </section>
    <h3 class="dm-sub" id="specialists">Explore the specialist guides</h3>
    ${decisionCards('index.html')}
  </div>

</section>

${searchSection}
<section class="section" id="installation">
  <span id="install"></span>
  <div class="section-head">
    <p class="eyebrow">Install in under a minute</p>
    <h2>Two easy ways to add a skill.</h2>
    <p>Skills are plain-text playbooks. They install no software and require no extra account or API key to install (calling external APIs from code you build still uses your own API key).</p>
  </div>

  <div class="install-grid">
    <div class="install-card">
      <p class="eyebrow">Option 1 · Point-and-click ZIP upload</p>
      <h3>Claude (Web, Desktop, or Cowork) &amp; GUI upload apps</h3>
      <p class="install-note">Works on Claude plans that support custom skill uploads (check Anthropic's current plan availability), or any app that accepts single-skill ZIP uploads.</p>
      <ol>
        <li>In Claude, make sure <strong>Settings → Capabilities → Create and edit files</strong> (or organization settings on Team/Enterprise plans) is turned on.</li>
        <li>Download the verified <code>.zip</code> for the skill you want below. Leave it zipped.</li>
        <li>Open <strong>Customize → Skills</strong>, click <strong>+</strong> → <strong>+ Create skill</strong> → <strong>Upload a skill</strong>, and pick the <code>.zip</code>.</li>
        <li>Start a chat and ask in plain English. Uploaded skills also work in Cowork and sync to Claude Code for claude.ai-signed-in sessions.</li>
      </ol>
      <div class="zip-downloads" aria-label="Verified skill ZIP downloads">
        ${zipDownloads}
      </div>
      <p class="small-note">Verify download integrity with <a href="${releaseBase}/SHA256SUMS">SHA256SUMS</a> (same-repo hashes detect corruption, not independent code signing) · ${extLink(`${repo}/releases/latest`, 'View latest release')}</p>
    </div>

    <div class="install-card">
      <p class="eyebrow">Option 2 · Paste one prompt</p>
      <h3>Any app or agent with local file access</h3>
      <p class="install-note">Works in OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Google Antigravity, Grok Build (formerly Cursor), Droid, and any other Agent Skills app. Your assistant downloads the verified release ZIP and checks its SHA-256 hash automatically.</p>
      ${installPromptBlock}
      <p>Swap <code>minto</code> for <code>xray</code>, <code>cold-eyes-audit</code>, <code>agents-md-author</code>, <code>github-pages-guide</code>, <code>pplx-decision</code>, <code>gemini-decision</code>, or <code>all eight skills</code>.</p>
      <p class="small-note"><strong>Scope tip:</strong> Keep <code>for all my projects</code> for everyday skills like Minto, Xray, and Cold-Eyes Audit so they stay available whenever you switch folders. Omit it if you only want a builder skill inside one repository.</p>
    </div>
  </div>

  <details class="install-details">
    <summary>Manual folder copy, CLI shortcuts &amp; app paths</summary>
    <div class="details-body">
      <p><strong>Command Code CLI shortcut:</strong></p>
      ${cmdCliBlock}
      <p><strong>Manual folder install:</strong> Unzip a skill's <code>.zip</code> from above and copy the <strong>whole folder</strong> (<code>SKILL.md</code>, <code>LICENSE</code>, <code>README.md</code>, and any <code>references/</code> or <code>agents/</code> subfolders) into your app's skills directory. Back up any existing copy before replacing it. Downloading <code>SKILL.md</code> alone is not a complete install.</p>
      <div class="table-scroll" role="region" aria-label="App skill directories" tabindex="0">
        <table>
          <thead>
            <tr>
              <th>Application</th>
              <th>Personal (all projects)</th>
              <th>Single project</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Claude Code</td>
              <td><code>~/.claude/skills/&lt;skill&gt;/</code></td>
              <td><code>.claude/skills/&lt;skill&gt;/</code></td>
            </tr>
            <tr>
              <td>Codex &amp; ChatGPT Desktop</td>
              <td><code>~/.agents/skills/&lt;skill&gt;/</code></td>
              <td><code>.agents/skills/&lt;skill&gt;/</code></td>
            </tr>
            <tr>
              <td>OpenCode</td>
              <td><code>~/.config/opencode/skills/&lt;skill&gt;/</code> (also reads <code>~/.agents/skills/</code> and <code>~/.claude/skills/</code>)</td>
              <td><code>.opencode/skills/&lt;skill&gt;/</code> (also reads <code>.agents/skills/</code> and <code>.claude/skills/</code>)</td>
            </tr>
            <tr>
              <td>Command Code</td>
              <td><code>~/.commandcode/skills/&lt;skill&gt;/</code> (also reads <code>~/.agents/skills/</code>)</td>
              <td><code>.commandcode/skills/&lt;skill&gt;/</code></td>
            </tr>
            <tr>
              <td>Google Antigravity</td>
              <td><code>~/.gemini/config/skills/&lt;skill&gt;/</code></td>
              <td><code>.agents/skills/&lt;skill&gt;/</code></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="small-note"><strong>Note on Command Code CLI:</strong> <code>cmd skills add</code> installs directly from the repository rather than the checksummed release ZIP. <strong>Using Grok Build (formerly Cursor), Droid, Windsurf, or another Agent Skills app?</strong> Copy the unzipped skill folder into that app's skills directory. <strong>Using ChatGPT on the web?</strong> Web skill upload availability varies by plan tier; standalone local skill folders load in ChatGPT Desktop and Codex.</p>
    </div>
  </details>
</section>

<section class="section" id="basics">
  <div class="section-head">
    <p class="eyebrow">In plain English</p>
    <h2>A few terms, minus the jargon.</h2>
  </div>
  <div class="glossary-grid">
    <article class="glossary-card">
      <h3>Skill</h3>
      <p>A reusable playbook folder (<code>SKILL.md</code> plus any supporting reference notes) that teaches your AI how to approach a recurring job, like handing a smart colleague a proven checklist.</p>
    </article>
    <article class="glossary-card">
      <h3>Personal vs. project install</h3>
      <p>Installing “for all my projects” keeps a skill ready across every folder and chat. A project install lives inside one repository so only work in that folder loads it.</p>
    </article>
    <article class="glossary-card">
      <h3>What a skill does (and doesn’t)</h3>
      <p>Skills sharpen how your AI reasons and structures output. They do not verify external facts automatically, replace your judgment, or guarantee identical answers across models.</p>
    </article>
  </div>
</section>


<section class="section next-section">
  <div class="next-cards">
    <a class="next-card" href="skills/minto/index.html">
      <p class="eyebrow">Best first test</p>
      <h3>Start with Minto</h3>
      <p>Drop in a messy email or proposal and watch it turn into a crisp top-down argument in one prompt.</p>
      <span class="next-arrow" aria-hidden="true">→</span>
    </a>
    <a class="next-card" href="#skills">
      <p class="eyebrow">Browse again</p>
      <h3>Back to the skills</h3>
      <p>Compare everyday writing and critical reading skills alongside builder and agent workflows.</p>
      <span class="next-arrow" aria-hidden="true">↑</span>
    </a>
  </div>
</section>
`;

write('index.html', shell('Curated Skills · Give your AI sharper habits', homeBody, 'index.html'));

// Render each skill guide in natural source order (no duplicate prompts or orphaned paragraphs).
for (const s of details) {
  const current = pageFor(s.rel);
  let body = s.md.replace(/^# .+\n\n/, '');
  body = body.slice(s.intro.length).trim();
  const rendered = render(body, s.rel, current);

  if (s.id === 'gemini-decision') {
    rendered.html = enhanceGemini(rendered.html);
  }

  // Preserve previously shared section anchors across all guides.
  const aliases =
    s.id === 'pplx-decision'
      ? {
          'choose-a-starting-point': ['try-it', 'copyable-examples', 'what-to-provide', 'what-to-expect'],
          'perplexity-decisions-and-typesafejev': ['jev-typesafe-and-perplexity-decisions'],
        }
      : {
          'copyable-examples': ['try-it'],
          'install-this-skill': ['install-and-invoke'],
        };

  for (const [target, ids] of Object.entries(aliases)) {
    const level = target === 'perplexity-decisions-and-typesafejev' ? 3 : 2;
    const heading = `<h${level} id="${target}">`;
    if (!rendered.html.includes(heading)) {
      throw new Error(`Missing alias target #${target} in ${s.rel}`);
    }
    rendered.html = rendered.html.replace(heading, ids.map((id) => `<span id="${id}"></span>`).join('') + heading);
  }

  const tocLinks = rendered.toc.map((x) => `<a href="#${x.id}">${x.label}</a>`).join('');
  const decisionGuide = s.group === 'decisions';
  const builderTarget = {
    'gemini-decision': 'where-would-it-fit-in-your-app',
    'pplx-decision': 'choose-a-starting-point',
    'exa-decision': 'build-a-workflow',
  }[s.id];
  const codeTarget = {
    'pplx-decision': 'build-a-reminder-you-can-inspect',
    'gemini-decision': 'how-does-a-judgment-reach-the-editor',
  }[s.id];
  const codeLink = codeTarget ? `<a href="#${codeTarget}">See the code ↓</a>` : '';
  const heroActions = decisionGuide
    ? `${codeLink}<a href="#${builderTarget}">${s.id === 'pplx-decision' ? 'Choose a prompt' : 'Build a workflow'} ↓</a>
       <a href="#install-this-skill">Install ↓</a>`
    : `<a class="button" href="#try-it">Copy a prompt <span aria-hidden="true">↓</span></a>
         <a class="text-link" href="#install-this-skill">Install this skill <span aria-hidden="true">↓</span></a>
         <a class="text-link" href="${releaseBase}/${s.id}.zip">Download ${s.id}.zip <span aria-hidden="true">↓</span></a>`;

  const introHtml = inlineMd.parseInline(s.intro);
  const introPlain = stripTags(introHtml);
  const decisionBreadcrumb = s.id === 'exa-decision'
    ? extLink(searchRooms, 'Separate Intelligence &amp; Search · What if you have 30 workshop rooms?')
    : `<a href="../../index.html#skills-decisions">← Decision guides</a> / <a href="${relLink(current, introductionPage)}">Understanding Decision Models</a>`;
  const header = decisionGuide
    ? `<div class="breadcrumb">${decisionBreadcrumb}</div>
       <header class="decision-hero ${s.id}">
         <h1>${esc(s.name)}</h1>
         <div class="decision-links">${heroActions}</div>
         <p>${introHtml}</p>
       </header>`
    : `<div class="breadcrumb"><a href="../../index.html#skills">← All skills</a> / ${esc(s.name)}</div>
       <header class="guide-hero">
         <p class="eyebrow">${esc(s.category)}</p>
         <h1>${esc(s.name)}</h1>
         <p class="lead">${introHtml}</p>
         <div class="actions">${heroActions}</div>
       </header>`;
  const content = `
${header}
<div class="guide-layout">
  <aside class="toc" aria-label="On this page">
    <p>In this guide</p>
    ${tocLinks}
  </aside>
  <article class="article${s.id === 'pplx-decision' ? ' beginner-guide' : ''}">
    <details class="mobile-contents">
      <summary>In this guide</summary>
      ${tocLinks}
    </details>
    ${rendered.html}
  </article>
</div>`;

  if (s.id === 'gemini-decision') {
    // Keep the previous reader guide and its inbound links alongside the video lesson.
    const dir = path.posix.dirname(current);
    const earlier = dir + '/earlier.html';
    write(earlier, shell(s.name, content, earlier, introPlain));
    const source = path.join(root, 'docs/gemini-decision');
    const read = file => fs.readFileSync(path.join(source, file));
    const recorded = JSON.parse(read('lesson/narrated.json'));
    const questions = JSON.parse(read('lesson/questions.json'));
    const request = {
      model: 'gemini-decision-2',
      input: [{ type: 'video', mime_type: 'video/mp4', resolution: 'low',
        data: read('lesson/overlap.mp4').toString('base64') }],
      questions,
    };
    for (const file of ['still.jpg', 'blue.mp4', 'red.mp4', 'overlap.mp4', 'silent.mp4', 'gemini-mugs.zip', 'narrated.json']) {
      write(dir + '/lesson/' + file, read('lesson/' + file));
    }
    write(dir + '/lesson/request.json', JSON.stringify(request, null, 2));
    const oldIds = [...content.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
    const data = JSON.stringify({ questions, recorded, oldIds });
    write(dir + '/lesson.js', 'const lessonData = ' + data + ';\n' + read('lesson.js'));
    write(dir + '/lesson.css', read('lesson.css'));
    write(current, shell(s.name, read('lesson.html').toString(), current, s.summary));
  } else if (s.id === 'pplx-decision') {
    const dir = path.posix.dirname(current);
    const earlier = dir + '/earlier.html';
    write(earlier, shell(s.name, content, earlier, introPlain));
    const read = file => fs.readFileSync(path.join(root, 'docs/pplx-decision',file));
    for(const file of ['notice.css','notice.js','newsletter.zip','study.csv']) write(dir+'/'+file,read(file));
    const ids = [...content.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
    write(current,shell(s.name,read('notice.html').toString().replace('OLD_IDS',JSON.stringify(ids)),current,s.summary));
  } else if (s.id === 'minto') {
    const dir = path.posix.dirname(current);
    const earlier = dir + '/earlier.html';
    write(earlier, shell(s.name, content, earlier, introPlain));
    const read = file => fs.readFileSync(path.join(root, 'docs/minto',file),'utf8');
    const ids = [...content.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
    write(dir+'/email.css',read('email.css'));
    const md = text => render(text,'skills/minto/README.md',current).html;
    const promptBox = text => md('```text\n'+text+'\n```');
    const email = read('email.html').replace('<!-- before -->',md(beforePart)).replace('<!-- after -->',md(afterPart))
      .replace('<!-- method -->',extLink('https://www.barbaraminto.com/concept','Barbara Minto’s explanation'))
      .replace('<!-- origin -->',extLink('https://www.mckinsey.com/alumni/news-and-events/global-news/alumni-news/barbara-minto-mece-i-invented-it-so-i-get-to-say-how-to-pronounce-it','recalled in an interview'))
      .replace('<!-- notes -->',promptBox(`Use the minto skill to help me develop an argument from these notes. Group related facts and tell me what each group suggests. What can I recommend, and what would I need to check first? If several options are possible, show me the choice before drafting.

My reader and their question:
My notes:`))
      .replace('<!-- prompt -->',promptBox(`Use the minto skill to rewrite this draft. First tell me what you think I’m asking the reader to do. Put that request up front and group the facts that support each reason. Keep my voice and flag anything I’m assuming. If my request is unclear, ask me before rewriting.

My reader and what I want them to do:
My draft:`))
      .replace('<!-- review -->',promptBox('Use the minto skill to review this draft. What question is my reader likely to ask? Show me my answer, the reasons behind it and any gaps in the evidence. Leave the wording to me.\n\nMy reader and draft:'));
    const bookmarks = `<script>if (${JSON.stringify(ids)}.includes(location.hash.slice(1)) && !document.getElementById(location.hash.slice(1))) location.replace('earlier.html'+location.hash)</script>`;
    write(current,shell(s.name,email+bookmarks,current,'When to use Barbara Minto’s Pyramid Principle, how it changes an email and how to try it on your own writing.'));
  } else {
    write(current, shell(s.name, content, current, introPlain));
  }
}

// Render supporting pages, SKILL.html files, reference pages, and Attribution with proper parent breadcrumbs.
for (const source of [...sources.map((f) => path.relative(root, f)), 'ATTRIBUTION.md']) {
  if (source.endsWith('/README.md') || details.some((s) => s.rel === source)) continue;
  const text = fs.readFileSync(path.join(root, source), 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '');
  const current = pageFor(source);
  const title = text.match(/^# (.+)$/m)?.[1] || source;
  // The event exercise uses native controls and paired panels written in HTML.
  if (source === introductionSource) {
    const guide = text.slice(text.indexOf('\n')).trim()
      .replace('<!-- search-rooms -->', () => extLink(searchRooms, 'Separate Intelligence &amp; Search'))
      .replace('<!-- specialist-cards -->', () => decisionCards(current));
    write(current, shell(title, `<article class="dm-read">
      <a class="dm-back" href="../index.html#skills-decisions">← Decision models and specialist guides</a>
      <h1 id="understanding-decision-models">${esc(title)}</h1>
      ${guide}</article>`, current,
      'Try a decision about a local event, compare five models and estimate the cost of checking listings again overnight.'));
    continue;
  }
  const html = render(text, source, current).html;

  const comparison = source === comparisonSource;
  const example = source === workedExampleSource;
  const readerPage = comparison || example;
  const skillMatch = current.match(/^skills\/([^/]+)\//);
  const parentSkill = skillMatch ? skillById.get(skillMatch[1]) : undefined;

  const backPage = parentSkill ? `skills/${parentSkill.id}/index.html` : 'index.html';
  const backLabel = parentSkill ? `${parentSkill.name} guide` : 'Curated Skills';
  const description = comparison
    ? 'Choose between Perplexity, TypeSafe Jev, Gemini Decision 2, and Exa Decisions by input modality, grounding, pricing, and confidence semantics.'
    : example
      ? 'An illustrative support workflow across Perplexity Standard, Flash, TypeSafe Jev, and Gemini Decision 1: define questions, interpret probabilities, and use code to route or review.'
      : undefined;

  write(
    current,
    shell(
      title,
      `<div class="breadcrumb"><a href="${relLink(current, backPage)}">← ${esc(backLabel)}</a></div>
       <section class="section"><article class="article${readerPage ? ' beginner-guide reader-page' : ''}">${html}</article></section>`,
      current,
      description
    )
  );
}

// Render a clean LICENSE.html inside site chrome alongside raw LICENSE files.
const licenseText = fs.readFileSync(path.join(root, 'LICENSE'), 'utf8').trim();
write(
  'LICENSE.html',
  shell(
    'MIT License',
    `<div class="breadcrumb"><a href="index.html">← Curated Skills</a></div>
     <section class="section"><article class="article"><h1>MIT License</h1><pre class="license-text">${esc(licenseText)}</pre></article></section>`,
    'LICENSE.html',
    'MIT license for Curated Skills.'
  )
);

for (const name of ['decision-guide.css', 'decision-guide.js']) {
  write(name, fs.readFileSync(path.join(root, 'site', name), 'utf8'));
}

// Keep the shared script and stylesheet URLs stable for existing pages.
for (const name of ['style.css', 'app.js']) {
  const extension = path.extname(name);
  const parts = [name, 'pplx-decision' + extension, 'gemini-decision' + extension];
  write(name, parts.map(file => fs.readFileSync(path.join(root, 'site', file), 'utf8')).join('\n'));
}
write('og-card.png', fs.readFileSync(path.join(root, 'site', 'og-card.png')));

write(
  'favicon.svg',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#325b48"/><text x="13" y="45" fill="#f7f6f0" font-family="Georgia,serif" font-size="45">c.</text></svg>'
);
write('LICENSE', fs.readFileSync(path.join(root, 'LICENSE')));
for (const s of skills) {
  write(`skills/${s.id}/LICENSE`, fs.readFileSync(path.join(root, 'skills', s.id, 'LICENSE')));
}
for (const [srcRel, destRel] of publishedMedia.entries()) {
  write(destRel, fs.readFileSync(path.join(root, srcRel)));
}

console.log(`Built ${list(out).length} files in _site. Guides and examples derive from maintained Markdown.`);
