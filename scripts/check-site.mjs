#!/usr/bin/env node
// Static QA check for the built site in _site/, raw repo Markdown links, and skill catalogue parity.
//
// Verifies:
//   1. Zero <del> tags in built HTML pages (catches GFM paired single-tilde ~...~ strikethroughs).
//   2. Zero broken internal <a href> links, #fragment anchors, or <img src> assets across built HTML pages.
//   3. Zero duplicate id="..." attributes within any built HTML page.
//   4. Zero leaked raw Markdown (**bold**, `code`, ](url)) in hero <p class="lead"> or <meta ... description>.
//   5. Every HTML page defines <link rel="canonical">, og:image, and twitter:card.
//   6. Zero raw extensionless LICENSE links on rendered HTML pages (use LICENSE.html).
//   7. Raw repository Markdown relative links in README.md, install.md, and docs/**/*.md resolve on GitHub.com.
//   8. Every skill directory under skills/ is properly registered in site/build.mjs, README.md, install.md, and ATTRIBUTION.md.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const siteDir = path.join(repoRoot, '_site');
const siteUrl = 'https://goolamabbas.github.io/curated-skills/';

if (!fs.existsSync(siteDir)) {
  console.error('FAIL: _site/ does not exist. Run `cd site && npm run build` first.');
  process.exit(1);
}

function walkFiles(dir, predicate, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, predicate, out);
    else if (entry.isFile() && predicate(entry.name)) out.push(full);
  }
  return out;
}

function stripCodeAndStyle(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
}

function extractAttrs(tag) {
  const attrs = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
  let m;
  while ((m = re.exec(tag)) !== null) {
    attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  }
  return attrs;
}

function hasLeakedMarkdown(text) {
  return /\*\*[^*\n]+\*\*|`[^`\n]+`|\]\([^)\n]+\)/.test(text);
}

const htmlFiles = walkFiles(siteDir, (n) => n.endsWith('.html')).sort();
const parsed = new Map();

for (const file of htmlFiles) {
  const raw = fs.readFileSync(file, 'utf8');
  const html = stripCodeAndStyle(raw);
  const ids = new Set();
  const duplicateIds = [];
  const links = [];
  const images = [];
  const leads = [];
  const metas = {};
  let canonical = null;
  let delCount = 0;

  for (const m of html.matchAll(/<p\s+class="lead"[^>]*>([\s\S]*?)<\/p>/gi)) {
    leads.push(m[1].replace(/<[^>]+>/g, ''));
  }

  for (const m of html.matchAll(/<([a-zA-Z][a-zA-Z0-9-]*)\b([^>]*)>/g)) {
    const tagName = m[1].toLowerCase();
    const attrs = extractAttrs(m[2]);
    if (attrs.id) {
      if (ids.has(attrs.id)) duplicateIds.push(attrs.id);
      ids.add(attrs.id);
    }
    if (tagName === 'del') delCount += 1;
    if (tagName === 'a' && attrs.href !== undefined) links.push(attrs.href);
    if (tagName === 'img' && attrs.src !== undefined) images.push(attrs.src);
    if (tagName === 'meta') {
      const key = attrs.property || attrs.name;
      if (key) metas[key] = attrs.content ?? '';
    }
    if (tagName === 'link' && attrs.rel === 'canonical') {
      canonical = attrs.href ?? null;
    }
  }

  parsed.set(file, { ids, duplicateIds, links, images, leads, metas, canonical, delCount });
}

const errors = [];
let internalLinksChecked = 0;
let imagesChecked = 0;

for (const [file, info] of parsed.entries()) {
  const rel = path.relative(siteDir, file).split(path.sep).join('/');

  if (info.delCount > 0) {
    errors.push(
      `${rel}: found ${info.delCount} <del> tag(s) — check for paired single tildes (~...~) in Markdown and replace with "about ..."`
    );
  }
  for (const dup of info.duplicateIds) {
    errors.push(`${rel}: duplicate id="${dup}"`);
  }
  for (const leadText of info.leads) {
    if (hasLeakedMarkdown(leadText)) {
      errors.push(`${rel}: leaked raw Markdown inside <p class="lead">: "${leadText.slice(0, 90)}"`);
    }
  }
  for (const metaKey of ['description', 'og:description', 'twitter:description']) {
    const val = info.metas[metaKey];
    if (val && hasLeakedMarkdown(val)) {
      errors.push(`${rel}: leaked raw Markdown inside meta[${metaKey}]: "${val.slice(0, 90)}"`);
    }
  }
  if (!info.canonical) {
    errors.push(`${rel}: missing <link rel="canonical">`);
  }
  const expectedOgImage = siteUrl + (rel === 'index.html' ? 'curated-skills-toolbox.png' : 'og-card.png');
  if (rel === 'index.html') {
    const m = info.metas;
    if (m['twitter:image'] !== expectedOgImage || !m['og:image:alt'] || m['twitter:image:alt'] !== m['og:image:alt']) {
      errors.push('Homepage sharing images and alt text must match');
    }
    if (m['og:image:width'] !== '1734' || m['og:image:height'] !== '907' ||
        !fs.existsSync(path.join(siteDir, 'curated-skills-toolbox.png'))) {
      errors.push('Expected the 1734 × 907 homepage toolbox image');
    }
  }
  if (info.metas['og:image'] !== expectedOgImage) {
    errors.push(`${rel}: unexpected og:image (${info.metas['og:image'] || 'missing'})`);
  }
  if (info.metas['twitter:card'] !== 'summary_large_image') {
    errors.push(`${rel}: unexpected twitter:card (${info.metas['twitter:card'] || 'missing'})`);
  }

  for (const src of info.images) {
    if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) continue;
    imagesChecked += 1;
    const cleanSrc = src.split(/[?#]/)[0];
    const target = path.resolve(path.dirname(file), decodeURIComponent(cleanSrc));
    if (!fs.existsSync(target)) {
      errors.push(`${rel}: broken <img src="${src}">`);
    }
  }

  for (const href of info.links) {
    if (/(^|\/)earlier[.]html([?#]|$)/.test(href)) {
      errors.push(`${rel}: link to retired guide ${href}`);
    }
    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.startsWith('javascript:')
    ) {
      continue;
    }
    internalLinksChecked += 1;

    if (href === 'LICENSE' || href.endsWith('/LICENSE')) {
      errors.push(`${rel}: raw extensionless LICENSE link "${href}" (should point to LICENSE.html)`);
    }

    const hashIdx = href.indexOf('#');
    const pathPart = hashIdx === -1 ? href : href.slice(0, hashIdx);
    const fragment = hashIdx === -1 ? '' : decodeURIComponent(href.slice(hashIdx + 1));

    let target = pathPart
      ? path.resolve(path.dirname(file), decodeURIComponent(pathPart))
      : file;

    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
      target = path.join(target, 'index.html');
    }

    if (!fs.existsSync(target)) {
      errors.push(`${rel}: broken internal link "${href}"`);
    } else if (fragment && parsed.has(target) && !parsed.get(target).ids.has(fragment)) {
      errors.push(`${rel}: broken anchor "${href}" (missing id="${fragment}" in ${path.relative(siteDir, target)})`);
    }
  }
}

if (!fs.existsSync(path.join(siteDir, 'og-card.png'))) {
  errors.push('_site/og-card.png is missing');
}

// Raw-repo Markdown relative link check (README.md, install.md, docs/**/*.md)
function stripFencedCode(md) {
  return md.replace(/```[\s\S]*?```/g, '');
}

const repoMdFiles = [
  path.join(repoRoot, 'README.md'),
  path.join(repoRoot, 'install.md'),
  ...walkFiles(path.join(repoRoot, 'docs'), (n) => n.endsWith('.md')).sort(),
];
let repoLinksChecked = 0;

for (const mdFile of repoMdFiles) {
  const relMd = path.relative(repoRoot, mdFile).split(path.sep).join('/');
  const text = stripFencedCode(fs.readFileSync(mdFile, 'utf8'));
  for (const m of text.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    const href = m[1];
    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.startsWith('#')
    ) {
      continue;
    }
    repoLinksChecked += 1;
    const targetPath = href.split('#')[0];
    if (!targetPath) continue;
    const resolved = path.resolve(path.dirname(mdFile), decodeURIComponent(targetPath));
    if (!fs.existsSync(resolved)) {
      errors.push(`${relMd}: broken raw-repo relative link "${href}"`);
    }
  }
}

// Standalone skill-folder Markdown link check: no link inside skills/<name>/ may escape outside its folder
let skillLinksChecked = 0;
for (const entry of fs.readdirSync(path.join(repoRoot, 'skills'), { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const skillRoot = path.resolve(repoRoot, 'skills', entry.name);
  for (const mdFile of walkFiles(skillRoot, (n) => n.endsWith('.md')).sort()) {
    const relMd = path.relative(repoRoot, mdFile).split(path.sep).join('/');
    const text = stripFencedCode(fs.readFileSync(mdFile, 'utf8'));
    for (const m of text.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      const href = m[1];
      if (
        href.startsWith('http://') ||
        href.startsWith('https://') ||
        href.startsWith('mailto:') ||
        href.startsWith('#')
      ) {
        continue;
      }
      skillLinksChecked += 1;
      const targetPath = href.split('#')[0];
      if (!targetPath) continue;
      const resolved = path.resolve(path.dirname(mdFile), decodeURIComponent(targetPath));
      if (!resolved.startsWith(skillRoot + path.sep) && resolved !== skillRoot) {
        errors.push(`${relMd}: standalone ZIP link escapes skill folder ("${href}")`);
      } else if (!fs.existsSync(resolved)) {
        errors.push(`${relMd}: broken standalone skill link "${href}"`);
      }
    }
  }
}

// Skill-catalogue parity check across skills/, site/build.mjs, README.md, install.md, and ATTRIBUTION.md
const skillDirs = fs
  .readdirSync(path.join(repoRoot, 'skills'), { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort();

const buildSrc = fs.readFileSync(path.join(repoRoot, 'site/build.mjs'), 'utf8');
const readmeSrc = fs.readFileSync(path.join(repoRoot, 'README.md'), 'utf8');
const installSrc = fs.readFileSync(path.join(repoRoot, 'install.md'), 'utf8');
const attributionSrc = fs.readFileSync(path.join(repoRoot, 'ATTRIBUTION.md'), 'utf8');

for (const skill of skillDirs) {
  if (!new RegExp(`\\bid:\\s*['"]${skill}['"]`).test(buildSrc)) {
    errors.push(`skill "${skill}" is not registered in site/build.mjs skills[]`);
  }
  if (!readmeSrc.includes(`releases/latest/download/${skill}.zip`)) {
    errors.push(`skill "${skill}" ZIP download link is missing from README.md`);
  }
  if (!installSrc.includes(`\`${skill}\``)) {
    errors.push(`skill "${skill}" is missing from install.md`);
  }
  if (!attributionSrc.includes(`\`skills/${skill}/\``) && !attributionSrc.includes(`**${skill}**`) && !attributionSrc.toLowerCase().includes(skill)) {
    errors.push(`skill "${skill}" is missing from ATTRIBUTION.md`);
  }
}

if (errors.length > 0) {
  console.error(`Site QA failed with ${errors.length} error(s):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(
  `Site QA passed: ${htmlFiles.length} HTML files, ${internalLinksChecked} internal links, ${imagesChecked} images, ${repoLinksChecked} raw-repo links, ${skillLinksChecked} standalone skill links, 0 <del>/duplicate-id/leaked-markdown issues, ${skillDirs.length} skills registered.`
);
