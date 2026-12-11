# Report — executor of slice 9 (the screen Mapy)

**Status:** done with concerns. The concerns lie outside this slice's change (see *Problems observed*).

## Commits

`73ecd2c2` — feat: :art: draw the headings of Mapy as section headings in its two cards, fold the solved maps by the collapser, and draw the judging and loop buttons as actions of a section

| File | Added | Removed |
|---|---|---|
| `src/browser/maps-screen.css` | 21 | 28 |
| `src/browser/view/map-card.tsx` | 2 | 2 |
| `src/browser/view/map-catalog.tsx` | 22 | 9 |
| `src/browser/view/maps-screen.tsx` | 12 | 6 |
| `tests/view/map-catalog.test.mjs` | 93 | 5 |
| `tests/view/maps-screen.test.mjs` | 103 | 21 |

No file of a trust boundary was changed.

## What changed

- Region headers (all three views), the part names of the map card and „Kto idzie” carry the shared class `section-heading`; the heading rules of `maps-screen.css` for them are gone. The count of a group in „Co daje” stands in `text-secondary`, 13 px.
- The two areas of the screen are `screen-area card`, the screen `card-stack` (20 / 16 px, on the phone 14 / 12 px). No card inside a card.
- „{n} rozwiązane” is a `li.maps-catalog-fold.collapser-row` with the collapser at its start and its words beside it; the row holds the one `onClick`.
- „Oceń na 12 ziarnach” and „Puść w pętlę” / „Puść mimo to” are `kind="action"`.
- Unchanged, as they already met the goal: the map name (24 px token), „Wejdź” (`main`), „Wejdź — wybierz postać” (plain), search field and list „Program:” (40 px, 48 px on the phone), side padding 16 px.
- The three broken quotations of D-274 and D-44 in `maps-screen.test.mjs` now follow the entries.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/view/map-catalog.test.mjs` | 1 | first run, before the product change: the 2 new or rewritten cases fail on their assertions |
| `npm test -- tests/view/maps-screen.test.mjs` | 1 | first run, before the product change: 6 fail on their assertions |
| the same two after the product change | 1, 1 | three older assertions read class strings the change moves (below) |
| `npm test -- tests/view/map-catalog.test.mjs` | 0 | 16 pass |
| `npm test -- tests/view/maps-screen.test.mjs` | 0 | 58 pass |
| `npm test -- tests/view/hints-maps-screen.test.mjs` | 0 | 8 pass |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `node --test --test-concurrency=2` on the other view files that draw Mapy: maps-record, judging-cache-page, judging-cache-gear, previous-save, uncaught-failure, end-question, end-window-game, login-card-focus, owner-panel, chronicle-game, descriptions-game, account-screen | 0 | 288 pass, on the build of the change |
| `node node_modules/prettier/bin/prettier.cjs --check` on the 6 files | 1, then 0 | first run: the two test files; fixed by `--write`, line breaks only |
| `node node_modules/eslint/bin/eslint.js` on the changed TS and test files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 9 errors (12 before; the 3 of `maps-screen.test.mjs` are gone), all quotations of D-44 in files of other slices: `tests/view/account-screen.test.mjs:2885`, `end-question.test.mjs:259`, `end-window.test.mjs:554`, `program-list.test.mjs:109` and `:467`, `program-panel.test.mjs:1408`, `rule-editor.test.mjs:467`, `run-header.test.mjs:205`, `trip-plan.test.mjs:406` |

Not run: full `npm test` (handoff limit; CI on the request). `npm ci` not needed, `node_modules` present.

Older assertions changed, each for a class string the change moves, none weakened: the `className` of the heading „Kto idzie” recorded at `scrollIntoView` now includes `section-heading`; the class list of the fold row in `map-catalog.test.mjs` includes `collapser-row`; the case „the bar … comes and goes” reads `getAttribute("class")` in place of `className`, which an SVG (the chevron) gives as an object.

## Own-work check

Requirement most likely unmet: „the whole row on `highlight` and folding on a click”, which jsdom shows only in part. In Chromium at 1280 × 720: pointer over the words gives the row `highlight` (`rgb(41, 34, 28)`); a click on the words opens it (5 rows in Las), a click on the collapser folds it once, Enter opens and Space folds on the focused collapser. Holds.

## Walk

The change alters what the player sees. Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:56901`; computer 1280 × 720 without touch, phone 360 × 740 with touch. State composed with `compose-state.mjs` plus three solved and completed maps (`forestEdge`, `forest`, `forestDeep`), account `agent@example.test`.

| Case | By what | Verdict |
|---|---|---|
| Region headers, part names (Żąda, Teren, Czyha, Leży tu, Odbiera on Pustkowie) and „Kto idzie”: 18 px, `text-strong`, belt 4 px `accent` | computed styles, both layouts | pass |
| Two cards, 20 px (phone 14 px), radius 4 px, no card in a card | computed styles | pass |
| Map name 24 px, no belt | computed styles | pass |
| „3 rozwiązane”: collapser at the start (32 px, phone 40 px in a 48 px row), aligned with the state circles, no belt, chevron turns, row folds by click or tap | computed styles, click, tap, keys | pass; on the phone the row keeps no `highlight` after a tap (`hover: none`) |
| „Co daje” and „Postęp” headers; group count 13 px `text-secondary` | phone, tap | pass |
| „Wejdź” filled; „Oceń”, „Puść w pętlę”, „Puść mimo to” text and frame `accent`; disabled while a manual map run goes on, as every disabled button | computed styles | pass; the „Oceniam…” state was not caught in the browser (jsdom case holds it) |
| „Wejdź — wybierz postać” plain; search and list 40 px (phone 48 px); button side padding 16 px | computed styles | pass |
| Phone: nothing scrolls to the side, nothing outside the window | the measurement of loop2-play, three views | pass; see the circle and the collapser below |
| Side observation | screenshots, console | the hint frame over the heading (below); console held only the expected 401 |

The phone measurement lists two signs, neither judged a fault: the state circle „○ / ●” is 13 px wide in its 12 px column (no frame is crossed; the column rule is unchanged by this slice), and the collapser is 40 × 40 while its row holds 48 px (D-500).

Not checked: the focus ring on the new headings by eye; Firefox and Edge; a solved map on „Postęp” beyond what the views showed. No requirement is left to a later slice.

Console saved to `.runs/checks/wyglad-wspolny-slice9-console.txt` in the worktree. No chronicle was read: the check concerns Mapy.

Screenshots, pushed to the settled place:

- ![Mapy on the computer, Las — głębiej picked, the solved maps unfolded](https://github.com/mariusznazar/screenshots/blob/0f054db55f92e86eda110b6e1ec935f30387ddca/loop2/wyglad-wspolny/slice9-mapy-desktop.png?raw=true)
- ![Mapy on the phone, the solved maps unfolded](https://github.com/mariusznazar/screenshots/blob/0f054db55f92e86eda110b6e1ec935f30387ddca/loop2/wyglad-wspolny/slice9-mapy-phone.png?raw=true)

## Problems observed (outside this slice's change, not corrected)

- **Hint 1 lies over the heading „Kto idzie”.** With one character and no loop, the frame of hint 1 reaches 21 px up into the heading on the phone 360 px wide (the frame is 114 px, the room under the heading 93 px) and 4 px on the computer. Measured again on the same page with the old heading size and area padding injected: the same 21 px, so the headings and cards of this slice do not cause it (measured by that injection, not on a build of the base). The comment at `.maps-who-heading` in `src/browser/maps-screen.css` says the frame stays off the heading and its focus ring „in both layouts”, which the browser does not show. `tests/view/hints-maps-screen.test.mjs` accepts a hint over that heading. With the new belt it is easier to see.
- **„✕” of the hint frame** is drawn with a frame and 16 px side padding (`button`, no `close` variant) in `src/browser/view/controls/react-hint.tsx`, where To do 4 of the task names the „✕” of the hint frame with no frame and no side padding. I did not check whether another slice holds it.
- **Kitchen-sink sample „Przycisk oceny”** (`src/browser/kitchen-sink/control-samples.tsx`, comment near line 519 and the row) still draws the judging button plain and calls it „The plain button of a judging”; on Mapy it is now the action of a section.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Both areas of Mapy take `card` and the screen `card-stack`, as Wiedza's areas do; this is how I read „the sections that stand outside a block as cards”, since regions, parts and „Kto idzie” all lie in a block | leaving the areas as square-cornered `screen-area` blocks with 12 / 16 px | two class names |
| The region header „Las · 3 z 15” stands whole in `text-strong`: the styleguide calls the name and the counter together the header | the counter in `text-secondary` in a span of its own, which needs `catalog-lines.ts`, outside *Change* | one span and one field of the lines |
| The count of a group in „Co daje” in `text-secondary` at 13 px | the heading's 18 px | one rule |
| The accessible name of the collapser is the words of the row | the region's name added to it | one prop |

## Reaches beyond the dispatch

- `src/browser/styles.css` (ranges: shared classes, controls, collapser) and `src/browser/view/controls/react-button.tsx`, whole: how the shared classes and the collapser work.
- Styleguide „Section headings, group headings and cards” (lines 1197–1243): what is a card on Mapy.
- `catalog-lines.ts` (`regionHeader` and types), `tokens.css` (grep), `tests/view/knowledge-screen.test.mjs` (lines 40–170) as the pattern of a style case, `tests/view/game-stylesheets.mjs`, the diffs of `1c89aaae` and `129e4c5b`.
- Grep of `task.md` for the words on regions, counters and Mapy (lines 49, 50, 73 and others read in part), to settle the counter and the card padding.
- Listing of `reports/` once; no other report opened.

## Working copies

`.runs/executor-9/` (edit scripts, composed state, measurement scripts, outputs, a clone of the screenshot repository) and `.playwright-cli/`, both in the worktree: removed. The local game start was stopped.

## Other places that state what changed

Searched with `rg -U` over the tracked files (without `.the-way`) for: `maps-catalog-fold`, „▸/▾ … rozwiązan”, „plain button” beside „Puść” and „Oceń”, „zwykł…” the same, `maps-card-part-name`, `maps-who-heading`, `maps-catalog-region-header`, „fold row”, „Kto idzie” with `text-label`. Changed: the file headers and rule comments in my *Change*. Named only, outside *Change*: `src/browser/kitchen-sink/control-samples.tsx:519` (above). The styleguide and the foundation already state the new look.

## Unread material

`guidelines/testing.md`: lines 1–165 and 246–511 read; lines 166–245 (the table under *Trust boundaries*, which this slice does not touch) not read, the file's long rows passing the read limit.

## Searches not found or unclear

- „the sections that stand outside a block as cards” (the slice's *Goal*) names no section of Mapy; read as the first choice above.
- The mockup `mapy.html` is not in the worktree, so no value was compared with it directly.
