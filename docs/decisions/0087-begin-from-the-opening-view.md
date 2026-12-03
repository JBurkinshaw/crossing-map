# 0087. Begin from the opening view, at zoom 11

Status: accepted (2026-12-03). Amends 0060 and 0082.
Phase: P1

## Context

The map opens on the opening view, the title and the large drawings at about zoom 5.5 (decision 0082). The panel was already on the first stop of J1, or on the stop the reader reached most recently, with Back and Next and the stop's text showing, while the map was nowhere near that stop. Next skipped to the second stop, so the first one never had the map's attention. Stepping flew to at least zoom 9, where the hachures and drawings are still sparse. The owner asked for a Begin button that takes the reader to the first stop of J1, closer in, with Back and Next after it.

## Decision

- **In the opening view the panel offers one button in place of Back and Next.** "Begin: The she-wolf, north out of Sonora" at the start of the book. "Continue: <stop>" for a reader part way through, at the stop they reached most recently (`spoiler/resume.ts`) or their saved place. On phones it is the drawer's peek row, where the stepper is.
- **The stop's section waits for it.** Before the reader begins, the panel shows the journey picker and All stops but not the stop, so the text never describes a place the map is not showing.
- **Begin and Continue fly to the stop at zoom 11** or closer, where the hachures, the land cover and the drawings show in full. It is the zoom of the link preview's view (decision 0084) and the closest the map frames an area. Stepping keeps its floor of zoom 9, so after Begin the reader stays at 11 unless they zoom out.
- **Any move begins.** A stop picked from All stops or on the map, search, a translation, a change of journey or the map's home button all leave the opening state. A shared link with a `#map=` view opens on that view and starts begun.
- **The opening state shows once,** on the first view after the site loads. Setting progress later flies to the stop as before.

## Alternatives

- **Keep Back and Next, and make Next go to the first stop.** No new button, but "Next" from a view of the whole country does not say where it goes, and Back would be disabled at a stop the map has not shown.
- **A Begin button on the map.** More prominent on desktop, but it would sit over the title and the drawings, and on phones the drawer's peek row is where the thumb already is.
- **Raise stepping's floor to zoom 11 too.** Long legs, such as J7's, would then lose the country between stops. Starting at 11 gives the detail, and the reader chooses from there.

## Consequences

- A first visit shows one obvious way into the story.
- The panel's stepper is no longer the first thing on load. The spoiler walk steps through All stops, which still shows, so it is unchanged.
