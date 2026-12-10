# Implementation and publication notes

Consult the relevant sections when changing links, rendering, interactive controls, installers, or deployment. A small copy edit does not require every check below.

## Links and navigation

- Resolve relative URLs against each page's actual URL, classifying internal vs. external links using both origin and the repository subpath.
- Preserve fragments, download semantics, and non-web links; never force a new tab for downloads or mail links.
- Standardize new-tab external links with `rel="noopener noreferrer"` and one accessible pattern (`<span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>`) rather than printing `(new tab)` visually. Avoid duplicating attributes on rebuilds.
- Link generated reference or source subpages back to their parent guide rather than blindly to the site root.

## Markdown, CSS, and interactive controls

- **Avoid paired single tildes in Markdown:** Never put two single `~` characters on the same line (GFM renders them as `<del>` strikethroughs); write `"about ..."` instead.
- **Prevent mobile grid and code overflow:** Use `minmax(0, 1fr)` on CSS Grid columns, and set `min-width: 0` plus `overflow-wrap: anywhere` on cards, `<pre><code>` blocks, and article body links (such as `.article a`) so long URLs wrap cleanly on phones.
- **Prevent table clipping and screen-reader-span viewport escape:**
  - Never put a blanket `min-width` on 2-column tables (it clips columns inside grids and on `390px` phones while passing naive page-width checks); keep 2-column tables naturally responsive (`min-width: 0`).
  - Always set `position: relative; max-width: 100%; overflow-x: auto;` on horizontal table scroll wrappers (such as `.table-scroll`, with `overflow-x: clip;` on `body`). `position: relative` is the primary containing-block fix: without it, `position: absolute` screen-reader spans (such as `.sr-only`) on external links inside wider scrolled tables escape to `<html>` and silently expand mobile viewports past `390px`.
  - For 3+ column tables, stack rows on phones using `data-label` attributes or verify horizontal scroll containers do not clip key columns.
- **Keep compact numeric transitions together:** Use `&nbsp;` inside short numeric ranges or transitions so arrows and numbers do not orphan across lines.
- **Harden custom Markdown renderers and wrapped HTML:**
  - Always pass a callback function to `String.prototype.replace` when inserting raw text, preventing both `$1` backreference corruption on capture-group regexes and special replacement patterns (`$$`, `$&`, `` $` ``, `$'`) on plain-string replacements.
  - Test nested inline emphasis (`**... *italic* ...**`) and multi-paragraph or nested `<ol>` lists so numbering never resets to `1.`.
  - When wrapping saved HTML artifacts in site chrome, downgrade duplicate `<h1>` tags, provide an inline SVG favicon (preventing `/favicon.ico` 404s), rewrite relative links, and set `word-break: normal` on table headers.
- **Copy controls, anchors, and accessibility:** Copy the complete source text with characters and line breaks intact; label controls for their actual content (prompt, install prompt, command, JSON). Give repeated headings unique stable IDs, reveal collapsed `<details>` on direct anchor jumps, reserve image dimensions, and preserve visible focus and reduced-motion support.

## Installers, checksums, and security disclosures

- **Pin tagged releases cleanly:** Do not fall back to `/releases/latest/` inside installers or prompts that promise a fixed release; reference the exact tag's `SHA256SUMS` or embed the expected SHA-256 directly.
- **State the real checksum boundary:** A SHA-256 hosted in the same repository verifies download integrity (corruption or partial transfers), not repository compromise or independent code signing. State that boundary plainly.
- **Disclose test-harness conditions:** Whenever citing a security or isolation measurement, state the exact test conditions (clean-room folder, disabled tools, or bypassed prompts) rather than implying OS-enforced isolation in live workspaces.

## Metadata and GitHub Pages deployment

- Check descriptive `<title>`, `<meta name="description">`, favicon, and Open Graph tags on new or updated pages.
- Emit `<link rel="canonical">` and `og:url` matching the deployed directory path (for example, `.../` rather than `.../index.html` on directory index pages).
- Respect the repository's existing build and Pages workflow. Account for project-site subpaths and static-hosting constraints (never assume root-relative `/` paths work on project sites). Keep credentials and private source records out of published output.
- **First-time GitHub Pages setup:** When a repository has no build or Pages workflow yet, start with plain static HTML/CSS or a zero-dependency Node build script outputting `_site/`, add a minimal GitHub Actions workflow (`actions/configure-pages` + `upload-pages-artifact` + `deploy-pages`), and tell the user to enable **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Publication QA checks

Before publishing, inspect the diff, run the project's build, and run lightweight automated checks asserting:
- `0` broken internal links and fragments, `0` duplicate IDs, and `0` unexpected `<del>` tags in generated HTML.
- Exactly one `<h1>` per page, `0` raw Markdown leaks (`**`, unparsed links), `0` local filesystem path leaks (`/Users/`, `/home/`), and `0` leaked internal drafting shorthand in user-facing copy.
- `0` competing adjacent links to the same anchor, valid canonical URLs, consistent new-tab handling, and version/checksum parity across installers and guides.
- When structured evidence files (JSON/CSV) back published summary counts, programmatically reconcile headline numbers against those artifacts.

Verify real rendered pages in headless or real Chrome at desktop (`1280px`) and mobile (`390px`) widths (or report browser QA as skipped if no browser is available in the environment):
- Assert `documentElement.scrollWidth <= documentElement.clientWidth`, **exact `window.innerWidth === 390`** under mobile emulation (catching silent viewport zoom-out from escaped `position: absolute` elements), and `el.scrollWidth <= el.clientWidth + 1` on containers that should not clip.
- Inspect screenshots, click interactive tabs/disclosures/copy buttons, and confirm new-tab links preserve source scroll state.

After authorized publication, confirm the GitHub Pages workflow succeeded for the merged commit and verify the live URL matches the tested build (accounting for CDN cache before blaming source).
