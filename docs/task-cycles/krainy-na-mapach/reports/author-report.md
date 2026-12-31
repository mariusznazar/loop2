# Report of the author: krainy-na-mapach

**Status:** done

## The human's choice of the drawing

The day adviser relayed, and the orchestrator passed on, that Mariusz chose version 1, „z niebem" (2026-12-31, "a"). The choice is made, not pending.

- "Version 1, z niebem" is the name I gave in my message to the adviser: a violet sky, a burnt forest on the horizon, cracked ash earth below, charred trunks. It is my working file `.runs/author/b.png`, now `assets\sprites\region-martwa-strefa.png`, 14412 bytes, sha256 `7b6ee5eaedce…`, compared equal. The previews of it are the four files `z-niebem-*.png`. The running game served the same bytes (sha256 of the fetched picture).
- The version without the sky was never committed: the choice came before the first commit, and the orchestrator dropped step 4 of the handoff. So one sentence of my message, that the other version stays in git's history, does not hold. The version can still be drawn: `draw-region-martwa-strefa.mjs` beside this report, argument `a` (it imports the skill's `image.mjs` by a relative path, so run a copy from a directory two levels under the root, such as `.runs/author/`).

Message sent with SendMessage to `Pętla /doradca-dnia`, word for word:

> loop2, zadanie krainy-na-mapach: dwie wersje obrazu nowego pasa „Martwa strefa” są gotowe do wyboru przez Mariusza.
>
> To tło, na którym stoją mapy „Martwa strefa”, II i III na ekranie Mapy, i obraz u góry strony każdej z tych map. Zrzuty są z działającej gry, konto testowe. Na pasie jest jedna mapa rozwiązana, jedna otwarta i jedna pod kłódką.
>
> Wersja 1, „z niebem” (tę polecam): fioletowe niebo, na horyzoncie wypalony las, niżej spękana popielata ziemia i zwęglone pnie. Polecam ją, bo wygląda jak miejsce, które gracz widzi po wejściu na tę mapę, a nazwy map czyta się na niej tak samo dobrze jak na drugiej.
> - ekran Mapy, komputer: .runs\previews-krainy\z-niebem-mapy-komputer.png
> - strona mapy, komputer: .runs\previews-krainy\z-niebem-strona-mapy-komputer.png
> - ekran Mapy, telefon: .runs\previews-krainy\z-niebem-mapy-telefon.png
> - strona mapy, telefon: .runs\previews-krainy\z-niebem-strona-mapy-telefon.png
>
> Wersja 2, „bez nieba”: sama spękana ziemia widziana z góry, z pniami. Jest bliższa pasom Lasu, Zbocza i Pustkowia, które też nie mają nieba, ale płyty ziemi wyglądają trochę jak bruk.
> - ekran Mapy, komputer: .runs\previews-krainy\bez-nieba-mapy-komputer.png
> - strona mapy, komputer: .runs\previews-krainy\bez-nieba-strona-mapy-komputer.png
> - ekran Mapy, telefon: .runs\previews-krainy\bez-nieba-mapy-telefon.png
> - strona mapy, telefon: .runs\previews-krainy\bez-nieba-strona-mapy-telefon.png
>
> Pytanie do Mariusza: która wersja ma być w grze, „z niebem” czy „bez nieba”?
>
> Nie czekam na odpowiedź i pracuję dalej na wersji „z niebem”. Wybór, który przyjdzie przed scaleniem, wejdzie do gry od razu; późniejszy będzie osobną drobną poprawką, bo druga wersja zostaje w historii gita.

## Commit and files

`7a0ef11cc` feat: :sparkles: Martwa strefa is a region of the maps with a picture of its own (not pushed).

| File | + | - |
|---|---|---|
| README.md | 1 | 1 |
| assets/sprites/region-martwa-strefa.png | new, 672 × 100 | |
| foundations/decisions.md | 29 | 13 |
| src/browser/sim/data/map-defs.ts | 2 | 1 |
| src/browser/sim/data/maps.ts | 1 | 1 |
| tests/sim/data.test.mjs | 3 | 3 |
| tests/sim/land-bounds.test.mjs | 39 | 0 |
| tests/view/camp-picture.test.mjs | 1 | 1 |
| tests/view/catalog-lines.test.mjs | 34 | 14 |
| tests/view/icons.test.mjs | 19 | 5 |
| tests/view/map-catalog.test.mjs | 22 | 11 |
| tests/view/map-page-setup.mjs | 9 | 0 |
| tests/view/map-page.test.mjs | 7 | 0 |
| tests/view/maps-screen.test.mjs | 2 | 1 |
| tests/view/maps-scroll.test.mjs | 2 | 2 |
| tests/view/region-strip-layer.test.mjs | 1 | 1 |
| tests/view/region-strips.test.mjs | 14 | 8 |
| tests/view/strip-lines.test.mjs | 23 | 19 |

No module of the view changed: the strips, „Postęp" and the page of a map read regions and pictures from the data.

## Checks

| Command | Exit | Result |
|---|---|---|
| `heavy.py -- npm ci` | 0 | |
| `git -C .the-way rev-parse HEAD` against the gitlink | 0 | equal, `05c7b2724` |
| `node --test --test-name-pattern="names that land\|misnamed" tests/sim/land-bounds.test.mjs`, with `deadZone` put back in the region Pustkowie and the game built | 1 | the new test red: actual `[deadZone, deadZone2, deadZone3]`, expected `[]`; its control green |
| 17 test files (sim: data, land-bounds, map-landscapes; view: icons, region-strips, strip-lines, catalog-lines, map-catalog, maps-screen, map-page, region-strip-layer, camp-picture, maps-scroll, maps-who, tutorial-maps-catalogue, map-lines; png-check), `node --test --test-concurrency=2`, first run | 1 | 313 pass, 9 fail: old expectations of three regions and of nine maps of Pustkowie, and one missing row of `map-page-setup.mjs`; no fault of the product |
| the same command after I corrected those expectations | 0 | 322 pass |
| `node --test --test-concurrency=2 tests/view/entry-warnings.test.mjs tests/view/function-save-lines.test.mjs tests/view/order-maker-warning.test.mjs tests/view/order-page.test.mjs tests/view/send-card-loop-waiting.test.mjs tests/view/send-card-waiting.test.mjs tests/view/unusable-rules-card.test.mjs` (the other users of `map-page-setup.mjs`; run again on the commit) | 0 | 54 pass, 0 fail |
| `python the shared queue script of this computer -- npm test -- tests/invariants/test_sprite_file_content.py` (run again on the commit) | 0 | 6 tests, OK: the new PNG holds pixels alone |
| `npm run build` | 0 | |
| `npx eslint` on the changed `.ts` and `.mjs` files | 0 | |
| `npx prettier --write` on the changed `.mjs`, `--check` on `map-defs.ts` | 0 | |
| `npx prettier --check src/browser/sim/data/maps.ts` (on the commit) | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` (run again on the commit) | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` (run again on the commit) | 0 | 0 error, 0 warn |

Free memory before the test runs and builds I measured: 11.1 to 11.8 GB.

Not run: the full gate (`npm test` with no file) and `tests/quality`, by the handoff's rule; CI on the request is the full run. The balance's short check of a map was not made: no map was added and no number of one changed, only the region word in the row of `deadZone`. I judged that this word is outside what the rule means by a change of a map; the orchestrator can decide otherwise.

## Own-work check

| Requirement | Check | Shown |
|---|---|---|
| 1 fourth region, own strip, own group and counter, pages say „Martwa strefa" | tests and the walk | yes; order of maps, opening conditions, numbers and `lands.ts` untouched (diff of `src`: two files) |
| 2 own picture, seamless, labels readable, two versions sent | the picture cut in the middle and looked at round its seam; both layouts by eye | no seam seen; labels readable |
| 3 land name agrees with the land, for later maps too | new test over all of `MAPS`, seen red; its control has a map in a wrong region and a map of no land with a land's word | yes |
| 4 Zbocze says „Zbocze", no note | page of `slope` | „Zbocze", no note about journeys |
| 5 screenshots | below | pushed |

## Walk

Windows, Chromium headless through playwright-cli, the game built from the commit's tree, `https://127.0.0.1:54078`, made-up accounts; computer 1280 × 720 and phone 360 × 740 with touch. No picture was swapped in the browser.

| Case | Computer | Phone |
|---|---|---|
| New account: strip of three padlocks, dimmed, „0 z 3" | right | right |
| Strip with one solved, one open, one locked map, under Pustkowie, „1 z 3" | right | right |
| Regions' counters 24 z 24, 17 z 17, 6 z 6, 1 z 3 | right | right |
| Page of „Martwa strefa" and of II: region name and picture | right | right |
| Page of III, not yet open | no page, as before for a map not open; its region word is held by `map-page.test.mjs` | the same |
| Pages of Las, Zbocze, Pustkowie III | their own names | the same |
| „Postęp": own group, two rows and one empty place | right | right |
| Window 1920 wide | right | - |
| `phone-measure.js` on Mapy and on the page | - | no scroll to the side of the page, no text over its frame, no small touch area; only the strips of Las, Zbocze and Pustkowie scroll, as they are to |
| Console | 0 errors | 0 errors |

Corrected in the walk: nothing. Not checked: another browser than Chromium; a real phone; readability by a measured contrast (judged by eye, as D-42 leaves it).

## Screenshots for the request

Commit `385de7b192cdfdcefbdb2fb9b2585cd397d5a717` of `mariusznazar/screenshots`, branch `loop2/krainy-na-mapach`. They show the final picture and only the made-up character „Agent". One link was opened and gave a PNG.

![Pas „Martwa strefa” na ekranie Mapy, komputer](https://github.com/mariusznazar/screenshots/blob/385de7b192cdfdcefbdb2fb9b2585cd397d5a717/loop2/krainy-na-mapach/pas-martwa-strefa-komputer.png?raw=true)

![Pas „Martwa strefa” na ekranie Mapy, telefon](https://github.com/mariusznazar/screenshots/blob/385de7b192cdfdcefbdb2fb9b2585cd397d5a717/loop2/krainy-na-mapach/pas-martwa-strefa-telefon.png?raw=true)

![Góra strony mapy „Martwa strefa”, komputer](https://github.com/mariusznazar/screenshots/blob/385de7b192cdfdcefbdb2fb9b2585cd397d5a717/loop2/krainy-na-mapach/strona-mapy-komputer.png?raw=true)

![Góra strony mapy „Martwa strefa”, telefon](https://github.com/mariusznazar/screenshots/blob/385de7b192cdfdcefbdb2fb9b2585cd397d5a717/loop2/krainy-na-mapach/strona-mapy-telefon.png?raw=true)

## Foundation entries

**D-271, changed: rows 2 and 3; `the cycle's` for the added examples.** Row 1 is data and has no entry.

- Meaning: the picture of the region Martwa strefa is the game's own drawing after its landscape, the one the human chose; a merge does not wait for the human's choice of a drawing of this region, and a later choice takes its place.
- Znaczenie: obraz regionu Martwa strefa jest własnym rysunkiem gry na wzór jej krajobrazu, tym, który wybrał Mariusz; scalenie nie czeka na wybór rysunku tego regionu, a późniejszy wybór go zastępuje.

Added complies example, word for word: "the picture of the region Martwa strefa drawn for the game, with trunks, cracks, a sky and a far burnt forest like those of its landscape; a new drawing of it merged before the human looked at it, and changed later because the human chose another".

Added violates example, word for word: "the picture of the region Martwa strefa made of that of Pustkowie recoloured, composed of the pack's sprites or laid on snow".

The binding text also names the sky with the burnt forest on the horizon and says the human chose the drawing; both come from the choice, not from a row. In *Rejected* I dropped the half-sentence that called Martwa strefa a map of Pustkowie standing on snow, which no longer holds, and added the ways not taken. The binding text has 452 words.

Not written, for plan task 7: "Every game map of a land of the journeys names that land to the player by the word this condition uses." The code makes it true, and the new test holds it with no `decision:` line until the sentence stands.

## Choices

- „Z niebem" recommended over „bez nieba" (now settled by the human).
- The picture is drawn by a script of its own rather than laid from the scene's sprites: the strip is 100 px high and has to repeat, which those sprites are not drawn for. Cost if wrong: a redraw of one file.
- The land test stands in `land-bounds.test.mjs`, beside the test of `landOfMap`, and its table of words is written by hand, so that a new land without a word turns it red. Rejected: one more test in the view, which only shows the region the data gives.
- `landOfMap` unchanged: it finds Martwa strefa by the kind of place. Rejected: finding it by region, which would change code that journeys use for no gain.

Reaches beyond the dispatch: none.

## Other places that state what changed

Searched all tracked files but `.the-way`, across lines: three regions (English and Polish), "two/both/last two regions", nine maps of Pustkowie, "Las, Zbocze and Pustkowie", the names of the region files; and `0 z 9`, `z 9` in `tests/view`.

- Changed: README.md:32, D-271, the tests listed above.
- Named only: `src/browser/tokens.css:377-378`, the source comments of values chosen for the three regions of that time, still true as history; `foundations/decisions.md:14857`, a rejected way that speaks of three regions of its time.
- Repeats of code taken over: none.

## Unread material

- `guidelines/styleguide-browser-view.md`: read in parts (its headings, "Every value with its source", "The screen Mapy", part of the section on headings, "A screen is entered…"), not whole.
- `guidelines/testing.md`: lines 158 to 399 read after the commit, the long rows of its tables cut at 420 characters; nothing there asks more of this change (its section on mutation testing excuses a change of data alone).
- `guidelines/coding-browser-module.md`: not read, since no module of the view changed.
- Part map and invariants: only the entries on sprites.
- `.the-way` decisions template: its end and its examples not read.

**Searches not found or unclear:**

- The handoff names a glossary term `region`; `foundations/glossary.md` has no such entry, only the word in the *Not* line of `land` (line 471).

## Working copies

- `.runs\author\` (drawings, scripts, logs, screenshots): removed; the drawing script is kept as `draw-region-martwa-strefa.mjs` beside this report.
- `.runs\screenshots\` (clone): removed after the push.
- `.playwright-cli\` (scripts, state, logs of the walk): removed.
- `.runs\previews-krainy\` stays, as the handoff says.
- The local game I started is stopped and the browser closed.
