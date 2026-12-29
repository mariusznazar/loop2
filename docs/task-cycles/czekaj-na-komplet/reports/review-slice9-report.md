PASS a75f4a3b538a53ddbc89931bfa96d24e0c2c5890

Review of slice 9, range e1c120f68..a75f4a3b5. No Critical or Important finding. 2 Minor, 0 out of scope.

## Findings

### Critical
none

### Important
none

### Minor

1. `guidelines/coding-saved-game.md:91-101` and `:296-298` — the guideline of the saved game does not say that an earning loop has two shapes.
   - What: the strict load now admits `run: null` with `waiting: { mapId, seed, sinceMs }` in place of the map run, only for a program with the switch and with no changed slots. The guideline names `waitForAll` and `waited` among the keys a document may leave out and never names `waiting`; its section on the map run after a load says the run of an earning loop "wraca trwający, bo dokument z zakończonym przebiegiem pętli to `shape`" and says nothing of a loop with no run.
   - Why: the paragraph reads as the full list of what may be absent ("każdy klucz obecny i żaden obcy (nieobowiązkowe są tylko ...)"), so a reader would take a loop without a run for a badly formed document. No later slice of the plan lists this file in its *Change* for this.
   - Evidence: `src/browser/sim/saved-game.ts` `earningLoop` and `loopWait`; the executor's report names the same gap.

2. `foundations/decisions.md`, D-241, *Verification* — "No invariant and no test checks an earning loop that waits in the game state." is no longer true.
   - What: `tests/sim/saved-game-waiting.test.mjs` checks it (a waiting loop survives a save and a load; a loop with neither run nor wait, and one with both, are refused) and one of its tests names D-241 in a `decision:` line.
   - Why: the entry tells a later reviewer that nothing holds this part. A correction for the return step.

## Trust boundary (crafted input), checked

- `run` missing is refused by `own`; `run: null` needs exactly the eight keys; a running loop with `waiting` is refused as a foreign key.
- `waiting`: exact keys; `mapId` an own key of the maps data and completed by that character; `seed` uint32; `sinceMs` a safe integer. The switch is required in the loop's program; `completed < runNumber` and the record rules hold as for a run.
- `waited`: exact keys; minutes from 1 up to the line's; `missing` null or a trip list (own items, each once, whole numbers from 1); a line of 0 minutes cannot carry it.
- The changed-slots rule `loops[id]?.run == null` refuses changed slots for no loop and for a waiting loop. The game produces no such state: a start clears the slots, `teamAtRunEnd` clears them at every end, and `acted` marks them only against a run going on (`gear.ts`).
- States the game itself makes load: a random probe of 12 000 saved states of three characters (starts, stops, passing, catch-ups, gear acts, chest changes, taking practice, closing the report) gave 0 refusals and 0 differences, with waiting loops and lines with `waited` among them. The probe made no death of a character; the death paths were judged from the code only.

## The kept document of version 38

`DOCUMENT_OF_38` is deeply equal to `DOCUMENT` of `tests/sim/saved-game-fixture.mjs` at e1c120f68 (compared by a script). The changed existing tests change the version number, the lists of refused versions and the lantern pieces of documents from version 38 on; no assertion is weakened.

## Declined to judge

- `readableWait` (`src/browser/sim/carried-closing.ts:85`) wants `sinceMs` of 0 or more while the strict load takes any safe integer: it is slice 8's code, outside this range; it matters only for a current-version document that is refused for another reason and holds a moment before 1970.
- The sentence above the team for a loop that waited, and the save when a loop sets off: slice 19 by the plan.

## Checks

- `npm run build`: exit 0.
- `node --test --test-concurrency=2` on the 13 test files of the slice's *Checks* plus `saved-game-pieces` and `saved-game-spells`: exit 0, 352 of 352 (about 5 minutes).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npx eslint` on `saved-game.ts` and the two new test files: exit 0. `npx prettier --check` on every file of the range: exit 0.
- `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`: OK, 2 tests (run directly, not through the shared queue; about 20 s).
- Probes by script: the comparison of the version 38 document and the random save-and-load probe above.
- `handoff_rows_check.py`: ran in the same command as other reads and printed no missing row.
- Not run: the full suite and `npm test` (forbidden by the handoff); Stryker (the review of the whole change); the executor's mutations of the code were not repeated.
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/loop.ts`, `gear.ts`, `resurrection.ts`, `waiting-loop.ts`, `carried-closing.ts`: to learn whether the game can make a state the new checks refuse.
- `tests/sim/carried-fields.test.mjs`, `saved-game-documents.mjs`: what the fields test walks.
- `plan.md`, searched for slice headings and the guideline's name: whether a later slice takes finding 1.

## Working copies

`.runs/review-slice9/` in the worktree held two detached worktrees (`wt` at a75f4a3b5, `base` at e1c120f68), probe scripts and logs. The worktrees were removed with `git worktree remove --force` and pruned (`wt` could not build without its own `node_modules`, so build and tests ran in the reviewed worktree, which only rewrote the ignored `dist/`). The whole directory was then removed. The reviewed worktree's index, branch and tracked files are unchanged.

## Unread material

none

## Searches not found or unclear

none
