# Originating project lessons

These historical examples explain design choices in two educational sites. They are not required reading, templates, or claims about current deployments.

## Separate intelligence and search

[Visit Separate Intelligence and Search](https://goolamabbas.github.io/separate-intelligence-and-search/).

The introduction needed readers to understand the distinction between an assistant and research tools before making setup decisions. Moving secondary actions into navigation reduced competition with that explanation. A larger cookbook benefited from search, filtering, expandable examples, and stable anchors; the short introduction did not need those features.

Transferable lesson: choose actions and navigation for the reader's immediate question and the amount of content. A catalogue visitor may reasonably want installation much sooner.

## Portable LLM Council

[Visit Portable LLM Council](https://goolamabbas.github.io/portable-llm-council/).

The overview explained the method, offered a concrete example, and then led toward setup. A full sample could open separately so readers could compare it with the overview. The sample distinguished a fictional scenario, actual returned outputs, and editorial summaries. Builders reused maintained prompts and outputs rather than manually duplicating them.

Transferable lesson: show enough of the result to make its value concrete, preserve evidence labels, and avoid source drift. Neither a separate sample page nor new-tab navigation is compulsory for other sites.

## Curated Skills

[Visit Curated Skills](https://goolamabbas.github.io/curated-skills/).

An early version listed five unrelated skills in one flat two-column grid (leaving an orphan fifth card), opened with a defensive disclaimer box, and asked non-programmers to unzip an entire repository manually. Splitting the catalogue into everyday vs. builder groups, replacing a weak synthetic snippet with a side-by-side live-observed example, and offering verified per-skill ZIP uploads alongside a 1-line install prompt made the site immediately usable for non-programmers without losing developer depth.

Transferable lesson: group multi-audience catalogues by reader job, verify live app install flows before writing setup steps, and keep manual/CLI details inside collapsible drawers.

## Apply selectively

Carry over useful principles, not repository URLs, provider-specific content, council methodology, exact colours, or page counts. Do not modify the originating sites as an implicit part of applying these lessons elsewhere.
