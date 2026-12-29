# Report — executor of slice 12 (the breastplate is drawn on both characters)

**Status:** done

## Commit and files

`41d5f04e` feat: :sparkles: draw the worn breastplate on the mage and on the craftsman (not pushed).

| File | + | - |
|---|---|---|
| `assets/sprite-sources/mage/breastplate.png`, `assets/sprite-sources/craftsman/breastplate.png` | new, binary | |
| `assets/sprite-sources/mage/parts.json`, `assets/sprite-sources/craftsman/parts.json` | 2 each | 1 each |
| `assets/sprites/mage-breastplate{,-parts}.png`, `assets/sprites/craftsman-breastplate{,-parts}.png` | new, binary | |
| `src/browser/sim/data/worn-things.ts` | 1 | 0 |
| `README.md` | 2 | 2 |
| `tests/view/worn-layers.test.mjs` | 19 | 0 |
| `tests/view/icons.test.mjs` | 4 | 0 |
| `tests/view/drawings-page.test.mjs` | 2 | 0 |
| `tests/view/drawings-list.test.mjs`, `tests/view/scene-pictures.test.mjs`, `tests/view/standing-figure.test.mjs` | 1 each | 0 |

The materials are variant 1 (`napiersnik-1`), copied unchanged from
`.runs/project-refinement/rzeczy-z-pieca/rysunki/ of the main checkout`. Both sprite scripts
exited 0, rewrote every other output without a difference and named no obsolete file.

Mismatch with the plan (small): its *Change* did not list `icons`, `drawings-page`, `drawings-list`,
`scene-pictures` and `standing-figure` tests; steps 5 and 7 of "A new worn thing" require them.

## Checks

Tests ran as `python .runs/heavy/heavy.py of the main checkout -- npm test -- <file>`, after
`npm run build` through the same queue.

- Test written first: `tests/view/worn-layers.test.mjs` before the entry in `worn-things.ts` — 13 pass,
  1 fail (`mage-start-torso.png` shown where `mage-breastplate.png` expected). After: 14/14, exit 0.
  It ran on the `dist/` that stood before; the entry was not yet in the source either.
- `tests/view/worn-coverage.test.mjs` 6/6, exit 0
- `tests/view/icons.test.mjs` 58/58, exit 0
- `tests/mage-sprites.test.mjs` 56/56, exit 0
- `tests/craftsman-sprites.test.mjs` 7/7, exit 0
- `scene-pictures` 14/14, `standing-figure` 8/8, `drawings-list` 35/35, `scene-clothes` 12/12,
  `character-screen` 49/49 (all `tests/view/`), exit 0
- `tests/view/drawings-page.test.mjs`: first run 12 pass, 1 fail, exit 1 (the outfit list now holds
  „napierśnik” and „komplet: napierśnik”); after adding both to the expected list 13/13.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, exit 0
- `prettier --check` on `worn-things.ts`, `tests/view/*.mjs`, both `parts.json`: clean
- `eslint` on `worn-things.ts` and the six changed test files: exit 0
- `sprite-file-content` for the new pictures: not run as a test of its own; `npm run build` and
  `npm run drawings`, which refuse such a picture by that test's account in `testing.md`, both passed.
- Not run: the full suite (the cycle's run) and the quality tests.

## Own-work check

Requirement most at risk: "a worn breastplate shows on the mage and on the craftsman in every frame
and part drawing". Checked by `worn-coverage` (every ready frame and every drawing of the torso's
parts, both characters) and by eye on the drawings page. Both hold.

## Walk

The change alters what the player sees. Windows 11, headless Chromium through Playwright CLI; the game
from `npm run local` (`https://127.0.0.1:52141`), the drawings page from `npm run drawings`
(`http://127.0.0.1:62562/rysunki/`). State composed from `compose-state.mjs`: mage "Agent" wearing the
breastplate, craftsman "Kuba", one breastplate in the chest; the document passed `loadSavedGame`, save
answered 200.

| Case | By what | Verdict |
|---|---|---|
| The mage wearing it shows it on the screen Postać | screen, browser | right |
| Put on from the chest, the craftsman shows it (portrait and gear figure) | screen „Wyposażenie” | right |
| Taken off, his starting clothes return | screen „Zdejmij” | right |
| The mage on a map run shows it | scene of „Skraj lasu” | right (standing only: the empty program walks nowhere) |
| Standing, running, dying and described movements, strikes with weapons, both characters | drawings page, „Ubranie: napierśnik” | right in the rows looked at |
| The layer files are the ones loaded | page's resource list: `mage-breastplate.png`, `craftsman-breastplate.png` | right |
| Side observation | all screens | nothing |

What I did not check: the rows of the drawings page below „Uderz · nóż z kła” for the craftsman and
below „Wytwórz — ognisko” for the mage (not scrolled to; `worn-coverage` covers their frames and
parts); the outfit „komplet: napierśnik” by eye; a fight and a death in a real map run; the phone
layout; motion from frames.

No error found, nothing corrected in the walk, no requirement left to a later slice.

## Screenshots for the request

Pushed to the public `mariusznazar/screenshots`, branch `loop2/rzeczy-z-pieca` (test data only):

![Mage in the breastplate on a map run](https://github.com/mariusznazar/screenshots/blob/b66d9603dd7d40e736f3fda35baf29bfdbf76d3d/loop2/rzeczy-z-pieca/breastplate-mage-map-run.png?raw=true)
![Craftsman in the breastplate on the gear screen](https://github.com/mariusznazar/screenshots/blob/b66d9603dd7d40e736f3fda35baf29bfdbf76d3d/loop2/rzeczy-z-pieca/breastplate-craftsman-gear.png?raw=true)

## Choices

- The new test in `worn-layers` reads the game's real layers and names its files for both characters,
  with the line `decision: D-640`. Rejected: another made-up layer, which would pass without the
  entry in `worn-things.ts`. Cost if wrong: one test to delete.
- `npm run local` and `npm run drawings` were started directly, not through the queue, since they stay
  running and would have held it; each builds at its start (14 GB free at the time).

## Other places that state what changed

Searched the tracked files outside `tests/`, `assets/` and `.the-way` for „nosidło ze skóry”,
`hide-carrier`, `hideCarrier` (the last item of the lists of worn things), and `tests/` for the lists
of layers. Changed: `README.md:32` and `README.md:41`, and the five test lists above. Left as they are:
`src/browser/sim/data/items.ts`, `skills.ts`, `worn-things.ts` (the item itself) and
`foundations/decisions.md:15243` (about that item's name). No repeat of code taken over.

## Working copies

- `.runs/executor-12/` (state script, logs, snapshots, clone of the screenshots repository): removed.
- The files of my browser session in `.playwright-cli/` (screenshots, scripts, `state.json`, snapshots
  and console logs): removed; older files of other sessions left.
- The local game was stopped with `npm run local:stop`, the drawings server with the harness, the
  browser closed; no queued command of mine is left.

## Unread material

`guidelines/coding.md`, `guidelines/coding-content-data.md` and `guidelines/testing.md` were read
whole, after the commit; nothing in them asked for a change. `guidelines/styleguide-browser-view.md`
was read only as the opening of a cut preview: the change adds no module, style or control.

## Searches not found or unclear

- The handoff's `README.txt` directly in `rysunki/` does not exist; the recommendation and the human's
  choice stand in `napiersnik-1/README.txt` and `NOWA-POSTAC.txt`.

## Problems observed

- `playwright-cli` run with an empty element reference fails with a stack trace
  (`'target' argument: expected string`); happened while a tutorial window covered the page.
