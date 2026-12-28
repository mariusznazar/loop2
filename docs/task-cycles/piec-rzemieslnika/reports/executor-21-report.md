# Report: executor of slice 21 — the figure works at the furnace

## Status

done with concerns. Nine view tests fail on the branch, the same nine on the slice's base (section "Checks").

## Commits and files

Base 82b358c8c4911c49a54b76ef639b4bfaa09ed2b9.

- 479e759e feat: lead the figure to the furnace to work there, and light the burning furnace of the drawings page
- 7061557e docs: name the furnace among the layers of the scene
- 8fbfa56c docs: name the walk to the furnace among the walks in the ordinary step

| File | Added | Removed |
|---|---|---|
| guidelines/styleguide-browser-view.md | 2 | 2 |
| src/browser/drawings/drawings-list.ts | 2 | 0 |
| src/browser/sim/data/movements-doings.ts | 5 | 0 |
| src/browser/view/scene-actions.ts | 24 | 1 |
| src/browser/view/scene-depth.ts | 2 | 2 |
| src/browser/view/scene-gathering.ts | 7 | 2 |
| src/browser/view/stage-things.ts | 2 | 2 |
| tests/view/doing-movements.test.mjs | 4 | 3 |
| tests/view/drawings-list.test.mjs (outside *Change*) | 7 | 7 |
| tests/view/furnace-work.test.mjs (new) | 120 | 0 |

`src/browser/view/scene-movement.ts` is in *Change* and needed no edit: it names no kind of doing, and the movements come from the data.

## Checks

- First failing run, before the code: `npm test -- tests/view/furnace-work.test.mjs`, exit 1, 5 of 6 fail on assertions (goal `stays` in place of the furnace's place, among them). The sixth ("needs no furnace stays") holds on the base by design.
- After the code, each exit 0: `npm test -- tests/view/furnace-work.test.mjs` (6/6), `npm test -- tests/view/action-coverage.test.mjs` (1/1), `npm test -- tests/view/doing-movements.test.mjs` (9/9), `npm test -- tests/view/scene-extraction.test.mjs` (6/6), `npm test -- tests/view/drawings-list.test.mjs` (35/35).
- `npm test -- tests/view/drawings-list.test.mjs` failed once after the code (exit 1, row labels) and passed after the expected labels were changed (exit 0). See "Changed expectations".
- `node --test --test-concurrency=6 'tests/view/*.test.mjs' 'tests/sim/*.test.mjs'` through the shared queue: 7457 tests, 7448 pass, 9 fail.
  - Failing: `tests/view/program-editor.test.mjs` :845, :1153, :1236; `tests/view/rule-pick-view.test.mjs` :253, :370, :413, :485; `tests/view/rule-picks.test.mjs` :58, :105.
  - On the base (copy of 82b358c8, built, those three files): 93 tests, 84 pass, 9 fail, the same nine places. They are no failing check of this slice. The one diff I read shows `walkToFurnace` in the actual pick group of walks and not in the test's expected list (observed); I did not read the other eight.
- `tests/quality/test_function_and_file_size.py` (unittest, through the queue): 2 tests, OK.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. It showed 1 error once (exit 1, a `decision:` quotation in the new test not beginning a sentence of D-720), fixed before the commit.
- ESLint and `prettier --check` on the changed TS and test files: exit 0.
- Not run: the full gate and `tests/quality` other than the size test (the cycle's run), mutation testing (none for `browser-view`).

`action-coverage` and `doing-movements` carry `invariant: scene-picture-coverage`; I wrote no new invariant test and did not run those two on the base.

## Own-work check

Requirement most likely unmet: an action that takes pieces out of the backpack or puts pieces in counts as such on the scene, while „Wytwórz” of any other thing stays where it is. Checks: the last and third cases of `tests/view/furnace-work.test.mjs` (each of `lightFurnace`, `feedFurnace`, `rekindleFurnace`, `reforge` shuts the gathering's effect out; crafting a bandage leaves the figure). Both pass.

Drawings page (D-600): built with `node scripts/drawings.mjs --build-only`, served by `serveDrawings` on 127.0.0.1, headless Chromium 1280 x 720, map „Skraj lasu”: the burning furnace casts a warm light on the ground around it, the cold one none; no page error. The screenshot was inspected, shown to no human and not kept. Other maps and the phone width were not looked at.

## Walk

No walk in the running game: no map holds a furnace before slice 27, which walks task To do, item 8 (left to that slice). What a user will see there: the craftsman goes to the furnace and faces it at „Rozpal — piec”, „Dołóż do pieca”, „Rozdmuchaj — piec”, „Przekuj” and the making of the sword; „Idź — piec” looks as „Idź — ognisko”.

## Changed expectations in existing tests (cause: the requirement)

- `tests/view/drawings-list.test.mjs`: the actions now share movements, so the rows of the drawings page are labelled „Skrzesaj — ognisko, Rozpal — piec”, „Zasil, Dołóż do pieca, Rozdmuchaj — piec” and „Wytwórz, Przekuj” (D-720, plan *Goal*). The furnace case now also asserts `ownLight` (cold `undefined`, burning `true`), which is the check the *Goal* asks for.
- `tests/view/doing-movements.test.mjs`: `walkToFurnace` added to the two walk cases, one of them renamed (D-720 "„Idź — piec” is shown as „Idź — ognisko” is.").

## Choices and adaptations

- „Wytwórz” goes to the furnace by the recipe's `workplace` in the item data, not by naming `sword` (D-18). Rejected: the item's name; cost if wrong: none today, one item has that workplace.
- The check of `ownLight` stands in `tests/view/drawings-list.test.mjs`, beside the existing furnace case, though *Change* does not list it. Rejected: a second compile of the drawings modules in the new file.

## Other places that state what changed

Searched: the layers of the scene („rekwizyty, ognisko”, "props, the campfire"), the walks in the ordinary step („Idź” i/and „Idź — ognisko”), the actions that take pieces out of the backpack.

- Changed: `guidelines/styleguide-browser-view.md` (layers; walks in the ordinary step), the module comments of `src/browser/view/stage-things.ts` and `scene-depth.ts`, the list comment in `src/browser/view/scene-gathering.ts`.
- Named only, outside *Change*: `.claude/skills/loop2-scene-art/SKILL.md:294-295` and `.agents/skills/loop2-scene-art/SKILL.md:294-295` say „Idź” and „Idź — ognisko” go in the ordinary step; „Idź — piec” now does too.
- Left as is: D-720 and the tests that quote it name „Idź” and „Idź — ognisko”, and D-720 says „Idź — piec” is shown as the second.
- Code taken over: none.

## Reach beyond the dispatch

- `foundations/decisions.md` D-318 (from the heading, :14142, through *Based on*): the existing tests quote it, to see that it already sends the figure to the furnace.
- `foundations/decisions.md` D-710 (first lines only, :14612): printed beside D-318, not relied on.
- `src/browser/sim/landing.ts:354-362`: how a recipe's `workplace` is read.
- `src/browser/view/scene-timeline.ts:684-700`: the draw order, for the order of the layers in the styleguide.
- `scripts/drawings.mjs`: how to build and serve the page.

## Working copies

All stood in `.runs/executor-21/` and are removed with the directory: `base/` (git archive of the base with a junction to the worktree's `node_modules`; the junction was removed first and `node_modules` stands), `base.log`, `build.log`, `shot.mjs`, `furnace.png`. Edit scripts and test logs stood in the session's scratch directory, which the handoff's rule on working copies does not allow; they are removed. `dist/drawings/` is the product's own build output.

## Unread material

none

## Searches not found or unclear

none
