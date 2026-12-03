import facts from 'virtual:site-facts'
import { countEvent } from '../analytics'
import { bytes, DATA_URL, layerLabel, REPO_URL } from './format'

const downloaded = () => countEvent('data-download')

const LAYERS: Record<string, string> = {
  places: 'Named places with a known location: stops, places passed, places in tales, and context towns.',
  stops: 'Each stop of each journey, in order. A stop refers to the place or area it stands for.',
  areas: 'Inferred places drawn as areas, each with its reasoning and the rule that drew its outline.',
  journeys: 'Route segments between consecutive stops, for all seven journeys: narrated paths, modelled paths and schematic curves.',
  mountain_glyphs: 'Summits and passes found in the Copernicus elevation model, named from GNIS and GeoNames.',
  landforms: 'Lines along the long axis of ranges, valleys, plains and mesas, for lettering their names.',
  water_places: 'Springs, tanks, ranches and stations within 20 km of the journeys, from GNIS and GeoNames.',
  context_places: 'Forts, ghost towns, mines and other period places within 20 km of the journeys, from GNIS and GeoNames. None is dated.',
  vignettes: 'Where the map’s drawings are anchored, with each drawing’s label and credit.',
}

// The other published files, by name.
const FILES: Record<string, string> = {
  'episodes.json': 'the novel’s episodes, with their opening words and length.',
  'translations.json': 'the Spanish lines, by their opening words, with this site’s English and where each was said.',
  'open-questions.json': 'the judgement calls about where something is, each with the other reading.',
  'elsewhere.json': 'places the book names that lie beyond the map.',
  'photos.json': 'the photos on the cards, by place, each with its credit and licence. The photos keep their own licences.',
}

export function Data() {
  return (
    <>
      <p className="lede">
        Everything on the map is open data. The story layers are free to reuse under{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>; each feature’s{' '}
        <code>source_licence</code> gives the terms of the source it came from.
      </p>

      <h2>Downloads</h2>
      <p>
        Each layer comes in two formats made from one source. GeoJSON (WGS 84, RFC 7946) opens anywhere. GeoParquet
        is the same data, one row per feature, for DuckDB, GeoPandas and QGIS.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Layer</th>
              <th scope="col" className="num">Features</th>
              <th scope="col">Geometry</th>
              <th scope="col">GeoJSON</th>
              <th scope="col">GeoParquet</th>
            </tr>
          </thead>
          <tbody>
            {facts.layers.map((l) => (
              <tr key={l.name}>
                <th scope="row">
                  {layerLabel(l.name)}
                  <div className="meta">{LAYERS[l.name]}</div>
                </th>
                <td className="num">{l.features.toLocaleString('en')}</td>
                <td>{l.geometry.join(', ')}</td>
                <td>
                  <a href={`${DATA_URL}${l.name}.geojson`} download onClick={downloaded}>
                    {l.name}.geojson
                  </a>{' '}
                  <span className="meta">{bytes(l.geojsonBytes)}</span>
                </td>
                <td>
                  <a href={`${DATA_URL}parquet/${l.name}.parquet`} download onClick={downloaded}>
                    {l.name}.parquet
                  </a>{' '}
                  <span className="meta">{bytes(l.parquetBytes)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Also published:</p>
      <ul>
        {facts.files.map((f) => (
          <li key={f.file}>
            <a href={`${DATA_URL}${f.file}`} download onClick={downloaded}>
              {f.file}
            </a>{' '}
            <span className="meta">{bytes(f.bytes)}</span>: {FILES[f.file]}
          </li>
        ))}
        <li>
          <a href={`${DATA_URL}README.md`}>README.md</a>: each layer’s sources and licence.{' '}
          <a href={`${DATA_URL}LICENSE`}>LICENSE</a>: CC BY 4.0, except the novel’s Spanish and the English translations of it.
        </li>
        <li>
          The JSON Schemas the files are checked against, which say what each property means:{' '}
          {facts.schemas.map((file, i) => (
            <span key={file}>
              {i > 0 && ', '}
              <a href={`${DATA_URL}schema/${file}`}>{file}</a>
            </span>
          ))}
          .
        </li>
        <li>
          <code>oblique/</code> <span className="meta">{bytes(facts.obliqueBytes)}</span>: the story layers as drawn in
          the Oblique view, shifted north with the height of the ground. Use the layers above for analysis.
        </li>
      </ul>

      <h2>Reading the GeoParquet files</h2>
      <p>
        Each file holds one layer. The geometry is a WKB column called <code>geometry</code>, in WGS 84, with
        GeoParquet 1.1 metadata, so tools read it as a spatial layer:
      </p>
      <pre>
        <code>
          {`# DuckDB
INSTALL spatial; LOAD spatial;
SELECT name, certainty, ST_AsText(geometry) FROM 'places.parquet';

# GeoPandas
import geopandas
places = geopandas.read_parquet("places.parquet")`}
        </code>
      </pre>
      <p>QGIS opens the files directly, as it does any vector layer, when its GDAL has the Parquet driver.</p>

      <p>
        The pipeline that builds these files is in the <a href={REPO_URL}>repository</a>.
      </p>
    </>
  )
}
