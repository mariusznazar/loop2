# Report - executor of Slice 29 (make-change, slice)

**Status:** done

**Commit:** `7f059db1` on `task/kamien-i-tluk` (base `77ab16e1c1e6d33cf3867e3124e597c167c79241`), by path, nothing pushed.

## Files changed

| File | Lines (+/-) |
|---|---|
| `tests/view/end-window-lines.test.mjs` | +16 / -8 |
| `tests/view/end-window.test.mjs` | +2 / -1 |
| `tests/view/maps-screen.test.mjs` | +1 / -1 |
| `tests/view/program-editor.test.mjs` | +~110 / -~70 (re-indent of one test by a wrapper function; real change is small) |
| `tests/view/rule-editor.test.mjs` | +1 / -1 |

(`git diff --stat` of the commit: 5 files, 132 insertions, 81 deletions.)

## Measure on the base (before any change)

Build: `node scripts/build.mjs` exit 0. Run: `node --test "tests/view/*.test.mjs"` on the base (`77ab16e1`, the worktree clean): **exit 1, 1954 tests, 1930 pass, 24 fail.** Output kept at `.runs/executor-29/base-view.txt` (ignored directory; removed copies: none made, see below). The 24 failures, each with its cause:

Mine (Slice 29), 7 tests:

| Test | Cause |
|---|---|
| `end-window-lines.test.mjs:429` the way-on buttons after a completion of Las... | Las — głębiej (`forestDeep`) now opens a third map, Zbocze (`slope`, `opensAfter: "forestDeep"`); the button „Otwarte: Zbocze →” stands after Las — głębiej II (data order, D-466). Test expected two buttons. |
| `end-window.test.mjs:570` the buttons stand after the scrolling part... | The same cause, in the window drawn on jsdom. |
| `maps-screen.test.mjs:228` with no map named the catalog holds the open maps alone... | The counter of region Las reads „0 z 9”: the data holds nine maps of region Las (forestEdge, forest, forestDeep, forestPack, forestDeep2, forestDeep3, forestDeep4, forestLair, forestRavine; `slope` is region Zbocze). Verified by reading `dist/browser/sim/data/maps.js`. Test expected „0 z 8”. |
| `program-editor.test.mjs:701` the resource lists offer the resources of every map... | The stone lies only on Zbocze, so the list of every map's resources ends with `stone` (data order; Las's maps come first). |
| `program-editor.test.mjs:801` every program the editor builds passes setProgram... | Two causes. (1) The data's action list ends with `repair` (Napraw), which the test listed by key. (2) After cause 1 was fixed the test still failed: it built programs from the resources offered before sending (now with `stone`) and then ran them through `setProgram` in a state with a run on Las, where `stone` is no resource of the map (`program: resource stone is not a resource of the map`). That is the game's rule (D-289: during a run only the run's map's resources are offered), not a defect: the editor never builds a program with `stone` during a run on Las. |
| `program-editor.test.mjs:1069` the actions of the pick stand in five named groups... | D-290 now lists „Wytwarzanie — „Wytwórz”, „Napraw””; the pick has the cell „Napraw” (no price, D-363). |
| `rule-editor.test.mjs:1700` the actions stand in the five groups... | The same cause as the previous row, in the panel on jsdom. |

Left to other slices, named (17 tests; the Goals of Slices 21-24 own them), all still failing after my change and failing the same way:

- `catalog-lines.test.mjs:75, :92, :167, :323, :343, :473` (Slice 21/22 `catalog-lines`)
- `map-lines.test.mjs:63` (`map-lines`)
- `map-catalog.test.mjs:51, :187, :227, :316, :490` (`map-catalog`)
- `combat-line.test.mjs:22` (`combat-line`; its cause on the base is `refillWords` reading `.combat` of undefined)
- `gear-words.test.mjs:114, :145` (`gear-words`; same `refillWords` cause)
- `chronicle.test.mjs:304, :341` (`chronicle`)

No failing test turned out to be a defect of the product's code.

## What I changed, by test

- `end-window-lines.test.mjs`: the case for Las — głębiej now expects `forestPack`, `forestDeep2`, `slope` in that order with „Otwarte: Zbocze →”. Added: Las — wataha (`forestPack`) opens `forestLair` then `forestRavine` (the two buttons in the data order, D-466; task To do 10: jar right after matecznik). The case „the last map of the data opens none” is replaced by a loop over `forestLair`, `forestRavine`, `slope`, each opening none (the old message was false after the earlier slices: `forestRavine` is the last map of the data, `forestLair` is not). Comment „opens two maps” became „several maps”.
- `end-window.test.mjs`: Las — głębiej run expects the third button „Otwarte: Zbocze →”; the message of the none-opening case no longer says „the last map of the data”.
- `maps-screen.test.mjs`: „Las · 0 z 9”.
- `program-editor.test.mjs`:
  - 706: the list before sending is `[...LAS, "stone"]` (a comment names why the stone is last); the cases of a run on Las (`LAS`) and on Skraj lasu stay. Added a case: a run on Zbocze (opened by Las — głębiej: `solvedMaps` of Skraj lasu, Las, Las — głębiej) offers `["stone", "stick", "berry"]`, the map's own order (precondition asserts the run is on `slope`).
  - 801: `repair` added to the action keys; the program builder is wrapped in `programsBuiltWith(resources)`; programs built from the resources offered during a run on Las are checked in both states as before, programs built from the resources offered before sending (the stone among them) are checked in the state before sending; two preconditions assert `stone` is offered before sending and not during the run on Las. What the test checks is kept (every program the editor builds is accepted by `setProgram`, before sending and during a run); what changed is which resources a state is given, as the game's rule gives.
  - 1069: group Wytwarzanie expects `["Wytwórz", "Napraw"]`.
- `rule-editor.test.mjs`: the same group in the panel.

The expected values come from the data (`MAPS` openers and regions, read by a script) and from D-290 (group order, „Napraw” right after „Wytwórz”), D-363 („Napraw” has no price at its cell), D-289, D-466 and D-325; no value was copied from a run of the code. The test files' own `decision:` lines are kept as they were (no test of this slice gained or lost a recorded sentence; the new cases stand under the sentences of D-466 and D-289 that the test already cites).

## Checks (command, exit code)

- `node scripts/build.mjs` - 0
- `node --test tests/view/end-window-lines.test.mjs` - 0 (12 pass)
- `node --test tests/view/end-window.test.mjs` - 0 (14 pass)
- `node --test tests/view/maps-screen.test.mjs` - 0 (52 pass)
- `node --test tests/view/program-editor.test.mjs` - first run after the first fixes: 1 (the case at 801, cause 2 above, `program: resource stone is not a resource of the map`); after wrapping the builder: 0 (64 pass)
- `node --test tests/view/rule-editor.test.mjs` - 0 (82 pass)
- `npx eslint` on the five files - 0
- `npx prettier --check` on the five files - 0 (`prettier --write` was run once on `program-editor.test.mjs` after the re-indent)
- `node --test "tests/view/*.test.mjs"` after the change - 1: 1954 tests, 1937 pass, 17 fail, all 17 the ones named above as left to other slices.

Not run: `npm test` (the whole gate) and the Python tests, as the handoff says. I ran the Node files directly (`node --test <file>`) after one build, which is what `npm test -- <file>` does after its build (`scripts/test-node-file.mjs`), not the wrapper command itself; the checks of the slice's *Checks* line are therefore run in the equivalent form, not as `npm test -- <file>`.

## Own-work check (section 3)

Requirement most likely not met: "expected values come from the game's data or the decisions, not from what the code gives today", especially the count „0 z 9” and the order of the buttons. Check: a script read `MAPS` from `dist/browser/sim/data/maps.js` and listed each map with its region and `opensAfter` (`forestEdge:Las forest:Las<-forestEdge forestDeep:Las<-forest forestPack<-forestDeep forestDeep2<-forestDeep forestDeep3 forestDeep4 slope:Zbocze<-forestDeep forestLair<-forestPack forestRavine<-forestPack`) and counted the maps of region Las: 9; `forestDeep` opens three maps in the order forestPack, forestDeep2, slope; `forestPack` opens forestLair then forestRavine. This matches the task (To do 2: Zbocze opened by Las — głębiej, after Las — głębiej IV; To do 10: jar after matecznik, opened by wataha) and what the tests now expect. Exit code 0.

Mutation in the head: a button list without Zbocze, the counter at 8 and a missing „Napraw” cell are caught by the changed cases; the order of two buttons of one opener is caught by the new `forestPack` case; a pick of the resources that leaves the stone out before sending, or lists it first during a run on Zbocze, is caught by the two list cases. Not protected, left as it was: the item loop of the 801 test (`craft`, `tend`) has no case that builds a „Napraw — Tłuk” rule, because `ITEMS_LISTED` holds no club and the test file keeps that list written out; the editor's handling of `repair` items is checked by its other cases (`program-editor.test.mjs` item-target cases), not by this loop.

## Walkthrough

The change alters no behaviour a user sees in the running product: it changes five test files only.

## Reaches beyond the handoff

- Opened `src/browser/view/program-editor.ts` (`offeredResources`, `withActionItem`) to find why the case at 801 failed, and `src/browser/sim/data/maps.ts`, `resources.ts`, `foundations/decisions.md` (D-290, D-363, the entry of the bought branch „Naprawa”) to take expected values; the plan's *Read* named none of these. No decision of the handoff list was needed.

## Working copies

None made: the base was measured in the worktree itself, which was clean at `77ab16e1` (no commit of mine yet at the measure). Files in `.runs/executor-29/` (test outputs and the commit message) are in the ignored `.runs/` and left there.

## Unread material

- `guidelines/styleguide-browser-view.md` (2121 lines): not read; the slice changes test files only, and the part's styleguide governs the part's product files (the handoff names it in the plan's *Read*).
- `foundations/part_map.md`: read lines 1-32 (browser-view); the rest not read.
- `.runs/task-cycles/kamien-i-tluk/task-frozen.md` lines 30 and 38: read as copied word for word in the handoff, not opened in the file.
- `guidelines/coding.md` and `guidelines/testing.md`: read whole.
- `ui_check.md` and `walkthrough.md` of the method: not read (no screen or behaviour changed).

## Searches not found or unclear

- The slice's *Checks* give `npm test -- <file>`; the handoff forbids the full gate and says Node tests may be run "as the product's way gives". I used `node --test <file>`, equal to the wrapper's Node step minus its build step (which I ran once). Not unclear in effect; named here.
- The plan's Goal says the report of Slice 20 lists "two other cases that fail" in `program-editor.test.mjs`; I did not read that report and found the two by measure (801 and 1069), which together with 701 make the three the Goal's wording points to.
