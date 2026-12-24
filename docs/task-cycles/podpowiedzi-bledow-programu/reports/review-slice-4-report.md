FAIL 59e81cea07d889c6f8c0d74e7becd9e87b487ec0

# Review of slice 4, range 3167a475..59e81cea

## Critical

None. Nothing writes an entry yet, so no save of a player is refused by this commit alone.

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

## Minor

- **M1.** `src/browser/sim/types.ts:831`: the comment says a contradictory fault is where a rule "contradicts another rule". The task (To do 1) and D-305 say that the conditions of the rule and of its own rule group can never hold together. The author of the later slices reads this type.
- **M2.** `tests/sim/saved-game.test.mjs:610-643`: the new tests were put between the line `// invariant: save-version` and the test it stood over, "a document of another version is refused as version, whatever its game holds". That test, the direct refusal of the invariant, now has no such line, and the new test has it twice. `foundation_check.py` still passes, as other tests cite the invariant.
- **M3.** `tests/sim/saved-game.test.mjs:645-650`: the list of refused versions ends at 27, so the strict refusal of 28 is tested only at `:240` and that of 29, the version that has just stopped being current, nowhere. The comment "28 is the current version" was stale on the base and stays so, while the comment at `:238` was changed to 30.
- **M4.** `tests/sim/saved-game.test.mjs:342`: "these documents hold none, so they hold none" gives no reason. The comment in `saved-game-documents.mjs:27`, "an ended run keeps none here", reads as a rule, though an ended run may keep marks.

Counts: 4 blocking, 4 Minor, 0 out of scope.

## Against the author's report

- Choice 1 (an ended run with an entry and a null `outing` refused): judged right, D-305 has the mark come at the end of the run and the plan gives it its outing then.
- `tests/sim/saved-game-documents.mjs` outside the *Change*: needed, since its ended documents would be refused.
- No failing run before the reader: stays a gap. The mutations below make up for it for the rules listed there.
- The search for the old version repeated by the value 29 beside `version` and D-206: only the two test files left to Slice 5 (`saved-game-pieces`, `saved-game-spells`) hold it; the third failing test there is `saved-game-spells.test.mjs:644`, of the same cause.
- The report gives no judgement of whether behaviour a user sees alters, and no own-work check. The change shows nothing new on a screen; the raised version ends the map runs and loops of every player, which D-206 accepts.
- No invariant test was changed in its expectation, except as I3 and M2 say. No reserved choice is taken; no operation that cannot be undone is held.

## Declined to judge

- `end`, `restart`, `send`, a deleted program and a reset leave `ruleFaults` as it is, so an entry would outlive its counts: nothing writes an entry in this slice, as its Goal says, and the later slices write and clear them. Out of the slice's scope.
- The full document of version 29 as a frozen one, and the two test files with the number 29: given to Slice 5 by the plan.

## Checks

| Check | Result |
|---|---|
| `node --test --test-concurrency=3` on the slice's 8 files | 212 pass, 0 fail, exit 0, 4 min 42 s |
| `node --test tests/sim/saved-game-made-here.test.mjs` (uses the same fixture, not run by the executor) | 8 pass, 0 fail |
| `node --test tests/sim/saved-game-pieces.test.mjs tests/sim/saved-game-spells.test.mjs` | 38 pass, 3 fail, all `30 !== 29`, announced |
| `npx prettier --check` on the 7 files | exit 1, `tests/sim/saved-game.test.mjs` (I4); the base versions of 4 of the files, this one among them, pass |
| `npx eslint` on 5 of the files | exit 0 |
| ESLint `max-lines` 800 and `max-lines-per-function` 200 on `types.ts`, `game.ts`, `saved-game.ts`, `saved-game-documents.mjs` | only `saved-game.ts`, the exception of D-425 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `node .runs/task-cycles/podpowiedzi-bledow-programu/reports/review-slice-4-probe.mjs` | exit 0; I1 and I2. Hostile values — own `__proto__` as a rule key, reason `toString`, rule key `01`, a list for `rules`, null for the field, `NaN` — each refused as `shape`, none throwing |
| Mutations of the built load in a copy (`reports/review-slice-4-mutations.mjs`, which needs a copy of `dist/browser/sim`, `tests/sim` and `package.json` at the `root` it names) | killed: rule outside the counts, counting entry after the run, above 15 000, outing with no entry, outing during a run, null outing with an entry and no run going on, character not checked. Survived: the fix of I1, and the removed discovery check (I3) |

Not run: `npm run build` and `npm run typecheck`. `dist` was built after the last change of `saved-game.ts` (03:47 against 03:34) and holds version 30; the typecheck is left to the executor's claim (exit 0), unverified here. StrykerJS: `guidelines/testing.md` gives it to the reviewer of the whole change. `npm test`: the cycle's limits leave it to CI.

No check command ran longer than 15 minutes on its own. The seven mutations and two controls together took longer, at about 2 to 3 minutes for each run of `saved-game.test.mjs`, run one after another; they are no check of the cycle.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-305 (lines 11390-11430, up to part of *Verification*): how long the mark stands, for I1.
- `foundations/invariants.md`, `prettier-source-format`, and `tests/quality/test_quality_invariants.py:18-28,161-165`: whether I4 fails the gate.
- `tests/quality/eslint-size-rules.mjs`: thresholds and exceptions.
- `src/browser/sim/game.ts` (`end`, `restart`, `send`) and `src/browser/sim/reset-scope.ts:125-165`: the states the game makes after a run.

## Working copies

One: `.runs/review-slice-4/` (base versions of four files, a copy of `dist/browser/sim` and `tests/sim`, scripts and logs). Removed. The probe and the mutation script are kept beside this report.

## Unread material

- D-305: its *Verification* after the first lines, *Rationale* and *Rejected* were not read.
- `guidelines/testing.md`: the table of trust boundaries (from its seventh row), lines 46-84 and part of the paragraph on the mutation ranges were not read.
- `plan.md`: only the slice's section, given in the handoff, and the start of *Foundation entries*.

## Searches not found or unclear

- The slice's *Checks* hold no formatter, so I4 could not come out of them.
- Whether `outing` stays while the ended run still stands, or is set only at „Zakończ”, is not said in so many words; read as set at the end of the run, by "the map run that ended".
