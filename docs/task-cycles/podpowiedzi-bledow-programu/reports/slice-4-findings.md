## Important

### I1. The load refuses the mark that stays after „Zakończ”

- **Place:** `src/browser/sim/saved-game.ts:549-550`, `const ended = run !== null && mapRunEnded(run); if (outing !== null ? !held || !ended : held && !running) refuse();`
- **What is wrong:** an `outing` is admitted only while `run` is not null and has ended. After „Zakończ” `end` (`src/browser/sim/game.ts`) sets `run: null` and keeps the counts beside `countsProgram`. With no map run an entry is therefore refused whether `outing` is set (`!ended`) or null (`held && !running`): there is no document in which a mark stands after „Zakończ”.
- **Required:** the slice's Goal refuses `outing` only "during a map run or with no entry", and `outing` null "while there is no map run and an entry stands", so with `run` null and an entry the set `outing` is the one valid form; the Goal also names entries of "the program of `countsProgram` after it". The task's To do 5 and Q5 keep the mark as long as „Wykonano {n}×”, in the save.
- **Why it matters:** as soon as a later slice writes the mark, every save made after „Zakończ” with a mark is refused as `shape` at the next reload. The save then goes through the reader as damaged: loops and the marks are lost, and the player is told the save was damaged. It breaks the main purpose of the field.
- **Evidence:** `reports/review-slice-4-probe.mjs`. "headquarters, run null, mark with outing -> refused: shape"; "send + end, mark with outing -> refused: shape", with "send + end, no mark -> loads" as the control. No test holds the case: `saved-game.test.mjs` passes whole (85) with the present condition and also with `!held || running` in its place. The test "a game with no map run and no faults loads, and one with a fault and no map run is refused as shape" checks only `outing: null`, and the executor's choice 1 does not mention the case.
- **Fix:** refuse a set `outing` when `!held || running`; add a load test of a document with `run: null`, `countsProgram` set, a mark at 15 000 and its `outing`. The comment above `ruleFaults` stays right.

Contradiction: yes — task Q5 (settlement 3), D-305 ("The mark stands in the game state, so that a reload of the page keeps it, as long and beside the same program as the counts") and D-386 (the load admits every game state the game's functions make)

### I2. `outing` may disagree with the ended map run in the same document

- **Place:** `src/browser/sim/saved-game.ts:510-521` and `:547-550`
- **What is wrong:** while the ended map run still stands in the document, `outing` names the map and the character of that very run, but the load compares neither with `run.mapId` and `run.character.id`. An outing of another map, or of another character of the team, loads.
- **Why it matters:** D-213 makes the agreement of fields of one document, which reads no game data, part of its build: "a document whose fields disagree so is refused"; `guidelines/coding-saved-game.md`, "Odmowa zamiast wyjątku", repeats it. The file is a trust boundary and the exemplar of its kind. A document at odds with itself enters the game, and the later slices judge the mark by a map the run was not on. The harm reaches only the crafting player's own game, or hides a fault of the game that wrote it. The plan does not list this refusal, but the foundation requires it.
- **Evidence:** the probe: "ended run, outing of another map -> loads", "ended run, outing of another character -> loads".
- **Fix:** with a non-null run, refuse an `outing` whose map or character differs from the run's; with `run` null only the checks of the data and the team remain. One crafted case for each.

Contradiction: yes — D-213

### I3. An existing refusal test no longer tests its refusal

- **Place:** `tests/sim/saved-game.test.mjs:1233`, the crafted case "a discovery held without a map run"; its cause is the new entries of `DOCUMENT` in `tests/sim/saved-game-fixture.mjs:292-300`
- **What is wrong:** the case sets `run` and `ruleCounts` to null and leaves the discovery as the one fault. `DOCUMENT` now holds rule faults, so the document is refused for faults without counts, whatever the discovery check does.
- **Why it matters:** the check `discovery !== null` without a map run (`game()` in `saved-game.ts`) lost its protection at a trust boundary, silently; `guidelines/testing.md`, "Changing an existing test".
- **Evidence:** with `discovery !== null ||` removed from a copy of the built load, `saved-game.test.mjs` passes whole (85 pass, exit 0). The same crafted document with its faults cleared then loads, so the case would have failed on the base. A search of all 1958 crafted cases for documents whose untouched faults alone refuse them found only this one, besides the new "faults while the counts are null", where that is intended.
- **Fix:** clear `ruleFaults` in this case, as the other cases do.

Contradiction: no

### I4. `tests/sim/saved-game.test.mjs` does not stand as Prettier leaves it

- **Place:** `tests/sim/saved-game.test.mjs`, among others the wrongly indented `document.game.ruleFaults = …` at `:355` and in the marked completions, and the long lines of the new crafted cases and of the headquarters test
- **What is wrong:** `node node_modules/prettier/bin/prettier.cjs --check --no-config --no-editorconfig --ignore-path .gitignore tests/sim/saved-game.test.mjs` ends with 1. The base version of the file passes Prettier; the other six files of the range pass.
- **Why it matters:** the invariant test `prettier-source-format` fails, so CI on the request fails. The executor's report does not name it, and the slice's *Checks* do not run it.
- **Fix:** `prettier --write` on the file.

Contradiction: yes — D-32

