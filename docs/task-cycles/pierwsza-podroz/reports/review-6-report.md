PASS 442ee13835adcbb85c1005be8995b8eba8a28653

# Review — slice 6, range 095ad10f2..442ee1383

## Findings

Blocking: none (no Critical, no Important).

### Minor

1. **D-130, *Verification*, is now out of date** (`foundations/decisions.md`, D-130, about line 6486 at the head). It says "No invariant and no test checks the switch of the pace of a journey or where its pace is kept". The new test "the pace of journeys is saved with or without a journey, and a pace that is none of a journey is refused" (`tests/sim/saved-game-journey.test.mjs`, line `decision: D-130`) checks where the pace is kept. The sentence tells a reader that this part is unguarded. The executor named it (outside *Change*); the return step should correct it.
2. **`guidelines/coding-saved-game.md` does not name the new refusals** ("Odmowa zamiast wyjątku", about lines 109-121, and "Podróż po wczytaniu", about lines 400-415). The list of agreements between fields of one document lacks `farthest` against the character's tile, and the journey section says nothing of `farthest` or the marks (reasons, null `outing`). The code agrees with D-213 (the agreement reads no game data); only the description is incomplete.
3. **Comment wrapping** (`src/browser/sim/saved-game.ts`, comment over `journeyOf`). The inserted sentence left one comment line much longer than its neighbours. Polish only; Prettier does not wrap comments.

## Verification of the claims

- The load refuses a pace outside `BALANCE.journeyPaces`, a `farthest` that is no whole number from 0 or lies below `hexDistance(CAMP, at)`, a mark with another reason than `contradictory` or `covered`, a mark of a rule the counts lack, a waited time out of range or below 15 000 ms in an ended journey, and a non-null `outing`. Each has a refusal case in `saved-game-journey.test.mjs`, with expected values taken from the requirement, not computed by the code.
- The opposite risk, a refusal of a state the game makes (D-386), was probed with random acts on a journey (start, minutes, spans, real time, pace, death settlement, restart, end, edits, removal and reordering of rules, discard, save of the copy, program switch, creation and deletion, reset of programs and chest): 36 081 loads, 0 refusals, marks and `farthest` equal after each load; 10 634 states held marks, 6 286 a counting one, 7 324 an ended journey. The probe did not use player functions or a game that still discovers things. Probe: `reports/review-6-fuzz.mjs` (it imports `./wt/`, the removed worktree, so a rerun needs that path again).
- In the code, a journey's mark gets its reason from `ruleFaults` with `mapId: null`, which gives only the two condition reasons; a journey's `outing` stays null (`faultsAtRunEnd`); `farthest` is taken after every minute (`passMinutes`).
- The changed expectations of old tests (version 50 to 51, `farthest: 40` for the character moved to (40, -7), no counting mark in the hand-ended journey) follow from the requirement. No check was weakened.
- Walk: agreed, no screen changes in this range.
- Reserved choice: none taken.

## Declined to judge

- `saved-game.test.mjs` and the reader-of-older-versions tests at this head: announced for Slice 7, outside this slice. `carried-journey.test.mjs` passes.
- `saved-game-pieces` and `saved-game-spells` holding version 50: Slice 8.
- What the reader of older versions does with `journeyPace`: Slice 7.
- No upper bound on `farthest`: the task asks for none, and D-213 loads a well-formed state as it stands.
- The number 51 becoming 52 at the join with main: the plan's *Choices*.

## Checks

All in a detached worktree at 442ee1383, `LOOP2_INVARIANT_PROCESSES=2`, 54 GB free.

- `npm test -- tests/sim/<file>.test.mjs`, exit 0 for each: saved-game-journey 40, saved-game-dish 15, saved-game-fight 7, saved-game-camp 16, fault-marks 18, fault-marks-kept 18, outing 21, journey-run 21, journey-faults 7 (the slice's *Checks*).
- Same command, exit 0, for other importers of the changed fixtures: journey-size 2, furnace-walk 4, enchanted-piece 8, saved-game-extracted-here 2, saved-game-fed 15, saved-game-functions 20, saved-game-made-here 8, saved-game-meal 4, saved-game-waiting 7, carried-journey 11.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0.
- `npx prettier --check` and `npx eslint` on `src/browser/sim/saved-game.ts` and `tests/sim/saved-game-*.mjs`: exit 0.
- `node fuzz.mjs 1`: exit 0, as above.
- Not run: the full suite, `foundation_check.py`, mutation testing (not due for a slice), the browser (no screen change).
- No command ran over 15 minutes.

## Reach beyond the dispatch

- D-206, D-213, D-386, D-425, D-1475, each whole: what the load may refuse, what it must admit, the size exception, the reasons a journey gives.
- `journey.ts`, `fault-marks.ts`, `rule-faults.ts`, `outing.ts`, parts of `game.ts`, `programs.ts`, `reset-scope.ts`, `types.ts`: to find states the game makes that the new refusals could reject.
- Lines of `task.md` and `plan.md` found by search for `farthest`, D-130, the version and the marks.

No row of *Settlements to record* or *Foundation entries* lacked its words. The task worktree's HEAD differs from the given head, as the handoff says.

## Working copies

`.runs/review-6/` (detached worktree `wt` with a `node_modules` junction, logs, probe script) is removed, the junction first with `cmd /c rmdir`; the task worktree's `node_modules` is intact. The probe script is kept as `reports/review-6-fuzz.mjs`.

## Unread material

- `task.md` and `plan.md`: only the passages the handoff carries and the lines found by search, not whole.

## Searches not found or unclear

none
