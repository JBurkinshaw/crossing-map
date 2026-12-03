// Written at build time by scripts/site-facts.ts.
declare module 'virtual:site-facts' {
  type Counts = Record<string, number>
  const facts: {
    layers: {
      name: string
      features: number
      geometry: string[]
      geojsonBytes: number | null
      parquetBytes: number | null
      certainty: Counts
      source: Counts
      method: Counts
    }[]
    files: { file: string; bytes: number | null }[]
    schemas: string[]
    commit: string
    dataBytes: number
    obliqueBytes: number
    tileRelease: string
    tiles: { file: string; bytes: number | null }[]
  }
  export default facts
}
