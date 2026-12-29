PASS 8efc3ff6e6520ab83c9ccc99abf8a94f56edc63f

# Review of the return step `f55013912..8efc3ff6e`

One commit, one sentence of `guidelines/coding-saved-game.md`. No blocking finding. No file under `src/` differs from `fe91478d3`.

## Findings

Critical: none. Important: none.

**Minor, R-1.** `guidelines/coding-saved-game.md:186-187`: "czy jej wiersz nie podaje minut" is looser than the code. `movesCharacter` (`src/browser/sim/action-kinds.ts:46`) asks whether `minutes` is `null`. Four rows (`chip`, `split`, `eat`, `craft`) also give no number of minutes, only `{ fromTarget: … }`, and they move nobody. A reader could take them for moves, or could take the field for one a row may leave out, while every row has it. "czy `minutes` w jej wierszu to `null`" would be exact. Nothing goes wrong in the game: the types and the code decide, and the sentence gives the reader the right result (`stepTo`) beside it.

## What was checked

- **The sentence against the code.** The new source of the answer is named rightly: `currentActivity` in `saved-game.ts` calls `movesCharacter`, which reads the row in `ACTIONS`. 15 rows hold `null`, 11 of them are actions of combat, and the 4 left are `wander`, `walkTo`, `walkToCampfire`, `walkToFurnace`, the same four the removed list `MOVES` held. An action of combat is refused as an activity with a tile and without one, so "tylko taka ma w zapisie kafelek `stepTo`" holds.
- **The place.** The paragraph lists what the load reads from the game's data, and a later paragraph sends a document that a change of these data makes disagree to the refusal `shape` and the reader. The probe shows the same: with minutes given to the row of `wander`, a saved game made during that move is refused with `shape`. So the added sentence was needed, and the later paragraph now covers it.
- **D-213.** The load refuses the same documents as before with today's data. The sentence brings no new refusal and does not contradict the decision. The part of the guideline on fields that agree without game data speaks of the distance of the step alone, which still reads none.
- **Trust boundary, crafted input.** A move without `stepTo`, another action or a wait with one, an action of combat either way, a tile off the map, and as the kind `toString`, `__proto__`, `constructor`, an empty string, `null`, a number, an object and a list: each gives `shape`, none throws.
- **Entries the change writes.** D-1070, `new-mechanic-entries`, `content-identifiers` and the row of the part map stand as the review of the fix passed them; this commit changes none. Rows 1, 2 and 3 of *Settlements to record* each have their place, as the author's report gives them.
- **Other places that state what changed.** I repeated the search over the tracked files outside `.the-way` by the names of the changed functions, tables and files, `stepTo`, and the words for a new action, condition and mechanic. I found no further stale place.
- **Template of guidelines.** The sentence stands inside a rule, in Polish, with the code name in backticks, and adds no rule, reference or reserved choice.
- **Author's walk.** No behaviour a user sees changed; that judgment agrees with the diff.

## Declined to judge

- The sentence on `resourceTargets` in `guidelines/coding-simulation-module.md` (N-1 of the review of the fix): outside this range, already on the request's list.

## Checks

- `node review-return-probe.mjs` (beside this report, run from the root of the worktree): exit 0, results above.
- `node --test --test-concurrency=2 tests/sim/saved-game-moves.test.mjs tests/sim/saved-game.test.mjs`: exit 0, 101 pass, 0 fail.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `npx prettier --check guidelines/coding-saved-game.md`: exit 0.
- Not run: `npm test` (the handoff excludes the full gate); `test_new_mechanic_entries.py`, since nothing it reads changed in this range.
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch

The handoff names no guideline or entry, so I chose these:

- `guidelines/coding-saved-game.md`, whole: the changed file; the templates of guidelines and of coding guidelines, whole: a guideline changed.
- `saved-game.ts` (the activity), `action-kinds.ts`, `activity-start.ts`, the minutes of `data/actions.ts`: the code the sentence speaks of.
- D-213, D-443, D-1070 and the invariants `save-version`, `new-mechanic-entries`, `content-identifiers`: entries the sentence or the change rests on.
- `review-fix-report.md` and `cycle.md`: what the earlier review had settled.

## Working copies

`.runs/review-return/` held only the probe; it was moved beside this report and the directory removed. No worktree was made. The tests and the probe read the `dist/` already built in the worktree.

## Unread material

- The Decisions D-18, D-393, D-992, D-1004, D-1016, D-1026, D-1040, which the author's report calls matching: read in part or whole, but not compared anew with the code, since this commit changes neither them nor the code.

## Searches not found or unclear

none
