PASS fd851157123d7333b5061bce0ecf38ee8aeb7c22

Review of slice 22, range `50d7ca37..fd851157` (one commit, two test files, no product source).

## Findings

### Critical

none

### Important

none

### Minor

1. `tests/sim/carried-decisions.test.mjs:310-321` — the title says the player „keeps every other condition”, while the body checks only `always` and `healthBelow`; the lists in `KNOWN_BEFORE` hold no other. The slice asks that every other known condition stays known. Evidence: with the reader changed to drop `emptyPlace` from the Understanding, this file still passes (9 of 9). The gap is one of this file, not of the suite: the same fault fails `tests/sim/carried-versions.test.mjs`, and dropping `campfireLeftBelow`, which that file does not notice, fails the 6 pick tests here. Comparing the whole carried list for all 13 conditions of version 33 would make the title true.
2. Beyond the slice's *Change*, out of scope: `foundations/decisions.md:4643` (D-549, *Verification*) says "No invariant and no test checks a successor with a direction". `tests/sim/carried-programs.test.mjs` ("a condition whose successor names a direction …") and now `carried-decisions.test.mjs` check it. The binding sentences are right; only the statement of what is unchecked is stale. The author's report names it too. It should be corrected in the change before the request.

## Declined to judge

- The words of a refused direction in a gone part („Zapas poniżej 4 szt. · Patyk” for `opposite: false` on `itemAtLeast`): settled and tested by an earlier slice, and no version wrote such a value.

## What was checked

- **Expected picks against the old meaning.** `conditionHolds` at the base `a4ce2d94` was read, and the slice's test file was run in a worktree of that base, against the base's own build (only the import path of the document changed). All 6 pick tests pass there with the same expected values, so the expectations are those of version 33 and not of the new code. This is the optional confirmation the author did not make.
- **The tests of what the player knows seen failing.** The author had not seen them fail. On the base 2 of the 3 fail („Mam co najmniej” alone; both), as they should.
- **Faults put into the build of a worktree of the head**, `carried-decisions.test.mjs` run on each (control: exit 0, 9 pass):

  | Fault | Result |
  | --- | --- |
  | `opposite: true` left out of the `itemAtLeast` row | exit 1, 6 fail |
  | the `itemAtLeast` row removed | exit 1, 8 fail |
  | `itemBelow` holding at the number | exit 1, 6 fail |
  | `awayFromCampfire` inverted | exit 1, 6 fail |
  | the connectives swapped | exit 1, 2 fail (the bracket) |
  | a group's condition carried as `always` | exit 1, 2 fail (the group) |
  | the known list not made unique | exit 1, 7 fail |
  | `campfireLeftBelow` dropped from the known list | exit 1, 6 fail |
  | `emptyPlace` dropped from the known list | exit 0 (finding 1); `carried-versions` exit 1 |

- **Trust boundary.** The range changes no reader code. 17 crafted conditions were put into the document of version 33 with the game's real table of former names: `opposite` of `true`, `false`, `null`, text and an object; the values 0, -1, 1e308, text and `null`; no fields; `__proto__` and `constructor` as item and as kind; an own `__proto__` key; and junk in the known list. None threw, and the load accepts every carried game.
- **Changed expectations of `carried-versions.test.mjs`.** They follow from D-549 and the task's point 8. The comparison stays an equality of the held list with `itemAtLeast` read as `itemBelow` once, and the identifier test gained the exact answer of the former name. No assertion is weakened. No test carrying an `invariant:` line changed, and no kept document changed.
- **Both ways of going on.** The manual run and the earning loop each start after the carrying with the carried program, and the pick is read after a real minute of each. The fight pick comes from `chooseCombatRule`, the function a fight calls, with health given by hand; the author says so, and 49 against 50 checks the boundary.
- **The author's own-work check** fits the weakest point and was reproduced (first row of the table). "No walk due" agrees with a change of tests alone.
- No code made for a test, no reserved choice, no screenshot in the range.

The document the test makes completes `forestDeep` while the document's own run on a map goes on, and the strict load of version 33 refuses it as `shape`; the reader, which is what the test is on, carries it with nothing lost. This does not touch the picks.

## Checks run

All through `python ../../heavy/heavy.py --`, but the format and lint checks and the probe of crafted input.

| Command | Exit |
| --- | --- |
| `npm test -- tests/sim/carried-decisions.test.mjs` | 0 |
| `npm test -- tests/sim/carried-versions.test.mjs` | 0 |
| `npm test -- tests/sim/carried-fields.test.mjs` | 0 |
| `npm test -- tests/sim/carried-programs.test.mjs` | 0 |
| `npm test -- tests/sim/carried-combat-set.test.mjs` | 0 |
| `npm test -- tests/view/page-carried-save.test.mjs` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `prettier --check` and `eslint` on the two files | 0 |

The worktrees of the base and of the head were compiled with `tsc -p tsconfig.browser.json` from the reviewed worktree's `node_modules`, since `scripts/build.mjs` looks for its own. No check ran longer than 15 minutes. Not run: the full suite, which is CI's.

## Reach beyond the dispatch

- `src/browser/sim/program.ts` at the head and at `a4ce2d94`, the conditions: the old and the new meaning.
- `src/browser/sim/data/conditions.ts`, parts of `game.ts`, `loop.ts` and `saved-game.ts`: how the test drives the runs, and why the strict load refuses the made document.
- `tests/sim/carried-programs.test.mjs`, `carried-document-33.mjs` in part: what already holds the direction of a successor.

## Working copies

`.runs/review-slice-22/base` (worktree of `a4ce2d94`), `.runs/review-slice-22/head` (worktree of `fd851157`) and the probe scripts in `.runs/review-slice-22/`; all removed, `git worktree prune` run.

## Unread material

none

## Searches not found or unclear

none
