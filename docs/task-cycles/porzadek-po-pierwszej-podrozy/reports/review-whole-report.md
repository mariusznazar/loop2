FAIL e2c6b258c017d7e753387c7d5549aad3e027cd11

# Review of the whole change (62b15e56e..e2c6b258c)

One blocking finding, three Minor, none out of scope.

## Critical

None.

## Important

### 1. An entry on the list of the journeys is not enough for what the journeys alone teach (blocking, in scope; slice 2, 55faecc80)

- **Place:** `src/browser/sim/journey-opening.ts:11-19` (the comment "An entry added here is learned and announced as this one is", and the list), with `newUnderstanding` in `src/browser/sim/understanding.ts:97-113`, which does not read the list.
- **What is wrong:** To do 3 asks: „Dopisanie czynności albo warunku do listy wystarcza, żeby gracz je poznał i żeby gra ogłosiła odkrycie.” An action or a condition that no event of the data reveals counts as known from the start of a new game. So an entry that only the journeys teach is known before any journey, and the solving of „Las — głębiej” does not announce it.
  - An action needs a second entry, the mark `notRevealedYet` in `data/actions.ts`. The comment does not say so.
  - A condition has no such mark at all (`ConditionDef` in `data/conditions.ts`), so adding it correctly is not possible without changing another rule.
- **Why it matters:** things only the journeys teach are what the list is for; its one entry today, „Idź — obóz”, is one. The next task of the plan is to add more. The list works alone only for entries that another event reveals too, and the new tests use only those („Idź”, „Zdrowie”), so they pass without showing the gap.
- **Evidence:** `reports/review-whole-probe-lesson.mjs`, run on the built head. With one such action and one such condition added to the list, a new game holds `[always, probeCondition]` and `[explore, probeAction]`, and the solving announces only `walkToCamp`.
- **Grade:** this is finding 2 of the slice review, which graded it Minor. I grade it as a missed requirement. No player is affected today, and `tests/sim/data.test.mjs` would stop such a condition; but that test stopping the addition also shows that the entry is not enough.
- **Possible fix:** let `newUnderstanding` leave out what `JOURNEY_LESSONS` names. The mark of „Idź — obóz” may then go. Add a test with a condition and an action that no event reveals. `journey-opening.ts` imports only `data/lands.ts` in running code, so I expect no import circle; `tests/sim/import-cycles.test.mjs` would tell.

## Minor

### 2. D-310 still says that no test checks the new reason

- **Place:** `foundations/decisions.md`, D-310, *Verification* ("or which of „nie ma go w odkrytym świecie” and „nie znasz jeszcze celu” a journey gives ...", with its pair of examples), and `tests/view/journey-picks.test.mjs`, the test "in a journey a cell with no resource to take on a revealed tile says whether the player knows one".
- **What is wrong:** the merged test does check it: four actions, „Tu leży”, both reasons, and „Zapas” unchanged. It carries no line `decision: D-310 "..."`. The two were written on parallel branches.
- **Fix:** add the line to the test, and take the unchecked part and its pair out of *Verification*. Both reports already leave this to the return step. Source: none of the slices alone; it comes from the merge of slice 3 and the foundation entries.

### 3. The comment above the list does not say what the data row needs

- **Place:** `src/browser/sim/journey-opening.ts:11-14`.
- **What is wrong:** as finding 1. It is listed apart only for the case that finding 1 is answered by a mark in the data and not by reading the list; then the comment has to name that mark. A fix that reads the list makes the comment true and closes this one. Slice 2.

### 4. A comment line is left unwrapped

- **Place:** `tests/view/journey-scene.test.mjs:2`.
- **What is wrong:** the changed line runs to about 115 characters while its neighbours are wrapped near 100. It is the same kind of remark that To do 7 cleans up elsewhere. Slice 1.

## The task, point by point

| Requirement | Result |
|---|---|
| To do 1, a fight of a journey in the scene | met: the fight code takes the run shown; `startsRun` is the one answer for a start; the new test shows the turns, the closer view and the places |
| To do 2, land and distance in one place | met, `map-landscape.ts` included since 050db239b; the other callers of `journeyTile` ask for resources of a tile |
| To do 3, the list of what the journeys teach | met for the solving, the older save, the reset and the end window; "adding is enough" is not met, finding 1 |
| To do 4, the list of lands in the data | met, no re-export |
| To do 5, the fields of an outing | met: `OUTING_FIELDS` is typed by the common keys of both types, and `withoutRun` has to name each one |
| To do 6, the reason in a journey | met: the same place in the order, greyed in the same cases, by the Understanding and not the archetype, maps unchanged |
| To do 7, six remarks | met, the texts of D-21 and D-164 as the task gives them |
| Settlements to record, row 1 | met in D-310; "other than „Wyczuj”" agrees with To do 6 and with the sentence of D-310 beside it |
| Shape and version 52 of the save | unchanged in the diff |
| Identical `sweep` | unverified here; the orchestrator's comparison |

The merged sides hold together: no file was changed by two slices, and the built head passes the tests named below.

**Trust boundary.** In `saved-game.ts` the changed check still refuses a farthest distance below the character's own. The world and the character's place are read and checked before it. The land drawn on the way comes from finite arithmetic and does not loop on the place. The slice review read 6274 hostile cases alike on base and head; that code has not changed since. `carried-save.ts` and `screen-address.ts` change only in the called function.

**Own-work checks and walks.** Slice 1 compared the same fight on a map and in a journey, and slice 3 read the map's reasons in the running game; both aim at the weak point of their slice. Their cases follow from the task and each unchecked case is named or gives a reason. Slice 2's check missed finding 1. No walk was taken over between slices.

**Tests.** Expected values are written by hand. The one changed expectation („Zbierz” in the „Wyczuj” test) has its cause in To do 6. No invariant test was changed. No code made for a test was found. No reserved choice, and no screenshot file in the range.

## Structure

- Growth: `map-recipe.ts` 66 to 93 lines, `journey-opening.ts` 27 to 53, `journey-tiles.ts` 194 to 214, `rule-picks.ts` 682 to 692, `outing.ts` 123 to 130. The others changed by 8 lines or fewer, or are tests.
- The test of the rule of size names no function or file over its threshold on the head, so the base was not run. No code was moved because of a threshold.
- No unused code left and no repeated code found.

## Declined to judge

- D-830 and D-835 say "a return to the screen of the map run" where a journey now behaves alike: the task changes neither decision.
- `reset-scope.ts:158-164` names the pause, the discovery and the carried time one by one: it ends an outing and does not swap one for the other, so To do 5 does not reach it.

## Parts neither checked nor named

none

## Checks the product gives this review

- Mutation testing of the changed rules of the simulation (`guidelines/testing.md`, "Mutation testing"): run, 2 min 41 s. 123 mutants, 112 detected, 10 survived, 1 with no coverage. None is a real gap; each is equivalent:
  - `outing.ts:15-19`, five: the value `true` is never read, only the names.
  - `map-recipe.ts:50-52`, three, and `:45`: an unknown name is filtered out by the data, or opens no journey.
  - `map-recipe.ts:40`: without the check the dish is `undefined` all the same.
  - `game.ts:870`: a map run does not use the farthest distance.
- Comparison of each changed expectation with its cause, and of each new test with the rules of the guide: done by reading, above.
- A look at the changed screen in a browser: not repeated by me; the walks of slices 1 and 3 are the evidence.

## Checks run

| Check | Result |
|---|---|
| `npm run build` in a worktree of the head | no error shown in its output |
| `python -B -m unittest tests/quality/test_function_and_file_size.py` | 2 tests, OK |
| `node --test --test-concurrency=2` on `tests/sim/journey-opening`, `tests/view/journey-picks`, `journey-scene`, `journey-terrain` (`.test.mjs`) | 42 of 42 pass |
| StrykerJS on the changed statements of seven files of `src/browser/sim/`, nine test files, `--concurrency 2` | exit 0 |
| `node tests/sim/probe-lesson.mjs` (kept as `reports/review-whole-probe-lesson.mjs`) | shows finding 1 |
| `python -B .the-way/instruction-files/check_instructions.py` in the reviewed worktree | exit 0, 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py 62b15e56e e2c6b258c` | the numbers above |
| Repeated searches: both reason texts, `journeyTile(`, `mapRun(`, `mapRunStarted`, `realMsCarry`, `openedBy`, the old names | no missed place |

Not run: `sweep` (the orchestrator's) and the full suite (the cycle's). The run on GitHub for d8d39a687 still had part 1 in progress when I last looked; parts 2 to 4 had passed. No run covers e2c6b258c itself yet.

No check ran longer than 15 minutes.

To repeat the probe: copy it into `tests/sim/` of a built tree and run it with `node` from the root of the tree.

## Reach beyond the dispatch

- `reports/review-slice-2-report.md` and the slice's two probes of saves and conditions: the evidence of the carried finding and of the trust boundary. The handoff names the probe of conditions; it does not name the other two.
- `data/actions.ts`, `data/conditions.ts`, `understanding.ts`, `tests/sim/data.test.mjs`: how an entry becomes known, for finding 1.
- The first lines of `reports/measurer-handoff.md`, opened by mistake; nothing in this report rests on it.

## Working copies

`.runs/review-whole/head`, a worktree of e2c6b258c with a junction to `node_modules`: removed, the junction first; the target is intact. The rest of `.runs/review-whole/` (the index, logs, excerpts): removed.

## Unread material

Eleven decisions of the index were read whole: D-21, D-118, D-130, D-164, D-289, D-310, D-830, D-1040, D-1471, D-1472 and D-1473. The index listed 102 decisions in full and 535 by heading.

- Decisions that bear on the change and were read only in the index: D-128, D-213, D-425, D-367, D-551, D-835.
- The last part of the list of headings outside the chosen sections was cut off in my reading and not run through.
- `guidelines/styleguide-browser-view.md`: not read whole. Read: the list of its rules, "States of shared controls", "Program editor and the editing of a rule", "The screen of a map run" and most of "Every value with its source".
- `guidelines/coding-content-data.md`: only its beginning; the output was cut.
- The invariants of the touched parts: their statements, cut at about 250 characters, not each entry whole. The glossary was not read.
- Read whole: `coding.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `coding-browser-module.md`, `testing.md` and `src/browser/AGENTS.md`.

## Searches not found or unclear

none
