# Report: executor of slice 10

**Status:** done

## Commit and files

Commits `69948751` and `6372d1bb` on `task/mechanizm-zamowien`, base `cf56318e`. The table is of the first commit; the second is under „Other places”.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/map-lines.ts` | 57 | 9 |
| `src/browser/view/map-page.tsx` | 9 | 2 |
| `src/browser/view/catalog-lines.ts` | 10 | 3 |
| `src/browser/maps-screen.css` | 15 | 5 |
| `guidelines/styleguide-browser-view.md` | 3 | 3 |
| `tests/view/order-page.test.mjs` (new) | 219 | 0 |

The sentence of the list comes from `keptOutSentence(map: MapDef): string | null` in `src/browser/view/map-lines.ts`, for slice 11 to read.

## Checks

- `npm test -- tests/view/order-page.test.mjs`, before the code: exit 1, 5 of 7 failed on assertions (no bar of the order, no sentence of the list, no fact in the row). The 2 that passed guard behaviour that already held (the sentence once where pieces in the backpack are asked; no „Odbiera” with an order and no list).
- `npm test -- tests/view/order-page.test.mjs`, after: exit 0, 7 of 7.
- `npm test -- tests/view/map-lines.test.mjs`: exit 0, 18 of 18.
- `npm test -- tests/view/map-page.test.mjs`: exit 0, 13 of 13.
- `npm test -- tests/view/catalog-lines.test.mjs`: exit 0, 17 of 17.
- `npm test -- tests/view/map-catalog.test.mjs`: exit 0, 14 of 14.
- `npm test -- tests/sim/content-identifiers.test.mjs`: exit 0, 6 of 6.
- `npm test -- tests/invariants/test_browser_view_token_values.py`: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py` (beyond the slice's list): exit 0.
- `npx prettier --check` on the changed files, `npx eslint` on the changed TS and test files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: 1 error, `foundations/invariants.md:1551: craftsman-first-maps reads test and no test cites it`. It is on the base too: `git grep "invariant: craftsman-first-maps" cf56318e -- . ':!*.md'` finds nothing, as on my tree. The check itself was not run on a copy of the base.
- Not run: the full gate and `progression` (handoff limits).

Two last edits of `maps-screen.css` came after the first runs: `white-space: nowrap` and a comment. `order-page`, `map-page`, the token values and the size check were run after both. `map-lines`, `catalog-lines`, `map-catalog`, `content-identifiers` and the foundation check ran before both and were not run again.

## Own-work check

Requirement most likely to be missed: the bars of an order read well in „Cel” with the icon (no test of jsdom shows layout). Check: the parts „Cel” and „Odbiera” of Las with a laid kit and list, rendered by the screen in jsdom, saved as a static page with the game's stylesheets and the icons inlined, and screenshotted with headless Edge at 520 px wide. First picture: the three bars with their icons in the colour of the text, the sentence once, the list in `warning`; a long name broke its numbers as „0 /” and „1”. Fixed with `white-space: nowrap` on `.map-page-bar-numbers`; the second picture shows „0 / 1” whole.

Not checked: the running game, since no map has either field (so no screenshot of the product was taken and none is kept or shown), and the width of 360 px.

## Walk

The change alters no behaviour a user sees in the running product: no map of the data has `madeHere` or `keepsOut`.

## Choices

- The bars of an order take their names from `requirementText` with a one-part requirement and no kit, so the words „Zrobione tutaj: ” stay in one place. Rejected: writing the words again in `map-lines.ts`. Cost if wrong: low.
- `GoalBar.icon` is optional and set only on the bars of an order. Rejected: an icon on the bar of pieces in the backpack too, which the slice does not ask for (the row under the bars has it).
- The sentence under an order's bars has its own class, `map-page-order-sentence`, with the look of the condition's sentence. Where the map asks pieces in the backpack, their row under all the bars carries it.
- `white-space: nowrap` on the numbers of every bar of „Cel”, not only the bars of an order. Cost if wrong: low.

## Reach beyond the dispatch

- `src/browser/sim/solving.ts` and `src/browser/sim/data/maps.ts` (the types of an order), `tests/sim/laid-map.mjs`, `tests/view/order-header.test.mjs`, `tests/view/game-stylesheets.mjs`: needed to lay a made-up map and build the bars.
- `.the-way/task-cycle/change/slice.md` and `ui_check.md`, as the method gives.

## Working copies

`.runs/executor-10/` in the worktree (an edit script, test logs, a render script, a static page, an Edge profile, screenshots). Removed whole.

## Other places that state what changed

Searched the tracked files outside `.the-way` and `foundations/decisions.md` for `Odbiera`, `holdRow`, `capLines`, „sztuk w plecaku”, „pieces to hold in the backpack”, „entry cap and the exit cap”. Changed: the comments in `map-lines.ts`, `map-page.tsx`, `catalog-lines.ts`, `maps-screen.css` and the three points of the styleguide. Sent back by the orchestrator, and changed outside my *Change* in commit `6372d1bb`:

- `tests/view/map-page.test.mjs`: the comment over the case of „Odbiera” now names the list of items that do not go in; its page helpers moved to the new module.
- `tests/view/order-header.test.mjs`: its `hatchets(count)` and `KIT` moved to the new module, which it imports.
- `tests/view/map-page-setup.mjs` (new): `propsOf`, `mountPage` (with the solved maps and the controls they use), `all`, `text`, `texts`, `maybePart`, `part`, `bars`, `maskIcons`, `hatchets`, `KIT`.

`tests/view/order-page.test.mjs` (in my *Change*) imports them; it keeps `onLas` and `barsWithIcons`, which are its own.

Repeats still standing, named and not merged, since each needs a change to a file beyond those three and the one new module:

- `tests/sim/order-run.test.mjs:27-36`: a third copy of the laid hatchets and kit, in the shape of the `madeHere` value without the `madeHere` key. It is also a test of the simulation, which should not import a module that loads jsdom, so sharing with it would need a second helper module without jsdom.
- `tests/view/maps-record.test.mjs:148`: its own finder of a part of the page by its heading.
- `tests/view/maps-screen.test.mjs:56`, `maps-scroll.test.mjs:43`, `send-card.test.mjs:148`, `tutorial-map-page.test.mjs:86`, `tutorial-maps-catalogue.test.mjs:80`: each mounts the screen with `createMapsScreen` in its own way; I did not compare them line by line.

Checks after the merge:

- `npm test -- tests/view/order-page.test.mjs`: exit 0, 7 of 7.
- `npm test -- tests/view/map-page.test.mjs`: exit 0, 13 of 13.
- `npm test -- tests/view/order-header.test.mjs`: exit 0, 4 of 4.
- `npx prettier --write` and `npx eslint` on the four files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`, after the commit: the same single error on `craftsman-first-maps`.

The working copy `.runs/executor-10/`, made again for an edit script and test logs, was removed whole.

**Unread material:** `guidelines/styleguide-browser-view.md` was read by the ranges the plan named, as the handoff gives. `tests/view/map-page.test.mjs` was read to line 640 of 642 and was not changed. Otherwise none.

**Searches not found or unclear:** none
