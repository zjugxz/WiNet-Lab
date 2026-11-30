# Home News and Advanced Materials publication (2026-11-30)

## Scope

The user requested four Home News records: three dated November 2026 for an intelligent-metasurface paper accepted by Advanced Materials, an ACM WWW 2027 Area Chair invitation, and ACM MobiSys 2027 TPC service; plus an October 2026 Long Tan award item. The supplied `XXXXXX (中国科协博士生青托XX)` remains an explicit placeholder. The user also requested that DOI `10.1002/adma.75743` be added to Publications. This batch does not add a Research card or expose any PDF.

## Source and implementation

- User source: dates and News wording, including `IF=29.4` and the unresolved Long Tan award placeholder.
- Crossref query on 2026-11-30: `https://api.crossref.org/works/10.1002/adma.75743`, HTTP success. It reports the formal title, 14 authors, Wiley/Advanced Materials, online publication on 2026-11-18, article number `e75743`, and DOI.
- DOI content negotiation on 2026-11-30 returned the Advanced Materials Text style, BibTeX and RIS metadata. The publisher Text style intentionally omits the article title; BibTeX and RIS contain the complete title and ordered authors.
- Website data: `p77`, `sourceNumber: 77`, `displayPriority: 2`, HTTPS DOI link and verified status. The site now has 76 publications, 75 Paper/Book links, and 75 Cite entries; p03 remains the sole publication without a link or Cite source.

## Verification

- JSON data parsed successfully. `astro check`: 59 files, zero errors, warnings or hints.
- Root and `/WiNet-Lab/` static builds: 24 pages each, including all three p77 citation routes.
- Home/Publications Playwright regression: 17 tests passed after rebuilding the production output. The initial run correctly failed against stale pre-change `dist`; it was not counted as a pass.
- `scripts/check-publication-citations.mjs`: passed for both bases, covering 75 publications x 3 formats, static/HTTP identity, dialogs, downloads, no-JavaScript access, responsive bounds and axe checks. The validator now recognizes Wiley style and its intentional title omission in Text output.
- `scripts/check-base.mjs`: passed for `/WiNet-Lab/`, confirming 76 records and no failed requests.
- Local development preview `http://127.0.0.1:4321/`: four new News items visible in the requested month/order. `/publications/`: p77 is first in 2026, followed by p76, with Paper and Cite controls visible.
- Desktop 1440px and mobile 390px screenshots were generated under `.tools/` and visually inspected; no overlap or clipping was observed.

This is local technical verification, not user acceptance or authorization to push GitHub. Existing unrelated changes to `docs/github-hosting.md`, `.zcodeignore`, and the personal-homepage audit remain outside this batch.
