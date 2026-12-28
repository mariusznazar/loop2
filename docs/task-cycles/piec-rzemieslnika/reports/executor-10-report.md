# Report: executor of slice 10

**Status:** done with concerns

The concerns are two foundation entries whose *Verification* no longer describes the tests (below, *Other places that state what changed*). No fault was found in the declaration, so no file of the data was changed.

## Commits and files

Commit 58b6e0fd3c582c2ad860e6a380163e736940e706, `test: :white_check_mark: hold the declared actions and conditions of the furnace`, on base 52b8a13e.

| File | Added | Removed |
|---|---|---|
| `tests/sim/condition-directions.test.mjs` | 33 | 0 |
| `tests/sim/data.test.mjs` | 138 | 2 |
| `tests/sim/former-names.test.mjs` | 7 | 0 |
| `tests/sim/furnace-conditions.test.mjs` (new) | 85 | 0 |
| `tests/sim/program-closed-lists.test.mjs` | 21 | 5 |
| `tests/sim/rule-conditions.test.mjs` | 6 | 0 |
| `tests/sim/rule-pick-data.test.mjs` | 7 | 1 |

## Checks

- `npm test -- tests/sim/data.test.mjs` exit 0
- `npm test -- tests/sim/former-names.test.mjs` exit 0
- `npm test -- tests/sim/program-closed-lists.test.mjs` exit 0
- `npm test -- tests/sim/rule-pick-data.test.mjs` exit 0
- `npm test -- tests/sim/condition-directions.test.mjs` exit 0
- `npm test -- tests/sim/rule-conditions.test.mjs` exit 0
- `npm test -- tests/sim/furnace-conditions.test.mjs` exit 0
- `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors
- `npx eslint` on the seven test files, exit 0

Invariant `program-closed-lists`, seen failing: with the file as on the base put back for one run, `npm test -- tests/sim/program-closed-lists.test.mjs` exit 1 (the tripwire: the data list seven kinds the file did not write out); passing run above, exit 0.

Base result of the tests left failing by slice 9: before any edit, `node --test --test-concurrency=2` over the six existing files, after `npm run build`, gave 182 pass and 11 fail, in `data.test.mjs`, `former-names.test.mjs`, `program-closed-lists.test.mjs` and `rule-pick-data.test.mjs`. The code under test was that of the base. Slice 9 also announced `condition-directions.test.mjs` and `rule-conditions.test.mjs` as left failing; neither failed, and both got new cases.

Not run: the full gate (not mine to run).

## Own-work check

Requirement most likely not met: „Czas palenia pieca” reads 0 for a cold furnace and for a map without one, and „Piec tutaj” reads the character's tile. The code already had this behaviour, so the new tests passed at first run. I broke `src/browser/sim/program.ts` for one run (`?? 0` to `?? 100`; „Piec tutaj” without the comparison of tiles): `npm test -- tests/sim/furnace-conditions.test.mjs` exit 1 (2 of 3 cases failed), `tests/sim/condition-directions.test.mjs` 1 of 18 failed. The file was restored with `git checkout` and the passing runs above followed.

## Walk

The slice changes tests only and alters nothing a user sees.

## Choices

- „Rozdmuchaj — piec” and „Przekuj” are expected to carry the event of the first lighting, as the plan's slice 9 gives until slice 13 declares `furnaceWork`. D-998 says they come with the tree, so no `decision:` line in the tests quotes that sentence, only its second one. Slice 13 has to move the two expectations in `data.test.mjs` (the test of the five actions and the rows of `ROWS`), and the list of actions that no skill grows gains the five and then loses four.
- The list of actions no skill grows (`data.test.mjs`, "the character skills grow the listed pairs") now holds the five furnace actions, until slice 13. Rejected: leaving it failing, since the slice's check holds the file. Cost if wrong: slice 13 edits the list, and its *Change* holds the file.
- The D-290 sentence on the places of the furnace's actions and conditions now has a `decision:` line on the group test, which compares the actions in order. Rejected: no line. Cost if wrong: one comment line to remove.
- The invariant test `program-closed-lists` changed: seven kinds added to its written lists, to the valid program (`feedFurnace` with the stick, `reforge` with the sword) and the two conditions to the program of groups (12 to 14 groups). No assertion weakened.
- The title in `rule-pick-data.test.mjs` went from "twenty-six" to "twenty-eight" actions with a question.
- Both directions of the two conditions stand in `condition-directions.test.mjs`, beside those of the campfire; what they read (any tile, cold, embers, no furnace) stands in the new `furnace-conditions.test.mjs`.

## Reaches beyond the dispatch

- `docs/task-cycles/piec-rzemieslnika/plan.md`: a search for `furnaceWork`, `furnaceLit` and `treeDiscovered`, then lines 100-140 (slices 6 to 9) and the *Goal* and *Change* of slice 13. Why: the data give `furnaceLit` to two actions that D-998 puts with the tree, and my section did not say which holds.
- `git show 7f06a890` on the data, `program.ts`, `program-check.ts`, `rule-conditions.ts` and `types.ts`: what slice 9 declared.
- `foundations/invariants.md`, entry `program-closed-lists`; `tests/sim/furnace.test.mjs` (lines 1-60): how a test composes a map with a furnace.

## Other places that state what changed

Searched: `git grep` for "twenty-six actions", "twelve condition", "groups of twelve", "twelve groups" outside `.the-way`; found only in the two test files of my *Change*, both changed. Read the entries D-290, D-988 and D-998.

Named, not changed (outside my *Change*):

- `foundations/decisions.md`, D-290, *Verification*: "No invariant and no test checks ... the places of the actions and the conditions of a furnace". `tests/sim/data.test.mjs` now holds the order of their keys in the data.
- `foundations/decisions.md`, D-998, *Verification*: "No invariant and no test checks any part of this decision". `tests/sim/data.test.mjs` now holds its second sentence, and `tests/sim/furnace-discovery.test.mjs` (slice 6) already carried a line of D-998.

Repeat: `tests/sim/furnace-conditions.test.mjs` composes a map with a furnace (`withFurnace`, `furnaceAt`) and starts a run on it as `tests/sim/furnace.test.mjs` lines 18-29 does. It differs: no cold body, no burning helper of that file. Merging needs a shared fixture and a change of `furnace.test.mjs`, outside my *Change*; named only.

## Working copies

`.runs/executor-10/` held one edit script; the script and the directory were removed. The base version of `program-closed-lists.test.mjs` stood for one run at its own path and was restored with `git checkout`.

## Unread material

- `tests/sim/data.test.mjs`: read lines 740-1260 and 2320-2710 (the *Read* ranges), lines 27-38 and 1963-2180; the rest not read, although I changed the file (2954 lines; changes made by exact replacement).
- Changed files read in part: `tests/sim/former-names.test.mjs` (lines 30-200 and 290-330), `tests/sim/program-closed-lists.test.mjs` (lines 1-70, 108-480 and 610-720), `tests/sim/rule-conditions.test.mjs` (lines 1-200 and 300-345).

**Searches not found or unclear:** none
