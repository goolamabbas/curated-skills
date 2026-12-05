#!/usr/bin/env node
// Static QA check for the built site in _site/ and skill catalogue parity.
//
// Verifies:
//   1. Zero <del> tags in built HTML pages (catches GFM paired single-tilde ~...~ strikethroughs).
//   2. Zero broken internal links or #fragment anchors across built HTML pages.
//   3. Every HTML page defines <link rel="canonical">, og:image, and twitter:card.
//   4. Zero raw extensionless LICENSE links on rendered HTML pages (use LICENSE.html).
//   5. Every skill directory under skills/ is referenced in site/build.mjs, README.md, and install.md.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const siteDir = path.join(repoRoot, '_site');
const expectedOgImage = 'https://goolamabbas.github.io/curated-skills/og-card.png';

if (!fs.existsSync(siteDir)) {
  console.error('FAIL: _site/ does not exist. Run `cd site && npm run build` first.');
  process.exit(1);
}

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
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

const htmlFiles = walkHtml(siteDir).sort();
const parsed = new Map();

for (const file of htmlFiles) {
  const raw = fs.readFileSync(file, 'utf8');
  const html = stripCodeAndStyle(raw);
  const ids = new Set();
  const links = [];
  const metas = {};
  let canonical = null;
  let delCount = 0;

  for (const m of html.matchAll(/<([a-zA-Z][a-zA-Z0-9-]*)\b([^>]*)>/g)) {
    const tagName = m[1].toLowerCase();
    const attrs = extractAttrs(m[2]);
    if (attrs.id) ids.add(attrs.id);
    if (tagName === 'del') delCount += 1;
    if (tagName === 'a' && attrs.href !== undefined) links.push(attrs.href);
    if (tagName === 'meta') {
      const key = attrs.property || attrs.name;
      if (key) metas[key] = attrs.content ?? '';
    }
    if (tagName === 'link' && attrs.rel === 'canonical') {
      canonical = attrs.href ?? null;
    }
  }

  parsed.set(file, { ids, links, metas, canonical, delCount });
}

const errors = [];
let internalLinksChecked = 0;

for (const [file, info] of parsed.entries()) {
  const rel = path.relative(siteDir, file).split(path.sep).join('/');

  if (info.delCount > 0) {
    errors.push(
      `${rel}: found ${info.delCount} <del> tag(s) — check for paired single tildes (~...~) in Markdown and replace with "about ..."`
    );
  }
  if (!info.canonical) {
    errors.push(`${rel}: missing <link rel="canonical">`);
  }
  if (info.metas['og:image'] !== expectedOgImage) {
    errors.push(`${rel}: unexpected og:image (${info.metas['og:image'] || 'missing'})`);
  }
  if (info.metas['twitter:card'] !== 'summary_large_image') {
    errors.push(`${rel}: unexpected twitter:card (${info.metas['twitter:card'] || 'missing'})`);
  }

  for (const href of info.links) {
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

// Skill-catalogue parity check across skills/, site/build.mjs, README.md, and install.md
const skillDirs = fs
  .readdirSync(path.join(repoRoot, 'skills'), { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort();

const catalogueSources = [
  ['site/build.mjs', fs.readFileSync(path.join(repoRoot, 'site/build.mjs'), 'utf8')],
  ['README.md', fs.readFileSync(path.join(repoRoot, 'README.md'), 'utf8')],
  ['install.md', fs.readFileSync(path.join(repoRoot, 'install.md'), 'utf8')],
];

for (const skill of skillDirs) {
  for (const [label, content] of catalogueSources) {
    if (!content.includes(skill)) {
      errors.push(`skill "${skill}" is missing from ${label}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Site QA failed with ${errors.length} error(s):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(
  `Site QA passed: ${htmlFiles.length} HTML files, ${internalLinksChecked} internal links, 0 <del> tags, 0 meta/license issues, ${skillDirs.length} skills registered.`
);
