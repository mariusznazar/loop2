# Correction 1 — the human's remarks on pull request 273

## Status

`done`

## Commit

`bd2657fa` — `fix: :bug: hold the details of the chest on the screen and under the typing`, not pushed. No file of `src/browser/sim` changed.

| File | + | - |
|---|---|---|
| guidelines/styleguide-browser-view.md | 3 | 1 |
| src/browser/over-screen.css | 3 | 0 |
| src/browser/view/over-screen.tsx | 43 | 8 |
| tests/view/over-screen.test.mjs | 75 | 12 |

## The remarks

1. **The sheet on a phone does not close at a scroll of the page while the focus is in its text or number field — made.** `onScroll` of `over-screen.tsx` leaves the sheet where the focused element is an input of the type text, number, email or password inside the sheet; otherwise it closes as before, a field outside the sheet and a checkbox included. Test: a new case of over-screen.test.mjs holds both (text and number field: stays, and closes once the field is left; checkbox and a field outside: closes). The sheet is the shared one, so the rule holds for every sheet; only the chest details hold such a field.

   **Manual steps for Mariusz after the merge, for the request** (no real phone keyboard was tried):
   1. Na telefonie otwórz grę, Siedzibę, zakładkę „Skrzynka”, z kilkoma patykami w skrzynce.
   2. Dotknij patyków, potem pola liczby.
   3. Wysuwa się klawiatura, a panel szczegółów zostaje otwarty i pole widać nad klawiaturą.
   4. Wpisz liczbę i dotknij czerwonego przycisku: z liczbą w skrzynce ubywa tyle patyków, a panel zostaje.
   5. Gdyby po schowaniu klawiatury panel sam się zamknął albo pole lub przycisk zostały pod klawiaturą, zapisz to jako uwagę.

   Steps 3 and 5 name the two things a headless browser cannot show: whether the keyboard covers the sheet, and whether its closing, after the focus has left the field, scrolls the page and so closes the sheet.

2. **The window beside a tile fits on a screen of 1280 × 720 px — made.** It is no taller than the browser's window less 8 px above and below, and its content scrolls inside. A height limit alone would not have held it on the screen, since a long window still opened under its tile and ran past the lower edge; so where neither the room under the tile nor the room above it holds the window, it now stands at the side of the tile (right, or left where the right has no room), moved up or down to be whole on the screen. Where one of the two rooms holds it, nothing changes. This changes the placement of every window beside an anchor, the explanation of the resurrection plaque included, only in that case.

   Screenshot, sticks at 1280 × 720: ![window of sticks held on the screen](https://github.com/mariusznazar/screenshots/blob/0427375281c0773951ae93650423939b6d253023/loop2/usuwanie-rzeczy-ze-skrzynki/computer-window-fits.png?raw=true)

## Walk

Chromium through Playwright CLI on Windows 11 against `npm run local`, 1280×720 with a mouse and 360×740 with touch. Console: 0 errors.

| Case | By what | Verdict |
|---|---|---|
| sticks at 1280×720: the window whole on the screen, field and both buttons hit at their middle, the page not scrolled | rectangles and `elementFromPoint`, screenshot | pass (window from 138 to 712 px; no inner scroll needed) |
| „Wyrzuć 1” clicked at its place, with no scroll | mouse at coordinates | pass (44 to 43) |
| the question at the club | screen | pass, whole on the screen |
| a window 500 px high (below the smallest computer window of D-396, to see the inner scroll) | wheel over the window | pass: the content scrolls inside, the buttons are reached, the page stays |
| the explanation of the resurrection plaque | screen | pass, under its plaque as before |
| phone: focus in the number field, page scrolled by script | screen | pass: the sheet stays and takes typing |
| phone: field left, page scrolled; sheet opened with no field focused, page scrolled | screen | pass: closes in both |

The page of the chest tab does not scroll at 360×740 by itself; the walk gave it room to scroll by a padding set in the page. Not checked: a real phone's keyboard.

## Entries and places that state what changed

No decision of the foundation states when a sheet closes at a scroll or where the window stands beyond „a window beside the tile” (D-503), which holds. Changed: the styleguide, rule A block over the screen closes where the click lands (a paragraph on the scroll, which it did not state) and the screen Siedziba's line on the place of the window; the header and the comments of over-screen.tsx; the comment of over-screen.css; the cases of over-screen.test.mjs that stated the old placement („neither holds it: it opens below”).

## Checks

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `npx eslint` and `npx prettier` on the changed source and test files | 0 |
| `node --test tests/view/over-screen.test.mjs` | 1 while I wrote the new cases (wrong arguments of mine in the new cases, and no side left of the anchor where neither side had room), then 0 (29 pass) |
| `node --test --test-concurrency=1 tests/view/*.test.mjs tests/*.test.mjs` (queue) | 0 (4647 pass) |
| `npm test -- tests/quality/test_<f>.py` for function_and_file_size, quality_invariants, styleguide_length, guideline_tables (queue) | 0 |
| `npm test -- tests/invariants/test_<f>.py` for browser_view_framework, browser_view_focus_outline, browser_view_token_values, design_token_sources (queue) | 0 |
| `node --test` of each of the five files of `tests/browser/` (queue) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |

Not run: the full `npm test` (CI runs it), `tests/sim`, a `progression` measurement. No new browser scenario was added for the two behaviours; jsdom holds the closing and the placement, and the look was walked.

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| at the tile's side where neither room holds the window | the window moved over its own tile; the height cut to the larger room, about 350 px, with the controls under an inner scroll | the window covers the neighbouring tiles; closing it is one click |
| height limit of the screen less the gap of 8 px at each edge | the whole height of the screen | 16 px less content before an inner scroll |
| email and password fields count as typed fields too | text and number alone, as the remark words it | none today, no sheet holds one |

## Reaches beyond the dispatch

A push of one screenshot to `github.com/mariusznazar/screenshots`, branch `loop2/usuwanie-rzeczy-ze-skrzynki`.

## Defects left uncorrected

none

## Unread material

request.md: items 1 and 4 of „For you to decide” and the items beside them in that section; the rest of the file not read.

## Searches not found or unclear

none

## Working copies

`.runs/author/`, `.playwright-cli/`, `.runs/screenshots/` — removed. The local game was stopped and the browser closed; the database of that start stays under `.runs/local-start/` until the next start.
