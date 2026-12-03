import { describe, expect, it, vi } from 'vitest'
import { reducer, type State } from './navigation'

// map/setup.ts builds the tile URLs from window.location when it loads, and the reducer needs none of it.
vi.mock('./map/setup', () => ({ isPhone: () => false, motion: (ms: number) => ms }))
vi.mock('./map/largeArt', () => ({ OPENING_BOUNDS: [0, 0, 1, 1] }))

const opening: State = { journey: 'J1', stopIndex: 0, stepping: false, begun: false }

describe('reducer: begun', () => {
  it('stays in the opening view when the opening goto puts a stop in focus', () => {
    const s = reducer(opening, { type: 'goto', journey: 'J2', index: 3, stepping: true, opening: true })
    expect(s).toMatchObject({ journey: 'J2', stopIndex: 3, begun: false })
  })

  it('begins on any move the reader makes', () => {
    expect(reducer(opening, { type: 'stop', index: 0 }).begun).toBe(true)
    expect(reducer(opening, { type: 'journey', journey: 'J2' }).begun).toBe(true)
    expect(reducer(opening, { type: 'cross', journey: 'J2', index: 0 }).begun).toBe(true)
    expect(reducer(opening, { type: 'goto', journey: 'J2', index: 0, stepping: true }).begun).toBe(true)
    expect(reducer(opening, { type: 'home' }).begun).toBe(true)
  })

  it('does not go back to the opening view once begun', () => {
    const begun = { ...opening, begun: true }
    expect(reducer(begun, { type: 'goto', journey: 'J1', index: 2, stepping: true, opening: true }).begun).toBe(true)
  })
})
