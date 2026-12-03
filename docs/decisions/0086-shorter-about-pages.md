# 0086. Shorter About pages, and the decision log on GitHub

Status: accepted (2026-12-02). Amends design section 4.3 and decision 0037.
Phase: P1

## Context

The owner found About, How it's built, Data, Open questions and Credits too long. How it's built was the longest: an architecture diagram, all 85 decision records behind a spoiler gate, three count tables, and long sections on each method. The pages also did not say who made the site or how, and the owner wanted it clear that they are not an expert on McCarthy, the novel or the borderlands, and that the site is a place to collaborate.

## Decision

- **About opens with two short paragraphs, chosen by the owner.** They say why a geographer made the map, what it does, how sure its places are, and that it is one reader's best guess and open to corrections. "Why a map", "Further reading" and "More" are cut. The privacy details fold under "The details".
- **How it's built opens in the owner's voice**, as a geospatial developer building iteratively with AI tools under their direction. It names no one, so the portfolio question stays open (`docs/roadmap.md`). This amends decision 0037, which allowed "I" only at the top of About.
- **The decision records stay on GitHub.** The page links to `docs/decisions` with a warning that the records contain spoilers. It no longer lists them, so the spoiler gate, the in-page Markdown renderer and the spoiler walk's check for shown records are removed.
- **The architecture diagram is dropped from the page.** Design section 4.1 keeps it.
- **Each method gets a short summary,** with the detail folded under "More" and a link to `docs/placement-method.md` or the method's decision record. The count tables fold under one heading, and the tile sizes become one sentence.
- **The Data page drops its per-layer property tables.** The meaning of every property now sits in `data/schema/story-layer.schema.json`, as its `description`, where tools that read the schema find it. The page links to the schemas.
- **Credits keeps every credit line and licence word for word,** because the sources' terms ask for them. Only the notes on how each source is used are shorter.

## Alternatives

- **Keep the records on the page, as titles only.** Shorter, but it keeps the spoiler gate for a list most readers skip.
- **Cut the method detail from the site.** The owner preferred to keep some of it, folded.
- **Generate the Data page's tables from the schema.** They were generated already. The schema is the one place the meanings need to live, and a data user reads the schema, not the page.

## Consequences

- A new decision record no longer changes the site.
- The site still says how sure each place is and how it was placed, on every card. The pages say less about the methods, and the repository says the rest.
