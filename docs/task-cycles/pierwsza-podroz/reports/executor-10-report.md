# Report — slice 10 (The menu bar leads back to the journey)

- **Status:** done with concerns
- **Concerns:** (1) no screenshot and no walk, left to Slice 25 (no browser in this slice); the rows of the phone layout are checked only as declared CSS rules, since jsdom lays nothing out. (2) One existing test fixture changed (`tests/view/menu-bar-look.test.mjs`, outside *Change*). (3) Guideline and foundation places outside *Change* are now incomplete, listed below.

## Files and commits

Commit `d5bb31e63` „feat: :sparkles: lead back to the journey from the menu bar”, on base `6e0a56cf2`.

| File | Added | Removed |
|---|---|---|
| `src/browser/styles.css` | 6 | 1 |
| `src/browser/view/menu-bar.tsx` | 20 | 7 |
| `src/browser/view/page-places.ts` | 2 | 0 |
| `src/browser/view/screen-address.ts` | 32 | 6 |
| `src/browser/view/screen-registry.ts` | 13 | 4 |
| `tests/view/journey-links.test.mjs` (new) | 292 | 0 |
| `tests/view/menu-bar-look.test.mjs` | 5 | 5 |

## Checks

- Failing run first: `npm test -- tests/view/journey-links.test.mjs`, with an empty `returnToJourneyEntry` returning null: 5 of 6 cases failed on their assertions (the sixth, no field with no journey, held already). The seventh case (the built game view) was added after the code and was not seen failing.
- After the change, each with exit 0: `npm test -- tests/view/journey-links.test.mjs` (7 pass) · `npm test -- tests/view/menu-bar.test.mjs` (33) · `npm test -- tests/view/menu-bar-look.test.mjs` (1) · `npm test -- tests/view/screen-registry.test.mjs` (15) · `npm test -- tests/view/screen-address.test.mjs` (76).
- Between the two: `journey-links` failed once on an update outside `act` in the test itself (fixed in the test), and `menu-bar-look` failed on „unstacked, the phone layout keeps the one line” (exit 1), see *Changed test* below.
- `npx prettier --check src tests/view`, `npx eslint src/browser/view <the two test files>`, `node tests/quality/eslint-size-rules.mjs` (0 over a threshold), `python -B .the-way/elements/common/foundation_check.py` (0 errors): each exit 0.
- Not run: whole `npm test`, whole `tests/view`, browser tests (handoff). Also not run: other view tests that read the bar (`page-screens-by-address`, `page-around-card`, `owner-panel`, `menu-hints`, `tutorial-*`), which are not in *Checks*; CI covers them.

## Own-work check

Requirement most likely unmet: „Na telefonie każdy ma własny wiersz”. Check: the case „the bar holds the journey's link after the map run's…” reads `flex-basis: 100%` for both links under `(width < 1280px)`, nothing outside it, and `menu-bar-stacked` on the bar. It passed. The look in a real layout is not checked.

## Walk

The change alters what the user sees (two links of the bar). Per the *Goal* the walk of To do 11 as far as the bar goes is left to Slice 25: the text and address of „Wróć do podróży” on each screen, its place after „Wróć do przejścia”, the link to the other on each of the two screens, and a row of its own for each on a phone (also with `ui_check.md`'s screenshot). No walk was made and no case was run here.

## Choices

- **Bar in the phone layout:** a bar holding a way back always takes the stacked form (class `menu-bar-stacked`), and each way back has `flex-basis: 100%`. Rejected: the basis alone, leaving the stacking to the measure in `fitsOnOneLine`; a stretched link is as wide as its container, so the measure would answer differently in the two forms and the bar could flip between them. Cost if wrong: in a wide phone-layout window the bar stacks though its items would fit beside „Konto”.
- **Changed test:** `menu-bar-look.test.mjs` drew its bar with „Wróć do przejścia” and asserted one line in the phone layout. The requirement (each way back on its own row) changes that for a bar with a way back, so its fixture now has none; its assertions are unchanged. The way-back form is asserted in `journey-links.test.mjs`.
- **`journeyEntry`** is an optional field of `ScreenPlace` and of `MenuBarProps`, absent with no journey and on the journey's screen (as the plan says).
- **Land** is that of the tile the character stands on (`journeyTile(...).land`); the minute is that of death or return once ended.
- **`decision:` lines** quoting D-1472 are on three cases of the new test, although its *Verification* says that no test checks it (see below).

## Other places that state what changed

Searched: „Wróć do przejścia” with its surrounding words, „whose way back”, `returnEntry`, `menu-bar-stacked`, „pozycje i „Konto” stoją”.

Changed (inside *Change*): the header comments of `menu-bar.tsx` and `screen-registry.ts`, the comment of `ReturnEntry`, the comment of the shell in the phone layout in `styles.css`.

Only named, outside *Change*:

- `guidelines/styleguide-browser-view.md:903-905` (rule „Menu bar…”): name, items and „Konto” stand in one line where they fit. A bar with a way back now always stacks in the phone layout, and each way back has its own row (D-1472).
- `guidelines/coding-browser-module.md:367`: the page gives the bar „pozycję „Wróć do przejścia””; it now gives „Wróć do podróży” too.
- `foundations/decisions.md`, D-1472 *Verification*: „No invariant and no test checks any part of this decision” no longer holds for its first binding paragraph (lines `decision:` in `tests/view/journey-links.test.mjs`).
- Seen, not touched by this slice: D-505 *Verification* (line 13498) is about the tile of the card „Wyślij na wyprawę”, which this slice does not change.

Repeated code: `run.death?.minute ?? run.completion?.minute ?? run.minute` stands in `src/browser/view/screen-address.ts` (now the local `clockMinute`, used by both entries) and in `src/browser/view/character-status.ts:33`, outside *Change*, not merged. The line of a character on a journey (D-1472, second paragraph) will need the same minute and the land name; a shared helper would fit there.

## Unread material

none — `coding.md`, `coding-browser-module.md`, `testing.md`, `styleguide-browser-view.md`, `src/browser/AGENTS.md`, D-280, D-447, D-505, D-1472, To do 11 and the named ranges of `styles.css` were read.

## Reaches beyond the dispatch

- `foundations/decisions.md`: the *Verification* line of D-1474 and the existing `decision:` lines for D-1474 and D-505 in tests, to see how such a line stands beside that field.
- `.the-way/elements/decisions/template.md`, section „Verification”: the rule of the line `decision:`.
- `src/browser/sim/outing.ts`, `journey-tiles.ts`, `data/lands.ts`, `view/character-status.ts`, `tests/sim/journey-fixture.mjs`: `mapRun`, the land of a tile, the journey of a test.

## Working copies

None in `.runs/slice-10/.runs/executor-10/`. Against the handoff's rule, my edit scripts and test logs went into the session's scratch directory (`the system temporary folder`): `edit10.py`, `edit10b.py`, `edit10c.py`, `fc.log` and the five `*.log` of the test files. All nine were removed by full path. The other files there are not mine and were left.

## Searches not found or unclear

- The handoff says a working copy never goes to the session's scratch directory, while the harness's system prompt tells the agent to put temporary files there.
- D-1472 *Verification* says no test checks it, while `make-change` asks for a `decision:` line on a test that holds a sentence, and the slice's *Change* holds no foundation file.
