# Implementation and publication notes

Consult the relevant portions when changing links, interactive content, or deployment. A small copy edit does not require every check below.

## Links

Resolve relative URLs against each page's actual URL. Classify links using both origin and the site's repository path; another project on the same GitHub Pages domain is not automatically internal. Preserve fragments, download semantics, and non-web links. Avoid duplicating link attributes or labels during rebuilds. Do not force a new tab for downloads or mail links merely because they are links. Standardize external-link accessibility with one pattern (`<span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>`) rather than printing `(new tab)` visually. Link generated reference or source subpages back to their parent guide rather than blindly to the site root, and render plain-text files linked from site chrome (such as `LICENSE`) in a styled page where helpful.

## Markdown, CSS, and interactive content

- **Avoid paired single tildes in Markdown:** Never put two single `~` characters on the same line (such as `~$5 ... ~$10`), because GFM renders them as `<del>` strikethroughs; write `"about ..."` instead.
- **Prevent mobile horizontal overflow in grids:** Use `minmax(0, 1fr)` on CSS Grid columns and set `min-width: 0` plus `overflow-wrap: anywhere` on cards and `<pre><code>` blocks so long URLs or copyable install prompts wrap cleanly on phones.
- **Prevent silent table clipping, `.sr-only` escape, and wide-table overflow on phones:** Never put a blanket `min-width` (such as `min-width: 580px`) on 2-column tables; it passes page-level `documentElement.scrollWidth` checks while silently clipping columns inside multi-column grids and on `390px` phones. Always set `position: relative; max-width: 100%; overflow-x: auto;` on `.table-scroll` (and `overflow-x: clip;` on `body`): without `position: relative`, any `position: absolute` `.sr-only` span on an external link inside a wider scrollable table escapes to `<html>` and silently expands the mobile layout viewport past `390px`. Keep 2-column tables naturally responsive; for 3+ column tables, emit `data-label` attributes on cells and stack rows cleanly on phones (`.stack-mobile`) or verify scroll containers do not clip critical payoff columns.
- **Bind compact numeric transitions:** Use non-breaking spaces in heading or card units (such as `(6&nbsp;→&nbsp;15)`) so arrows and numbers do not orphan onto separate lines.
- **Harden custom Markdown renderers and wrapped HTML reports:** When writing a zero-dependency Markdown renderer, always pass callback functions to `String.prototype.replace` (so literal strings like `"$10"` are not corrupted by `$1` backreference syntax), test nested inline emphasis (`**... *italic* ...**`), and test multi-paragraph or indented-sub-bullet `<ol>` lists so numbering does not reset to `1.`. When wrapping saved HTML reports inside site chrome, downgrade duplicate `<h1>` tags, include an inline SVG favicon (avoiding `/favicon.ico` 404s), rewrite relative transcript links, and set `word-break: normal` so mobile table headers do not wrap letter by letter.
- Copy the complete source block, preserving characters and line breaks; visual wrapping must not alter copied content. Label controls for their actual content: prompt, command, endpoint, configuration, or JSON. Verify success and provide a usable fallback.
- Give repeated headings unique stable IDs. Direct links into collapsed `<details>` content should reveal it. Preserve native mobile anchor behaviour; do not close a navigation disclosure in a way that shifts the destination unexpectedly.
- Reserve image dimensions to avoid anchor shifts. Keep visible focus, meaningful link labels, status announcements, and reduced-motion support.

## Installers, checksums, and security disclosures

- **Pin tagged releases cleanly:** Do not fall back to `/releases/latest/` inside version-pinned installers or prompts that promise a fixed release. When publishing a copyable install prompt for a specific release, embed the expected SHA-256 directly in the prompt or reference a matching `SHA256SUMS` asset for that exact tag.
- **State the real checksum boundary:** A SHA-256 hosted in the same repository detects download corruption or partial transfers, not repository compromise. State what the checksum does and does not protect against rather than overselling it as independent signing.
- **Disclose test conditions behind isolation claims:** If an observed security or isolation result (such as `"0 tool calls"`) was measured in an empty clean-room folder or with approval prompts bypassed, state those test conditions plainly rather than implying OS-enforced isolation in live workspaces with inherited MCP servers or tools.

## Page identity and sharing

For new pages or changes affecting publication metadata, check descriptive page titles, descriptions, and a working favicon. Use canonical URLs that match the deployed location, including the project base path (for example, `.../` rather than `.../index.html` on the homepage). Where social previews serve the project, check Open Graph and card metadata and any preview image’s public URL. Report only behavior actually checked. Keep these checks proportionate to the change.

## GitHub Pages deployment

Inspect the existing publishing configuration and output directory. Respect the repository's chosen build and deployment method. Account for project-site base paths, custom domains where present, and static-hosting constraints; do not assume a server runtime or that root-relative paths work under a repository subpath. Keep credentials and private source records out of published output.

## Publication checks

Before publication, inspect the diff and run the existing build when the project uses one. Run a lightweight static QA check (locally and in CI when appropriate) asserting:
- `0` broken internal links and fragments, `0` duplicate IDs, and `0` unexpected `<del>` tags in generated HTML.
- Exactly one `<h1>` per page, `0` raw Markdown leaks (`**`, unparsed links), `0` local filesystem path leaks (`/Users/`, `/home/`), and `0` leaked internal builder shorthand (`Step 01`, `Card 01–04`, `Brief 1–4`, `Phase A/B`) in user-facing copy.
- `0` competing adjacent links to the same anchor (such as `below` sitting next to `Try this test ↓`), valid assets, canonical URLs, consistent new-tab classification, raw report exclusion from `sitemap.xml`, and version/SHA sync across installers and guides.
- Where structured evidence files exist (such as `evidence/*/summary.json`), programmatically reconcile published headline counts (`found / declined / missed` and per-source tallies) against those files.

Verify real rendered output in a headless or real browser at desktop (`1280px`) and mobile (`390px`) widths — not just static builds:
- Assert `documentElement.scrollWidth <= documentElement.clientWidth`, exact `window.innerWidth === 390` on mobile emulation (catching silent viewport zoom-out from escaped `position: absolute` elements such as `.sr-only` spans inside tables), **and** `el.scrollWidth <= el.clientWidth + 1` on every `.table-scroll` or card container that should not clip.
- Inspect actual screenshots, click interactive tabs/disclosures/copy buttons, and confirm new-tab links preserve source page scroll position and expanded state.
- Compare copied/source-derived blocks to the maintained source.

After authorized publication, confirm the correct commit and deployment succeeded. Verify live output matches the tested build and follow the main live navigation. If a browser shows old content, distinguish cached state from a failed deployment; refresh before changing correct source. Stop after bounded checks pass unless new evidence warrants more work.

Report the live or local URL, what changed, verification limits, and whether anything remains unpublished. Explain which existing links need updating; unchanged canonical URLs usually need no updates to existing shared links. Keep a straightforward Git rollback path.
