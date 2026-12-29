PASS 6181eb81dfbc7b116d76e0bfabb118c2c678709b

Range read: `git diff 5bf7a58e5...6181eb81d` (84 files). No blocking finding.

## Findings

### Critical

None.

### Important

None.

### Minor

1. `src/browser/run-screen.css:1062` (a file the change did not touch): the comment above `.frame-warming` says the frame stands in `chill-zone` "while nothing warms the character and the map is colder than its body". That is the rule D-509 had before this change; it now says the map cools the body (D-58), and on a map of 20 to 37 °C the two differ. The code is right, the comment is not. Within the task, *To do* 7. The same leftover stands in the test comment `tests/view/body-row-cells.test.mjs:443-444` ("bluish away from fire on Las, colder than the body"). Evidence: `git grep -niE 'colder than'`.
2. `src/browser/sim/data/maps.ts:510`: a comment line of about 170 characters after the edit, not wrapped as the lines beside it. `src/browser/sim/data/map-rows-furnace.ts`, the comment above `slopeForge`, breaks after "Sticks" in mid-line. The header of `tests/sim/dish-effect.test.mjs` has such a line too. Form alone.
3. `tests/sim/catch-up.test.mjs:45`: the constant `FOREST` now holds `mapId: "forestEdge"`, so its name says another map than its value. A reader of the file takes its loops for loops of Las.
4. `src/browser/view/body-row.ts:447`: the explanation of temperature shows as many decimals as the rule gives, such as „0,02604 °C na minutę” on Las (screenshot `forest.png`) and up to six with clothing, where it showed three before. The number is true and D-450 asks for the numbers of the game's data, so no entry is broken; it reads worse than before. The author names it as left. A rounding is a choice of the human, not a fix this review asks for.

### Out of the task's scope

- `src/browser/sim/data/balance.ts`, the comment above `insulationCap`: names clothing, armour and a warm meal and leaves out the brew, which D-58 puts under the same cap. It comes from main (the cook's dishes), not from this change. Minor.

## What was checked against the task

- *To do* 1: `mapCooling` in `src/browser/sim/body.ts` gives 0.0004·d + 0.00004·d², d the degrees below `coolsBelow` 20, and 0 from 20 °C up; the three numbers stand in `data/balance.ts`; `bodyMinute`, `minutesUntilChilled` and the explanation all read this one function.
- *To do* 2 to 4: each map's temperature equals the table or lies in the bounds of point 4. Off the table: Pustkowie −21, Pustkowie II and III −22. Other tuned numbers: sticks of Las — głębiej 0.6, wolves of wyręb and wataha II and III, streaks of Pustkowie II and III, sticks of kuźnia 0.3; each solving text says the new number.
- *To do* 5: the snow tests hold falling and lying snow for each map of the data, and a new kind of place counts as snowy until it is listed. The styleguide has the same bound.
- *To do* 6 to 8: przełęcz II says −19 °C; the frame of the temperature cell reads `mapCooling`; the trial maps and `balance/overlays/example.json` still cool.
- Merge `a10fc217f`: both sides are kept in D-58 and D-387, and `body-row.ts` gives the working dish to the share taken away and `mapCooling(map)` to the cooling. Reckoned by hand for Zbocze — grań III with the brew: 0.12444 × 0.75 = 0.09333 °C a minute, 21 minutes, as `ridge-brew.png` shows. The cap of 70 % holds with the brew (`dish-effect.test.mjs`, `body-row-dish.test.mjs`). `6181eb81d` has no conflict resolution.
- Measurement: 42 maps, every one "yes" in `Can be solved` and `Harder than the opener`; Zbocze — grań III 93.4 %, 85.4 % before. After the merge `a10fc217f` the only change in `src` is a comment of `map-defs.ts`, so the measurement stands for this head. The acceptance criteria on the pull request's description stay open; they are the orchestrator's step.
- Saved games and remembered judgings: no shape changed, D-206 asks for no new version, and D-441 ties a judging to program, character and form, not to the maps' data. A judging remembered from before therefore still shows its old result, as after any earlier change of balance.

**Changed invariant tests:** none loosened. The tests that hold `minute-span-split`, `exploring-reveal` and `simulation-randomness` changed: spans of 240 game minutes became 235 and the death and first-chill minutes on Las became 239 and 77, by the new rule. `judging.test.mjs` skips seeds by `defeatedAttacks > 0` in place of index 10, and still asserts that a seed that died in a fight was checked.

**Declined to judge:** whether each temperature fits its place and whether the margin of Zbocze — grań III is enough; both are the human's by the task. How the tuned maps feel in play.

**Parts neither checked nor named:** none

## Checks

**Checks the product gives this review:**
- mutation testing of the changed simulation code (`guidelines/testing.md`): run, 9 mutants, 9 killed;
- `foundation_check.py` and `check_instructions.py`: run;
- the test of function and file size: run;
- the balance measurement: not run again, by the handoff; its report was read;
- the full gate `npm test`: not run, by the human's rule; CI on the pull request runs it.

| Check | Command | Result |
|---|---|---|
| Head | `git rev-parse HEAD` | 6181eb81d, exit 0 |
| Pin of the-way | `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | both 9614d4fd |
| Instructions | `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn, exit 0 |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0 errors, exit 0 |
| Sizes | `python -B .the-way/task-cycle/change_file_sizes.py 5bf7a58e5 6181eb81d` | +137 lines, exit 0 |
| Install and build in the copy | `npm ci`, `npm run build` | exit 0, exit 0 |
| Focused tests | `node --test --test-concurrency=2` on 19 files of cooling, body, maps, body row, snow | 388 pass, 0 fail, exit 0 |
| Every test file the change touches | `node --test --test-concurrency=2 $(git diff --name-only 5bf7a58e5...6181eb81d -- 'tests/*.test.mjs')` | 1223 pass, 0 fail, exit 0 |
| Function and file size | `python -B -m unittest tests/quality/test_function_and_file_size.py` | 2 tests OK, exit 0 |
| Mutation | `node node_modules/@stryker-mutator/core/bin/stryker.js run --concurrency 2 --mutate "src/browser/sim/body.ts:116-123,src/browser/sim/body.ts:156-161" --testFiles "tests/sim/cooling.test.mjs,tests/sim/body.test.mjs,tests/sim/map-card.test.mjs,tests/sim/dish-effect.test.mjs"` | 9 of 9 killed, exit 0 |

The installs, builds and tests went through the shared queue `heavy.py` with 5 GB kept free. No check took more than 15 minutes. The browser was not opened; the author's two screenshots were read.

**Reaches beyond the dispatch:** none

**Working copies:** a worktree at `.runs\review-whole\head`, removed with `git worktree remove --force` and `git worktree prune`; the directory `.runs\review-whole` with its logs is removed too.

**Unread material:** 9 decisions were read whole (D-333, D-388, D-398, D-448, D-449, D-464, D-509, D-1023, D-1029), D-58, D-387 and D-441 nearly whole, and the rest of the index by its binding text or heading. D-314, D-372, D-438, D-142 and D-620 were read by their binding text and, where changed, their diff. `guidelines/coding-balance-instrument.md` was not read: no file of its kind changed. `progression-runs.md` was read by its headings and the rows of the tuned maps of Las.

**Searches not found or unclear:** none

## Completed reading

Read from `6181eb81d`, read-only: the remaining parts of D-58, D-387 and D-441, so the three are now read whole and "nearly whole" under *Unread material* no longer holds for them. The count of decisions read whole is 12.

The rationale and the rejected ways of D-58 and D-387 were also compared, sentence by sentence, between each parent of the merge `a10fc217f` and the head:

- against main (`a10fc217f^2`): the head keeps main's sentences on the brew and on a body with a working dish; it changes only the sentences on the cooling, as the task asks, and adds the reasons and rejected ways of the new rule;
- against the task's side (`a10fc217f^1`): the head only adds main's sentences on the brew and the dish.

Nothing was lost or doubled. The numbers in the rejected ways of D-387 were reckoned again: 235, 83, 43 and 21 minutes for 0.0005 and 0.000035, and Las at −1 °C cooling 0.076 against 0.024 °C a minute under the old rule. Both are right. D-441 confirms what the report says of remembered judgings.

**Findings:** none. The verdict stands: PASS.
