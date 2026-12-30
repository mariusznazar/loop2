FAIL 291b9231398400ede58a66c42a18cb0f888191d2

# Review of slice 9, range 7fcd024a0..291b92313

One blocking finding, in a test. No fault found in the product code of the range.

## Important

### I-1. The loop case lays those fed on a map the loop does not run on

- **Place:** `tests/sim/feed.test.mjs:280-297`, "a loop on a map with those fed reveals nothing".
- **What is wrong:** `fedTest` lays `fed` on `MAPS.forest`, but the case starts the loop on `forestEdge`. The map run of the loop holds no one fed.
- **Why it matters:** the slice's *Goal* requires test-first that none of the three discoveries of the first minute happens in a loop. This case runs a loop on an ordinary map, so it cannot fail for anything that concerns those fed. A loop that brought „Idź — wędrowcy”, „Nakarm” and „Sytość wędrowców” on a map with those fed would pass it.
- **Evidence:** probe `reports/review-9-probe-loop.mjs` (run from the worktree root after `npm run build`). Output:
  - `fed laid on forest: loop map forestEdge, minute 2, fed null, understanding unchanged true`
  - `fed laid on forestEdge: loop map forestEdge, minute 2, fed [{"satiety":98.8,...},{"satiety":98.8,...}], understanding unchanged true`
- The second line shows that the behaviour itself holds, and that laying those fed on `forestEdge` in this case (`withLaidMap("forestEdge", ...)`) is enough. A precondition such as `assert.ok(passed.loops[1].run.fed)` would keep it from going hollow again.

## Minor

### M-1. A case that passed on the base fails now, and no slice is named for it

`tests/sim/rule-pick-data.test.mjs:80`: its hand list of questions lacks `feed: "Czym nakarmić?"` and its name says thirty. Run here: it fails on exactly that key. The action the *Goal* asks for is the cause, the file is outside *Change*, and the file is already announced as failing until slice 10 for other cases. The orchestrator has to make sure a slice repairs this case too. The executor reported it.

### M-2. *Verification* of three entries now says no test checks what the new tests check

- D-1091 and D-1093 say "No invariant and no test checks any part of this decision". `tests/sim/feed.test.mjs` holds cases marked `decision: D-1091` and `decision: D-1093`.
- D-380 says no test checks the order of the reasons of „Nakarm”, and the case "„nie ma tu wędrowców” is named before the missing portion" does.
- D-363 lists "the price of „Nakarm”" as unchecked, and the case "the price of „Nakarm” is one piece of its food" checks the price data (not what the panel draws).

The range does not write these entries. Correct them where the cycle corrects the foundation (the return step).

## Checked and found sound

- **Trust boundary** (`program-check.ts`): `feed` goes through `checkTarget`, which admits only items with the property `food`, so a saved program or a saved activity with a non-food or unknown item is refused. `saved-game.ts` reads the current activity through the same `checkAction`, and `matches` refuses extra keys. So `ITEMS[item].food!` in `fedPortion` is not reachable with a crafted item. On a map without those fed, the landing returns the state unchanged. A camp program with `feed` is refused (tested).
- **Portion:** chosen at the end, ties to the first in the data, cap 100, no branch bonus (`skillBonus` is not used), dish replaced or kept as for a character, portion kept when an attack breaks the action.
- **`run.ts`:** the fallen `fed` is handed to the landing and counted once more after it, from `run.fedStreak` and `run.fed`, so the count is not raised twice and the portion is not overwritten. Outside *Change*, but needed by the requirement.
- **`cooking.ts`, `body.ts`:** `dishEaten` moved and `eatenBody` widened; no behaviour change for a character, no re-export, no import circle.
- **Data row** against the task: group, place after „Ugotuj w garnku”, 5 minutes, targets, plate, icon, noun, reasons and their order.

## Declined to judge

- `src/browser/sim/data/skills.ts` `eating.grownBy` lacks `feed`, so a portion does not grow „Jedzenie” (task, To do, item 4). Outside this slice's *Goal* and *Change*; my handoff does not show which slice holds it, and the orchestrator has to confirm that one does. It is a missed requirement of the whole change if none does.
- `src/browser/view/rule-picks.ts` (`TAKE_FROM_BACKPACK`), `src/browser/view/scene-gathering.ts` (`USES_BACKPACK`), the figure's place and movement in the scene, the icon `feed`: view files outside this slice (the icon and movement are announced for slices 14 and 18; the first two I did not find a slice for in what I was given).
- A chronicle entry saying who ate: not in this slice's *Goal*.
- `tests/view/scene-picture.test.mjs` and the other announced failures: announced by the plan.

## Checks

| Check | Result |
| --- | --- |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/sim/feed.test.mjs` | 19 pass, 0 fail |
| `node --test --test-concurrency=2` on actions, action-in-progress, dish-effect, camp-programs, fed, fed-condition, import-cycles | 102 pass, 0 fail |
| `node --test --test-name-pattern="actions that take a target" tests/sim/rule-pick-data.test.mjs` | 1 fail (M-1) |
| `PYTHONPATH=tests/invariants python -B -m unittest tests.invariants.test_new_mechanic_entries` | OK |
| `tests.quality.test_function_and_file_size` through the shared queue | exit 0, 2 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, the two announced D-466 quotations only |
| probe `reports/review-9-probe-loop.mjs` | output under I-1 |

Not run: `npm test`, the whole of `tests/sim` and `tests/view` (the rules of this computer), type check, ESLint and Prettier on their own (the executor's report claims exit 0; not repeated). The first failing run of the new test before the code was not repeated.

Walk: the executor's judgment that no behaviour a player sees changes agrees with the change, since no map of the data holds those fed.

## Reaches beyond the dispatch

- `tests/sim/laid-map.mjs`, `tests/sim/understanding-fixture.mjs`: to judge I-1.
- `saved-game.ts` (`action`, `activity`), `action-targets.ts` (`itemTargets`), `program-check.ts` (`checkTarget`): the trust boundary.
- `run.ts`, `revealing-events.ts`, `data/skills.ts`, search for `"eat"` and `"cookDish"` over sim, view and balance: callers and other places that list actions that use a piece.
- D-1091, D-1093, D-380, D-363, D-249, D-290, D-998, D-120, D-126 and the two invariants: by the ranges of the handoff. D-121 was not opened: the handoff's row for D-121 is carried by D-1093.

## Working copies

None made. `npm run build` wrote the ignored `dist/` of the reviewed worktree. The probe lies in `reports/`. No tracked file changed.

## Unread material

The guideline files were read whole. The diff and the executor's report were read whole. `foundations/part_map.md:37-56` was not opened. D-121 was not opened (above).

## Searches not found or unclear

Which slice adds `feed` to the growth of „Jedzenie” and to the two view tables: not shown by what I was given.
