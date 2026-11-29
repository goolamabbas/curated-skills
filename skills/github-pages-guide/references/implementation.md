# Implementation and publication notes

Consult the relevant portions when changing links, interactive content, or deployment. A small copy edit does not require every check below.

## Links

Resolve relative URLs against each page's actual URL. Classify links using both origin and the site's repository path; another project on the same GitHub Pages domain is not automatically internal. Preserve fragments, download semantics, and non-web links. Avoid duplicating link attributes or labels during rebuilds. Do not force a new tab for downloads or mail links merely because they are links. Standardize external-link accessibility with one pattern (`<span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>`) rather than printing `(new tab)` visually. Link generated reference or source subpages back to their parent guide rather than blindly to the site root, and render plain-text files linked from site chrome (such as `LICENSE`) in a styled page where helpful.

## Markdown, CSS, and interactive content

- **Avoid paired single tildes in Markdown:** Never put two single `~` characters on the same line (such as `~$5 ... ~$10`), because GFM renders them as `<del>` strikethroughs; write `"about ..."` instead.
- **Prevent mobile horizontal overflow in grids:** Use `minmax(0, 1fr)` on CSS Grid columns and set `min-width: 0` plus `overflow-wrap: anywhere` on cards and `<pre><code>` blocks so long URLs or copyable install prompts wrap cleanly on phones.
- Keep two-column tables readable on phones; put genuinely wide tables in labelled, keyboard-accessible horizontal scroll regions without overflowing the page.
- Copy the complete source block, preserving characters and line breaks; visual wrapping must not alter copied content. Label controls for their actual content: prompt, command, endpoint, configuration, or JSON. Verify success and provide a usable fallback.
- Give repeated headings unique stable IDs. Direct links into collapsed `<details>` content should reveal it. Preserve native mobile anchor behaviour; do not close a navigation disclosure in a way that shifts the destination unexpectedly.
- Reserve image dimensions to avoid anchor shifts. Keep visible focus, meaningful link labels, status announcements, and reduced-motion support.

## Page identity and sharing

For new pages or changes affecting publication metadata, check descriptive page titles, descriptions, and a working favicon. Use canonical URLs that match the deployed location, including the project base path (for example, `.../` rather than `.../index.html` on the homepage). Where social previews serve the project, check Open Graph and card metadata and any preview image’s public URL. Report only behavior actually checked. Keep these checks proportionate to the change.

## GitHub Pages deployment

Inspect the existing publishing configuration and output directory. Respect the repository's chosen build and deployment method. Account for project-site base paths, custom domains where present, and static-hosting constraints; do not assume a server runtime or that root-relative paths work under a repository subpath. Keep credentials and private source records out of published output.

## Publication checks

Before publication, inspect the diff and run the existing build when the project uses one. Verify `0` broken internal links and fragments, `0` unexpected `<del>` tags in generated HTML, valid assets, canonical URLs, and consistent new-tab classification. Compare copied/source-derived blocks to the maintained source. Check desktop and phone rendering (including zero horizontal overflow), the main reading journey, and relevant interactions in a real browser. For new-tab links, verify that the source page retains its location and expanded state.

After authorized publication, confirm the correct commit and deployment succeeded. Verify live output matches the tested build and follow the main live navigation. If a browser shows old content, distinguish cached state from a failed deployment; refresh before changing correct source. Stop after bounded checks pass unless new evidence warrants more work.

Report the live or local URL, what changed, verification limits, and whether anything remains unpublished. Explain which existing links need updating; unchanged canonical URLs usually need no updates to existing shared links. Keep a straightforward Git rollback path.
