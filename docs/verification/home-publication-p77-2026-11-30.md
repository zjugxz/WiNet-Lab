# Home News and Advanced Materials publication (2026-11-30)

## Scope

The user requested four Home News records: three dated November 2026 for an intelligent-metasurface paper accepted by Advanced Materials, an ACM WWW 2027 Area Chair invitation, and ACM MobiSys 2027 TPC service; plus an October 2026 Long Tan award item. The user later supplied its full Chinese name, `中国科协青年科技人才培育工程博士生专项计划`, and requested a verified English replacement for the placeholder. The user also requested that DOI `10.1002/adma.75743` be added to Publications. This batch does not add a Research card or expose any PDF.

## Source and implementation

- User source: dates and News wording, including `IF=29.4`, followed by the full Chinese name of the Long Tan program.
- CAST management rules checked on 2026-11-30: `https://www.cast.org.cn/rc2/fwyfz/zgkxqnkjrcpygc/bsszxjh/xgtz/art/2026/art_552cec3bc26248d1a475b98727df804f.html`. This official source confirms `中国科协青年科技人才培育工程博士生专项计划` as the current program name and separately identifies the earlier `中国科协青年人才托举工程博士生专项计划`; the two names must not be conflated.
- CAST 2026 launch notice checked on 2026-11-30: `https://rczx.cast.org.cn/sy/tzgg/art/2026/art_3c9cc64b5a914fa2b0e43e113ce66c39.html`. It describes the initiative as a two-year development/capacity-building program for full-time doctoral students rather than an award.
- CAST's English website and the CAST Newsletter issues surrounding the 2025 launch were checked for an official English proper name; none was found. The site therefore uses the faithful, unambiguous rendering `CAST Young Sci-Tech Talent Cultivation Program for Doctoral Students`, and the News sentence says Long Tan `was selected for` the program. This is a documented English rendering, not a claim that CAST has published an official English title.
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

### Long Tan name replacement

- The placeholder was removed from `src/data/home.json` and the Home regression now asserts both the complete English rendering and the absence of `XXXXXX`.
- `home.json` parsed successfully. `astro check` again reported 59 files with zero errors, warnings or hints.
- Root and `/WiNet-Lab/` builds both completed successfully with 24 pages.
- The first focused Home Playwright attempt did not execute page assertions because the newly installed Playwright package required Chromium build 1243, which was not yet present in the user cache. After installing that matching browser dependency, all 9 Home tests passed, including 320, 390, 760, 768 and 1440px layout/accessibility coverage.
- The running `http://127.0.0.1:4321/` preview returned HTTP 200, contained the complete name and `PhD student Long Tan was selected for the`, and contained no `XXXXXX` placeholder.

This is local technical verification, not user acceptance or authorization to push GitHub. Existing unrelated changes to `docs/github-hosting.md`, `.zcodeignore`, and the personal-homepage audit remain outside this batch.

## Release update

Later on 2026-11-30, the user changed the p76 Home News venue label from the formal `IEEE Transactions on Mobile Computing` to the compact `IEEE TMC`; the Publications record still uses the formal journal name. The regression assertion and maintenance documentation were updated accordingly. The user then explicitly authorized publishing today's complete batch to GitHub. This authorization does not include the unrelated September files listed above; release status is tracked in [release-2026-11-30.md](release-2026-11-30.md).
