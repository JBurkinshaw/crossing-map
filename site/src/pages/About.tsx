import { COUNTING } from '../analytics'
import { showIntroduction } from '../welcome/showIntroduction'
import { CERTAINTY_LABEL } from '../panel/certainty'
import { FEEDBACK_FORM, feedbackUrl, REPO_URL } from './format'

export function About() {
  const form = feedbackUrl({ kind: 'general' })
  return (
    <>
      <p className="lede">
        <cite>The Crossing</cite> moves through real landscapes on both sides of the US/Mexico border, but the book has
        no map. McCarthy names towns, rivers and ranges, and measures the ground in days on horseback. As a geographer, I
        wanted to know where these places are and to get a better feel for them. This site maps those places and the
        routes between them, follows each journey stop by stop, and gives English translations of the novel’s Spanish.
        If you like, it hides everything past where you’ve read.
      </p>
      <p>
        Where the book names a place, a pin marks the best estimate of where it is. Where the book only describes a
        place, the map shows the area its clues point to and says how certain it is. The locations are worked out from
        open data and geospatial analysis, as a starting point rather than the last word. I’m not an expert on
        McCarthy, the novel or the borderlands. I’m pulling together what’s known, and making a place where others can add to it.
        {FEEDBACK_FORM && ' If you know better, you can suggest a correction from any place on the map.'}
      </p>

      <p>
        <button type="button" className="link" onClick={showIntroduction}>
          Show the introduction again
        </button>
      </p>

      <h2>How to use it</h2>
      <ol>
        <li>
          Tell the map how far you’ve read. It hides everything after that point, and you can change it any time from
          the reading-progress button in the panel.
        </li>
        <li>
          Pick a journey and press <strong>Next</strong> to follow it stop by stop.
        </li>
        <li>Tap anything on the map, such as a place or a route, to read about it.</li>
      </ol>
      <p>
        The book has no chapters, so the site splits each Part into episodes where a new scene starts, and names each by
        its opening words.
      </p>

      <h2>How certain are the locations?</h2>
      <p>Every place, route and area says how certain the map is about it.</p>
      {/* The names match the cards (panel/certainty.ts); How it's built maps them to the data's values. */}
      <ul>
        <li>
          <strong>{CERTAINTY_LABEL.located}:</strong> the book names the place, and it’s on today’s maps.
        </li>
        <li>
          <strong>{CERTAINTY_LABEL.approximate}:</strong> the pin stands in for something bigger, like a mountain range
          marked at its highest point.
        </li>
        <li>
          <strong>{CERTAINTY_LABEL.inferred}:</strong> the book doesn’t name the place, so the map shows the area its
          clues point to. The reasoning is on the card.
        </li>
        <li>
          <strong>{CERTAINTY_LABEL.reported}:</strong> a character tells of it, and the book gives nothing more.
        </li>
      </ul>
      <p>Routes are drawn in three ways:</p>
      {/* As the layer key draws them (map/tokens.ts, routeLines; decision 0033). */}
      <ul>
        <li>
          <strong>Solid</strong> where they follow a road or river the book names.
        </li>
        <li>
          <strong>Long dashes</strong> where this site has worked out a likely way over the ground.
        </li>
        <li>
          <strong>Short dashes</strong> where the line only joins the stops.
        </li>
      </ul>
      <h2>About the text</h2>
      <p>
        The notes are in this site’s own words, and the site doesn’t reproduce the novel. Each Spanish line shows only
        its first few words, with the site’s English in full, and search finds a line from any word in it. Page numbers
        are to the Vintage paperback.
      </p>

      <h2>Privacy</h2>
      <p>This site doesn’t track you. It has no accounts and no cookies, and it doesn’t record how far you’ve read.</p>
      <p>
        <strong>Your place in the book</strong> is saved in your own browser, so the map opens where you left off. It
        never leaves your device.
      </p>
      {COUNTING && (
        <p>
          <strong>Visits are counted</strong> with <a href="https://www.goatcounter.com/">GoatCounter</a>, a
          privacy-friendly service. It counts which pages and map views are used, but it doesn’t keep your IP address
          and can’t tell who you are.
        </p>
      )}
      {form && (
        <p>
          <strong>Suggestions</strong> sent through{' '}
          <a href={form} target="_blank" rel="noreferrer">
            the form
          </a>{' '}
          go to <a href="https://tally.so/">Tally</a>, which runs it, and on to the site’s author. Your name and email
          are optional, and are used only to credit you in the{' '}
          <a href={`${REPO_URL}/blob/main/docs/CHANGELOG.md`}>changelog</a> and to reply. To have a suggestion deleted,
          ask through the same form.
        </p>
      )}
      <details>
        <summary>The details</summary>
        <p>
          Like any website, the services that deliver it see your IP address:{' '}
          <a href="https://pages.github.com/">GitHub Pages</a> for every page
          {form ? ', ' : ', and '}
          <a href="https://www.maptiler.com/">MapTiler</a> only if you switch to Satellite or Topo
          {form && ', and Tally only if you open the form'}.{' '}
          {COUNTING &&
            'GoatCounter also records the page you came from, your screen width, browser and country, and keeps its data in Finland and Germany. '}
          Privacy policies:{' '}
          <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub</a>,{' '}
          <a href="https://www.maptiler.com/privacy-policy/">MapTiler</a>
          {COUNTING && (
            <>
              , <a href="https://www.goatcounter.com/help/privacy">GoatCounter</a>
            </>
          )}
          {form && (
            <>
              , <a href="https://tally.so/help/privacy-policy">Tally</a>
            </>
          )}
          .
        </p>
      </details>
    </>
  )
}
