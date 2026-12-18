# Site development

The educational site is a static reading layer over the collection. Skill guides and copyable prompts normally come from `skills/*/README.md`. The three decision-model skills (`pplx-decision`, `gemini-decision`, and `exa-decision`) instead use standalone long-form guides under `docs/*/guide.md`, selected via `guideSource` in `build.mjs`; their skill `README.md` files are concise package overviews. These guide files remain the maintained content sources for introductions and prompt examples. `build.mjs` contains the homepage presentation and skill catalogue labels. `style.css` and `app.js` supply layout and interactions.

From this directory, install the pinned build dependency with `npm ci --ignore-scripts`, then run `npm run build && npm run check`. Output goes to `../_site/`, which is not tracked. From the repository root, preview with `python3 -m http.server 8873 --bind 127.0.0.1 --directory _site` and open `http://127.0.0.1:8873/`.

The skill packages themselves do not require Node or the site dependency. The Pages workflow builds, verifies (`npm run check`), and deploys the site when changes are pushed to `main`, or when manually triggered in GitHub Actions. Only generated site content should be deployed, never private maintainer records.

The build generates guide, supporting reference, license, and attribution pages and preserves relative navigation for a GitHub Pages repository subpath. External reading links open in a new tab with screen-reader-only labels. Verified release ZIP downloads and `SHA256SUMS` retain normal browser download behavior. Copy controls cover prompts, commands, JSON, Python, JavaScript, and TypeScript examples, falling back to text selection if clipboard access is unavailable.

To package per-skill release ZIPs and `SHA256SUMS` into `dist/` (gitignored) before publishing a GitHub Release, run `python3 scripts/package-skills.py` from the repository root.

The optional introduction at `docs/understanding-decision-models/guide.md` builds to `understanding-decision-models/index.html`. Each specialist guide links back to it. Keep the first paragraph after each skill guide title on its own, as it supplies the header and page description.

The build appends scoped Perplexity and Gemini styles and scripts to the common site files. The Gemini renderer in `gemini-decision.mjs` uses recorded answers from `slides-direct.json`. Preserve the fallback between the Gemini markers for Markdown readers. When testing, try both Perplexity choices and all eight Gemini clips, then check that the answers remain readable with scripts disabled.

The long-form decision-model reader pages live under `docs/`:
- `docs/pplx-decision/guide.md`, `docs/pplx-decision/model-comparison.md`, and `docs/pplx-decision/worked-example.md`
- `docs/gemini-decision/guide.md`
- `docs/exa-decision/guide.md`

They are excluded from the installable skill folders. The `documentationPages` map in `build.mjs` preserves their public paths under `skills/*/index.html` (plus `skills/pplx-decision/model-comparison.html` and `worked-example.html`). Each skill guide is rendered once through the skill-guide template; the supporting-page loop skips those sources. Preserve existing section anchors and copyable prompts when changing source locations.

Short skill READMEs link to the published documentation so installed copies do not depend on files outside their folder. The site renderer turns links within this site into relative, same-tab navigation. Update repository and documentation cross-links when moving a source; the public URL need not change with its source path.

Historical experiment records remain in `examples/pplx-question-grouping/`, with the retired narrative in `records/pplx-question-grouping/`. Neither directory is an input to the published site. Preserve those records and their hashes when editing the reader guides. The build clears generated `_site/` before rendering so removed pages and evidence downloads cannot survive a local rebuild. Only explicitly selected documentation, skill files, and site assets are published.

The Gemini video lesson uses the shared shell with dedicated content, CSS and JavaScript in `docs/gemini-decision/lesson.*`. The build copies only the selected files from `lesson/` and creates the downloadable request from the same MP4 and questions used on the page. The earlier Markdown guide remains available at `skills/gemini-decision/earlier.html`. Existing bookmarks to its sections redirect there. Test the new guide over HTTP so the full request can load. Check the ZIP with Node.js 22 or later by running `node test.mjs` in the extracted gemini-mugs directory.

The Minto guide uses docs/minto/email.html and email.css. The before and after emails still come from skills/minto/README.md, which also renders at skills/minto/earlier.html for existing bookmarks.

The homepage directory and editorial copy live in `site/home.mjs` and `site/home.css`. The shared navigation, Search panel, and separate `install.html` page are assembled by `site/build.mjs`. Keep installation guidance in sync with `install.md`.

The Xray guide uses `docs/xray/story.html`, `records.json`, `xray.css` and `xray.js`. The site builder renders the skill README at `skills/xray/earlier.html` and redirects its older bookmarks. The screenshot in `docs/xray/message.png` is excluded from the MIT licence. See [image credits](../ATTRIBUTION.md#third-party-images).
