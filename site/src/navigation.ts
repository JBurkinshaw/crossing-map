import { useEffect, useMemo, useReducer, useRef, useState, type RefObject } from 'react'
import type { MapRef } from '@vis.gl/react-maplibre'
import type { Feature, Geometry } from 'geojson'
import type { Story, StoryProps } from './data/story'
import type { Translation } from './data/translations'
import { OPENING_BOUNDS } from './map/largeArt'
import { isPhone, motion } from './map/setup'
import type { SearchHit } from './panel/SearchBox'
import { hashParam } from './route'
import { savedPlaces, savePlace } from './spoiler/place'
import type { Progress } from './spoiler/progress'
import { resumeStop } from './spoiler/resume'
import { bounds, byId, clickResult, corridorBounds, journeyStops, journeysOf, neighbourJourneys, type MapPick } from './story/select'

// How the reader moves through the story: the journey in focus and its current stop, the place, area or road
// picked, and the translation picked. Every way in (the stepper, a click on the map, search, a translation)
// ends here, and each moves the map to what it opens.

// `stepping` is true once the reader steps from stop to stop; the road ahead then fades (design 9, data dimming).
// `crossedFrom` is the journey Back or Next just left, until the reader moves again: the stop says so.
// `begun` is false while the map shows the opening view: the panel offers Begin or Continue in place of Back and
// Next (decision 0087). Any move the reader makes begins. Only the opening `goto` leaves it as it was.
export type State = { journey: string; stopIndex: number; stepping: boolean; begun: boolean; crossedFrom?: string }
type Action =
  | { type: 'journey'; journey: string }
  | { type: 'stop'; index: number }
  | { type: 'cross'; journey: string; index: number }
  | { type: 'goto'; journey: string; index: number; stepping: boolean; opening?: boolean }
  | { type: 'home' }

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'journey':
      return { journey: action.journey, stopIndex: 0, stepping: false, begun: true }
    case 'stop':
      return { journey: state.journey, stopIndex: action.index, stepping: true, begun: true }
    case 'cross':
      return { journey: action.journey, stopIndex: action.index, stepping: true, begun: true, crossedFrom: state.journey }
    case 'goto':
      return { journey: action.journey, stopIndex: action.index, stepping: action.stepping, begun: state.begun || !action.opening }
    case 'home':
      return { ...state, stepping: false, begun: true }
  }
}

// A place or area picked on the map or in search, or the road a line was spoken on (a route segment).
export type Selection = { layer: 'places' | 'areas' | 'journeys'; id: string } | null
type StoryFeature = Feature<Geometry, StoryProps>

// The whole of a journey: its stops, clear of the map's switches (top right), the zoom buttons (left), and the
// inset and cartouche (bottom right). Phones have no room to spare.
const framePadding = () => (isPhone() ? 30 : { top: 70, right: 130, bottom: 100, left: 80 })
function frameStops(map: MapRef | null, stops: StoryFeature[]) {
  if (stops.length > 0) map?.fitBounds(bounds(stops), { padding: framePadding(), duration: motion(1200) })
}

// The opening view: the title and every large drawing (decision 0082), clear of the same controls.
function frameOpening(map: MapRef | null) {
  const [w, s, e, n] = OPENING_BOUNDS
  map?.fitBounds([[w, s], [e, n]], { padding: framePadding(), duration: 0 })
}

// To a point, closer in if the map is far out; to an area or line, framed. Begin and Continue come in closer, to
// zoom 11, where the hachures, land cover and drawings show in full (decision 0087).
const BEGIN_ZOOM = 11
function flyToFeature(map: MapRef | null, f: StoryFeature, minZoom = 9) {
  if (!map) return
  if (f.geometry.type === 'Point') {
    map.flyTo({ center: f.geometry.coordinates as [number, number], zoom: Math.max(map.getZoom(), minZoom), duration: motion(1600) })
  } else {
    map.fitBounds(bounds([f]), { padding: 60, maxZoom: 11, duration: motion(1600) })
  }
}

type Options = {
  mapRef: RefObject<MapRef | null>
  // The story the map draws (the oblique copies in the Oblique view), and the flat story, which lists every
  // journey reached; both already filtered to the reader's progress.
  story: Story | null
  flat: Story | null
  translations: Translation[]
  // The reader's progress: setting it to an episode brings the stop they reached most recently into focus.
  progress: Progress
  // Shows a pick's card on phones: the drawer goes to half height, with the map still in view above it. A pick
  // from search always does (search opens the drawer fully); a click on the map only raises a lowered drawer.
  showCard: (from: 'search' | 'map') => void
}

export function useNavigation({ mapRef, story, flat, translations, progress, showCard }: Options) {
  // A shared link with a #map= view opens on that view, not the opening view, so it has begun.
  const [state, dispatch] = useReducer(reducer, { journey: 'J1', stopIndex: 0, stepping: false, begun: !!hashParam('map') })
  const [selection, setSelection] = useState<Selection>(null)
  const [translationId, setTranslationId] = useState<string | null>(null)

  // The journeys drawn so far and reached, from the flat story data (the oblique copies cover fewer).
  const journeys = useMemo(() => journeysOf(flat), [flat])
  // A journey not reached yet (after the reader moves progress back) gives way to the first one reached.
  const journey = journeys.some((j) => j.id === state.journey) ? state.journey : (journeys[0]?.id ?? '')
  const stopsOf = (j: string) => journeyStops(story, j)
  const stops = useMemo(() => journeyStops(story, journey), [story, journey])
  const stopIndex = Math.min(state.stopIndex, Math.max(0, stops.length - 1))
  // The journeys reached before and after this one, which Back and Next go on to from its ends (decision 0058).
  const { previous: previousJourney, next: nextJourney } = useMemo(
    () => neighbourJourneys(journeys.map((j) => j.id).filter((j) => journeyStops(story, j).length > 0), journey),
    [journeys, story, journey],
  )

  // Frame the whole journey when the data arrives and whenever the reader switches journey.
  // A shared link with a #map= view keeps its view on first load.
  const framed = useRef<string | null>(hashParam('map') ? 'from-link' : null)
  // The reader's place from the link or their last visit (spoiler/place.ts). It waits for the first story with a
  // stop in it: a first visit shows none until the reader sets their progress.
  const saved = useRef(savedPlaces())
  // The progress already turned into a journey and stop. On first load the reader's saved place comes into focus,
  // if they have reached it. Otherwise, and whenever the reader sets their progress, the stop they reached most
  // recently does (spoiler/resume.ts). Not started and finished keep the journey in focus. The map flies to the
  // stop, but the link's view wins on first load: the stop comes into focus without the map moving. One effect
  // does both this and the framing, so the framing cannot first fly to the journey the stop replaces.
  const resumed = useRef<Progress | null>(null)
  // The current stop is the reader's place from then on. This effect runs before the one below in the same
  // commit, so the opening stop cannot overwrite the saved place before it is restored.
  const stopId = stops[stopIndex]?.properties.id
  useEffect(() => {
    if (resumed.current !== null && stopId) savePlace(stopId)
  }, [stopId])
  useEffect(() => {
    if (!mapRef.current || !story) return
    if (resumed.current !== progress) {
      resumed.current = progress
      const place = saved.current.map((id) => byId(story, 'stops', id)).find((f) => f?.properties.journey)
      if (story.stops.features.length > 0) saved.current = []
      const at = place ? { journey: place.properties.journey!, id: place.properties.id } : resumeStop(story.stops.features, progress)
      const list = at ? journeyStops(story, at.journey) : []
      const index = list.findIndex((s) => s.properties.id === at?.id)
      if (at && index >= 0) {
        const fromLink = framed.current === 'from-link'
        const opening = framed.current === null
        framed.current = at.journey
        dispatch({ type: 'goto', journey: at.journey, index, stepping: true, opening })
        if (opening) frameOpening(mapRef.current)
        else if (!fromLink) flyToFeature(mapRef.current, list[index])
        return
      }
    }
    if (stops.length === 0) return
    if (framed.current === 'from-link') {
      framed.current = journey
      return
    }
    if (framed.current === journey) return
    const opening = framed.current === null
    framed.current = journey
    if (opening) frameOpening(mapRef.current)
    else frameStops(mapRef.current, stops)
  }, [stops, journey, mapRef, story, progress])

  const flyTo = (f: StoryFeature) => flyToFeature(mapRef.current, f)

  // Stepping through the stops of the journey in focus. Past its last stop, Next goes on to the first stop of the
  // next journey, and before its first stop, Back goes to the last stop of the journey before. The map flies to that
  // stop, as for any step, rather than framing the whole new journey (decision 0074).
  const goToStop = (index: number) => {
    const to = index >= stops.length ? nextJourney : index < 0 ? previousJourney : null
    if (to) {
      const list = stopsOf(to)
      const at = index < 0 ? list.length - 1 : 0
      framed.current = to
      dispatch({ type: 'cross', journey: to, index: at })
      setSelection(null)
      setTranslationId(null)
      if (list[at]) flyTo(list[at])
      return
    }
    const stop = stops[index]
    if (!stop) return
    dispatch({ type: 'stop', index })
    setSelection(null)
    setTranslationId(null)
    flyTo(stop)
  }

  // From the opening view to the stop in focus: the start of the book, or the stop the reader reached most recently.
  const begin = () => {
    const stop = stops[stopIndex]
    if (!stop) return
    dispatch({ type: 'stop', index: stopIndex })
    flyToFeature(mapRef.current, stop, BEGIN_ZOOM)
  }

  // A stop of any journey, from search or a translation: that journey comes into focus at that stop.
  const showStop = (id: string) => {
    const f = byId(flat, 'stops', id)
    const j = f?.properties.journey
    if (!f || !j) return
    const list = stopsOf(j)
    const index = Math.max(0, list.findIndex((s) => s.properties.id === id))
    framed.current = j
    dispatch({ type: 'goto', journey: j, index, stepping: true })
    setSelection(null)
    flyTo(list[index] ?? f)
  }

  // A click on the map (story/select.ts, clickResult). Only journeys and stops the reader has reached are drawn
  // or listed (spoiler/filter.ts), so a click never jumps ahead in the book.
  const onMapClick = (picks: MapPick[], at: [number, number]) => {
    setTranslationId(null)
    const result = clickResult(picks, at, story, journey, stops, stopIndex)
    if (result.kind === 'step') return goToStop(result.index)
    if (result.kind === 'stop') return showStop(result.id)
    setSelection(result.kind === 'select' ? { layer: result.layer, id: result.id } : null)
    if (picks.length > 0) showCard('map')
  }

  const showFeature = (layer: 'places' | 'areas', id: string) => {
    const f = byId(story, layer, id) ?? byId(flat, layer, id)
    if (!f) return
    setSelection({ layer, id })
    flyTo(f)
  }

  // A stop's area, framed on the map, while the stop stays current and its section stays open.
  const showArea = (id: string) => {
    const f = byId(story, 'areas', id) ?? byId(flat, 'areas', id)
    if (f) flyTo(f)
  }

  // Talk on the road: the segment's journey comes into focus at the stop the segment leaves from, its card
  // opens, and the map frames the corridor.
  const showRoad = (id: string) => {
    const f = byId(flat, 'journeys', id)
    const j = f?.properties.journey
    if (!f || !j) return
    const index = Math.max(0, stopsOf(j).findIndex((s) => s.properties.sequence === f.properties.sequence))
    framed.current = j
    dispatch({ type: 'goto', journey: j, index, stepping: false })
    setSelection({ layer: 'journeys', id })
    mapRef.current?.fitBounds(corridorBounds(byId(story, 'journeys', id) ?? f), { padding: 60, maxZoom: 11, duration: motion(1600) })
  }

  // A translation goes to where it was said (a stop, place or area, or the road for talk on the road); when
  // the book does not say, to its episode on the journey then in progress (the one in focus if it has stops in
  // that episode).
  const showTranslation = (t: Translation) => {
    setTranslationId(t.id)
    const ref = t.location_ref
    if (ref && t.location_kind === 'road') return showRoad(ref)
    if (ref && byId(flat, 'stops', ref)) return showStop(ref)
    if (ref && byId(flat, 'places', ref)) return showFeature('places', ref)
    if (ref && byId(flat, 'areas', ref)) return showFeature('areas', ref)
    setSelection(null)
    const inEpisode = (story?.stops.features ?? []).filter((f) => f.properties.episode === t.episode)
    if (inEpisode.length === 0) return
    const count = new Map<string, number>()
    for (const f of inEpisode) count.set(f.properties.journey!, (count.get(f.properties.journey!) ?? 0) + 1)
    const j = count.has(journey) ? journey : [...count].sort((a, b) => b[1] - a[1])[0][0]
    const list = stopsOf(j)
    const own = inEpisode.filter((f) => f.properties.journey === j)
    framed.current = j
    dispatch({ type: 'goto', journey: j, index: Math.max(0, list.indexOf(own[0])), stepping: false })
    mapRef.current?.fitBounds(bounds(own), { padding: 60, maxZoom: 10, duration: motion(1600) })
  }

  const onPick = (hit: SearchHit) => {
    showCard('search')
    if (hit.kind === 'translation') {
      const t = translations.find((x) => x.id === hit.ref)
      if (t) showTranslation(t)
      return
    }
    setTranslationId(null)
    if (hit.kind === 'stop') showStop(hit.ref)
    else showFeature('places', hit.ref)
  }

  return {
    journey,
    journeys,
    stops,
    stopIndex,
    stepping: state.stepping,
    begun: state.begun,
    begin,
    crossedFrom: state.journey === journey ? state.crossedFrom : undefined,
    previousJourney,
    nextJourney,
    selection,
    translationId,
    setSelection,
    setTranslationId,
    goToStop,
    showStop,
    showArea,
    showRoad,
    onMapClick,
    onPick,
    onJourney: (j: string) => dispatch({ type: 'journey', journey: j }),
    onHome: () => {
      dispatch({ type: 'home' })
      frameStops(mapRef.current, stops)
    },
  }
}
