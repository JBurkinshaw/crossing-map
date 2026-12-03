# Licence and attribution checklist (2026-11-16)

One row per source: what its terms ask, where the site and the data meet them, and what is left. [`docs/licensing.md`](../../docs/licensing.md) explains the reasoning. Tick a row when you've checked it. All rows were checked against each source's own terms online and signed off by the owner on 2026-12-02.

"Credits" is the Credits page. "Map" is the map's credits list. "Data" is `data/README.md` and each feature's `source_licence`.

## Sources in the data and tiles

| ✓ | Source | Licence | It asks for | Met by | Left to do |
| --- | --- | --- | --- | --- | --- |
| [x] | Copernicus DEM GLO-30 | Copernicus DEM licence | The "produced using…" notice, the disclaimer, and the same terms downstream | Credits (full notice and disclaimer), Data (notice), each archive's credit on the map (short form) | None (`data/LICENSE` names it) |
| [x] | GeoNames | CC BY 4.0 | Credit, licence link, changes noted | Credits, Data, `water_places` credit on the map | None found |
| [x] | GMBA Mountain Inventory v2 | CC BY 4.0 | The same | Credits, Data | None. Re-read 2026-12-02: CC BY 4.0, holder GMBA. Its README asks for the paper and the dataset DOI, and both credits now give the DOI |
| [x] | CEC Land Cover 2020 | CC BY 4.0 | The same | Credits (now says "transformed"), Data, `landcover.pmtiles` credit | None. Re-read 2026-11-18: CC BY 4.0 for data the CEC authored, in the terms of use shipped with the download. The credit is the CEC's own citation |
| [x] | Global Dam Watch and GRanD | CC BY 4.0 | The same | Credits ("transformed") | None. Re-read 2026-11-18: CC BY 4.0 (technical documentation, section 4.1, and the figshare record). It asks for a citation of Lehner et al. (2024) and a link to globaldamwatch.org, both now in the credit, and asks users not to republish the whole database in its original format, which the site doesn't do |
| [x] | INEGI Red Hidrográfica 1:50k | INEGI free-use terms | "Fuente: INEGI", product name and date, changes noted, no implied endorsement | Credits (now says "transformed"), Data, `base.pmtiles` credit | Re-read 2026-12-02: the date is asked for "en su caso". Credits and Data give it. The builders' credit now has it too (2026-12-02), so `base.pmtiles` and the Oblique archives carry it from their next build |
| [x] | INEGI Red Nacional de Caminos 2024 | INEGI free-use terms | The same | Credits ("transformed"), 13 features' `source_licence` | None found |
| [x] | USGS GNIS and NHD, Census TIGER | Public domain | Nothing, credit is a courtesy | Credits, Data | None |
| [x] | Natural Earth | Public domain | Nothing | Credits | None |
| [x] | Wikidata | CC0 | Nothing | Credits, 5 features | None |
| [x] | Wikimedia Commons photos (75 picks, decision 0067) | Each photo's own: public domain, CC0, CC BY 2.0 to 4.0, CC BY-SA 2.0 to 4.0 | Title, author, source and licence (TASL) with links, near the photo. BY-SA photos stay BY-SA. Peter Potrowl asks for "© Peter Potrowl" | The TASL line under each photo, Credits (by place, with the date taken), `data/photos.json`, `data/LICENSE` and Data (not part of the CC BY grant) | None. All 75 authors and licences checked against Commons on 2026-12-02 (Samat Jain's name is upside down on Commons). Public domain files show no licence link, since Commons gives none |
| [x] | AWS Terrain Tiles (USGS, INEGI in this region) | Public domain, and INEGI's terms | INEGI credit | Credits, `terrain.pmtiles` credit | None found |

## Sources used, not republished

| ✓ | Source | Terms | Met by | Left to do |
| --- | --- | --- | --- | --- |
| [x] | Joe Hazelton's Gaia GPS map | Permission with basic credit (given 2026-11-16) | Credits ("with the author's permission"), About, Open questions | Ask him before copying any of his pins into the data. Only comparisons are published now |
| [x] | James Luther Bell, dissertation | In copyright | Facts cited by page, no text copied | Keep the stage 7 item 16 paraphrases short and cited |
| [x] | Campbell's guide to the Spanish | In copyright | Linked, not copied | None |
| [x] | Cormac McCarthy, *The Crossing* | In copyright | No passage reproduced (`crossing.echo_check`), and incipits are a few words | None (`data/LICENSE` excludes the quotations) |
| [x] | Brown, Biotic Communities, and Jenny and Patterson | Cited methods and facts | Credits | None |
| [x] | Rumsey, Cartographers' Guild, Reddit references | Links only | Credits | None |

## Shown at runtime

| ✓ | Source | Terms | Met by | Left to do |
| --- | --- | --- | --- | --- |
| [x] | MapTiler (Satellite, Topo) | Free plan: logo and credit visible, non-commercial | Logo and credits in the map's own controls (decision 0043), Credits | Checked on the preview 2026-12-02. MapTiler's terms do not define commercial use, so a portfolio link stays an open question for MapTiler (roadmap, Licences) |
| [x] | OpenStreetMap, in MapTiler's maps | ODbL: "© OpenStreetMap contributors" | MapTiler's credit on the map, Credits | Not in the downloads. Keep it that way |
| [x] | IM Fell types | SIL Open Font License 1.1 | Credits | None |

## This project's own licences

| ✓ | Item | Now | Left to do |
| --- | --- | --- | --- |
| [x] | Code | MIT (`LICENSE`) | None. Confirmed by the owner on 2026-11-18 |
| [x] | Hachure generator | GPL-3.0, with Huffman's credit and the change list (`pipeline/relief/hachures/`) | None |
| [x] | Data and notes | CC BY 4.0 (`data/LICENSE`, decision 0045) | None |
