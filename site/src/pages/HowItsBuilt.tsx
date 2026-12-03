import facts from 'virtual:site-facts'
import { CERTAINTY_LABEL } from '../panel/certainty'
import { bytes, layerLabel, REPO_URL, repoUrl } from './format'

const decision = (file: string) => repoUrl(`docs/decisions/${file}.md`)

function CountTable({ by, caption }: { by: 'certainty' | 'source' | 'method'; caption: string }) {
  const values = [...new Set(facts.layers.flatMap((l) => Object.keys(l[by])))].sort()
  return (
    <table>
      <caption>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">{by}</th>
          {facts.layers.map((l) => (
            <th key={l.name} scope="col" className="num">
              {layerLabel(l.name)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {values.map((v) => (
          <tr key={v}>
            <th scope="row">{v}</th>
            {facts.layers.map((l) => (
              <td key={l.name} className="num">
                {l[by][v] ?? ''}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function HowItsBuilt() {
  const measured = facts.tiles.every((t) => t.bytes !== null)
  const tileTotal = facts.tiles.reduce((sum, t) => sum + (t.bytes ?? 0), 0)
  return (
    <>
      <p className="lede">
        I’m a geospatial developer, and this site is also an experiment in agentic development: building iteratively
        with AI tools under my direction. The <a href={repoUrl('docs/decisions')}>decision log</a> on GitHub records
        every judgement call and technical choice along the way. The records name places from the whole book, so they
        contain spoilers.
      </p>
      <p>
        The site is static: the story as <a href="#/data">open data</a> in GeoJSON, the map’s relief and labels as
        PMTiles archives, and no server or database. A pipeline in the <a href={REPO_URL}>repository</a> builds the
        data from open sources, and GitHub Pages serves the site. <a href="#/credits">Credits</a> lists every source.
      </p>

      <h2>How places are worked out</h2>
      <p>
        A named place is looked up in the gazetteers (GNIS in the US, GeoNames in Mexico, Wikidata). Where a name
        fits several features, the distances, directions and order of the stops around it pick one. An unnamed stop is
        worked out from its clues, and becomes an area as wide as those clues allow, with a best guess inside it. Where
        two clues disagree, the map follows the stronger one and lists the other among the{' '}
        <a href="#/open-questions">open questions</a>. The whole method, with a decision tree, is in{' '}
        <a href={repoUrl('docs/placement-method.md')}>docs/placement-method.md</a>.
      </p>
      <details>
        <summary>More</summary>
        <p>
          Where the book puts a stop at part of a landform, such as the head of a draw or a pass through a range, the
          map looks first for a named point. GNIS records where each draw heads as well as where it ends, and records
          passes as places of their own. Only where no named point exists does the elevation model propose one, and
          then a person decides.
        </p>
        <p>
          An unnamed stop’s clues are the stops before and after it, the direction and time of travel, the roads and
          rivers the book names, and what a character can see. Each measurement is a short script on open data. The
          ground under each landform stop is checked against what the book says it should be (a saddle for a pass,
          low ground for a valley floor), and a view can be tested by working out what is in sight from the stop.
        </p>
        <p>
          Most areas are then cut to the ground the clues describe: a river and its banks, a valley floor, a road’s
          verge, the side of a border. Each cut is a short rule on open data, written out on the area’s card. A rule
          draws the ground a clue points to, not the place itself, and no area grows beyond the first, widest guess. No
          open map of the 1940s roads in Chihuahua and Sonora was found, so a straight line between the towns stands in
          for an old road there (<a href={decision('0020-drafted-inferred-areas')}>decision 0020</a>).
        </p>
      </details>

      <h2>Routes</h2>
      <p>
        Where the book names the road or river a rider follows, the route traces today’s line of it. Across the
        sierras and up the long valleys, the route is modelled as the way of least effort over the ground. Elsewhere,
        a gentle curve says only that the way is unknown. Each leg says how its line was drawn.
      </p>
      <details>
        <summary>More</summary>
        <p>
          Traced legs follow Census roads and USGS rivers in the US, and INEGI’s roads and rivers in Mexico. Modelled
          legs run on a 90 m grid of the Copernicus elevation model. A horse’s speed falls with the slope by Tobler’s
          hiking function, about 6 km/h on the flat, and the wolf’s is about 5 km/h. Steep ground, canyon walls, rivers
          and lakes cost more, and today’s dirt tracks cost a little less where the book has the rider on a road. The
          path is then smoothed, so that it reads as a ride, not a staircase.
        </p>
        <p>
          A modelled line is a plausible way, not the one taken. The weights are judgements, and on about a dozen legs
          a different weighting moves the line by 5 km or more. The model also checks the story: on one leg, the
          book’s timing asks a horse for about 100 km in a day, which is listed as an open question (
          <a href={decision('0021-modelled-routes')}>decision 0021</a>).
        </p>
      </details>

      <h2>Relief and mountains</h2>
      <p>
        The ground comes from the Copernicus 30 m elevation model. The hachures, the short strokes that run down every
        slope, are drawn by Daniel Huffman’s Hachures script, then redrawn near the journeys after the Wheeler Survey’s
        sheets of the 1870s. The little drawn mountains mark summits that stand out from the country around them.
      </p>
      <details>
        <summary>More</summary>
        <p>
          Within 20 km of the journeys, the hachures are short strokes of one weight, packed closer where the ground is
          steeper, with crests left as thin white partings and valley floors as blank paper (
          <a href={decision('0024-wheeler-hachures')}>decision 0024</a>).
        </p>
        <p>
          A summit gets a glyph when its prominence, how far you would have to come down from it before climbing to
          higher ground, is at least 200 m. Medium glyphs start at 600 m and large ones at 1,000 m, so a glyph says how
          much a mountain stands out, not how high it is. Each summit takes the name of the nearest named summit, mesa
          or ridge within 2 km, and the name decides the drawing: a mesa is flat-topped, a summit with no telling name
          is a peak. The outline is a symbol, not a portrait of that mountain.
        </p>
      </details>

      <h2>The Oblique view</h2>
      <p>
        The Oblique view stands the mountains up off a flat, north-up map, by Bernhard Jenny and Tom Patterson’s{' '}
        <a href="https://doi.org/10.14714/CP57.279">plan oblique relief</a>: every point is nudged north in proportion
        to its height. Its style follows maps gathered in Carl Churchill’s{' '}
        <a href="https://churchillgeo.com/variety-in-hachure/">
          <cite>Variety in hachure</cite>
        </a>
        .
      </p>
      <details>
        <summary>More</summary>
        <p>
          Three maps shaped it: Tau Rho Alpha’s <cite>Atlas of Oblique Maps</cite> (1988) for its long downhill strokes,
          Frank Holmes’s <cite>Estado da Guanabara</cite> (1965) for its stippled flats, and Charles Owens’s{' '}
          <cite>The Panama Canal</cite> (1928) for its bold shadows. The land cover comes from the CEC’s North American
          Land Cover map, which treats both sides of the border alike. It can’t tell pine from oak, so the trees are
          sorted by height, after David Brown’s biotic communities of the Southwest (
          <a href={decision('0040-oblique-strokes-and-land-cover')}>decision 0040</a>).
        </p>
      </details>

      <h2>Caveats</h2>
      <ul>
        <li>
          <strong>Ranches, springs and period places</strong> come from today’s gazetteers, which don’t say when a
          place was founded or given up. Some may not match the 1940s.
        </li>
        <li>
          <strong>Rivers, lakes and relief</strong> are drawn as they are now, which may not be quite where they were
          then.
        </li>
        <li>
          <strong>Modelled routes and inferred areas</strong> are best guesses, and any of them can be redrawn when a
          reader brings more.
        </li>
      </ul>

      <h2>The data in numbers</h2>
      <p>
        Every feature carries its certainty, its source and the method that placed it. The{' '}
        <a href="#/data">Data page</a> has every layer to download.
      </p>
      <details>
        <summary>Counts by certainty, source and method</summary>
        <div className="tables">
          <CountTable by="certainty" caption="Features by certainty" />
          <CountTable by="source" caption="Features by source" />
          <CountTable by="method" caption="Features by method" />
        </div>
        <p>
          The map names each certainty in plain words:{' '}
          {Object.entries(CERTAINTY_LABEL).map(([value, label], i, all) => (
            <span key={value}>
              <code>{value}</code> is “{label}”{i < all.length - 1 ? ', ' : '.'}
            </span>
          ))}{' '}
          {measured
            ? `The map’s tiles come to ${bytes(tileTotal)}, from release ${facts.tileRelease}, and the published data to ${bytes(facts.dataBytes)}.`
            : `The published data comes to ${bytes(facts.dataBytes)}.`}
        </p>
      </details>
    </>
  )
}
