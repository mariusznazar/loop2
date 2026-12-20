Status: done with concerns

# Report — third fix of Slice 5 (make-change, fix of a review's finding): N-1, the human's decision

Worktree `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch
`task/odrzucony-zapis-bez-utraty`, on top of Slice 5a (`757aaa0f`, which moved the program check into
`src/browser/sim/program-check.ts`). `.the-way` at the pinned `fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f`.

The human's decision, word for word: "1a z warunkiem: warunek programu, którego edycja nie ruszyła, edytor czyta
tą samą funkcją co wczytanie (typ i identyfikator, bez zakresu i kroku), nie jej kopią — jedna reguła w jednym
miejscu (wspólne sprawdzanie zapisu, cel grupy A). Liczbę, którą gracz sam wpisuje albo zmienia, edytor dalej
odrzuca według zakresu (D-376 bez zmiany). To samo dla kopii programu w przebiegu mapy (setProgram). …"

## Commit and files

`26da8612` fix: :bug: read a condition an edit leaves as it was with the load's reading of a stored condition, so a
loaded program beyond today's range takes an edit of another rule

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/program-check.ts` | 88 | 15 |
| `src/browser/sim/saved-game.ts` | 6 | 17 |
| `src/browser/sim/game.ts` | 6 | 2 |
| `src/browser/sim/programs.ts` | 1 | 1 |
| `guidelines/coding-saved-game.md` | 5 | 4 |

The tests were committed earlier, failing, in `bfd0667b` (`tests/sim/saved-game-admitted.test.mjs`).

Lines of code by the rule of size (`max-lines`, `skipBlankLines`, `skipComments`; throwaway ESLint run):
- `program-check.ts` 398 (largest function 56);
- `programs.ts` 454;
- `game.ts` 791;
- `saved-game.ts` 1434 (D-425 exception);
- `npm test -- tests/quality/test_function_and_file_size.py` exit 0.

## What changed

- `program-check.ts`: **`storedReading(allowed)`** is the one reading of a stored condition: a finite number as it
  stands, a place of `GEAR_PLACES`, each refused with `ProgramCheckError`. Two things use it, and no copy of it
  exists elsewhere:
  - **`checkStoredProgram(value)`**, which the load calls. It replaces `checkProgramBy(value, SAVED_CONDITIONS)`;
    `SAVED_CONDITIONS` is gone from `saved-game.ts`, and `checkProgramBy` and `ConditionReading` are no longer
    exported.
  - **`editorReading(allowed, previous)`**. A number or a place that `previous` — the program before the edit —
    already holds in a condition of the same kind is read by `storedReading`. Any other number or place is read
    by `checkNumber` and `checkPlace`, against today's data (D-376 unchanged). `heldConditions(previous)`
    gathers the kind and the number or place of every condition, at every depth of the lists.
  - `checkProgram(value, run, previous = null)`; `checkJoinedCondition` passes `null`.
- `programs.ts` `editProgram`: `checkProgram(program, null, edited.program)`.
- `game.ts` `setProgram`: `checkProgram(program, run, run.copy.program)` for the copy of a map run, and
  `checkProgram(program, null, edited.program)` for the team's program with no map run.
- `guidelines/coding-saved-game.md`: the two mentions of `SAVED_CONDITIONS`/`checkProgramBy` now name
  `checkStoredProgram`. The rule paragraph adds that the editor reads an untouched condition with the same
  reading.

A defect found and fixed during the change: the first version built the lookup key with `String(value)`. An
object from a document can refuse to become text, so the reader of previous programs threw out of its reading.
That broke 3 tests of `tests/sim/previous-programs.test.mjs` ("no value a document can hold … throws out of the
reading", `TypeError: Cannot convert object to primitive value`). Now only a number or a text is looked up, and
the file passes (39 pass).

## Checks

| Command | Exit | What it showed |
|---|---|---|
| `npm test -- tests/sim/saved-game-admitted.test.mjs` before the code (`bfd0667b`, recorded in the fix2 report) | 1 | the two new tests fail with `program: 80 is not a number from 0 to 50` |
| same, after the code | 0 | 13 pass |
| `npm test -- tests/sim/previous-programs.test.mjs` (final code) | 0 | 39 pass; it was exit 1, 3 failing, with the first version — see above |
| `npm test -- tests/sim/document-checks.test.mjs` | 0 | 15 pass |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | OK |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | OK |
| `tsc -p tsconfig.browser.json --noEmit`; `eslint` and `prettier` on the four source files | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`) | 1 | the same 7 expected errors (D-399 ×4, D-386 ×2 in `team.test.mjs`, `over-limit-game-state` uncited) and the listed `previous-save-slot` |
| `node --test` on every `tests/sim/*.test.mjs` (final code) | — | all pass except the same nine files as before this fix, each with the same failing tests |
| `node --test` on the 32 `tests/view` and `tests/balance` files that import `programs.js`, `program-check.js` or `checkProgram` (`program-panel`, `rule-editor`, `rule-editing`, `rule-editing-place`, `account-screen`, `balance/campaign`, `balance/agreement` among them) | 0 each | all pass |

The nine files that still fail:
- Slice 6: `saved-game` 2.
- Slice 7: `saved-game-tiers` 4, `saved-game-suppression` 2, `saved-game-spells-cast` 3, `team` 4.
- Slice 8: `saved-game-spells` 4, `saved-game-pieces` 2, `weapon-wear` 1.
- No slice: `pressure` 1.

The full gate was not run.

## Own-work check

- **Requirement most likely unmet:** "nie jej kopią — jedna reguła w jednym miejscu".
  - Check: `git ls-files -z -- ':!.the-way' | xargs -0 rg -n 'SAVED_CONDITIONS|checkProgramBy'` finds only the
    private `checkProgramBy` in `program-check.ts`.
  - The load (`checkStoredProgram`) and the editor (`editorReading`) both call `storedReading`, and no other
    function reads a stored condition.
- **Second requirement:** "Liczbę, którą gracz sam wpisuje albo zmienia, edytor dalej odrzuca według zakresu".
  - Check: the new tests' second half — the condition changed to 90, on the list, for the team's program and in
    the copy — is refused with `ProgramCheckError`.
  - The editor's tests (`rule-editor`, `rule-editing`, `program-panel`, `tests/sim/condition-*`) still pass.
- **Known approximation:** an edit is matched by the kind and the number or place, not by the rule's place in the
  program. A number the player types that equals an out-of-range number of the same kind already in the program
  is read as stored. That number already stood in the program the game loaded, so it adds nothing new to the game
  state. A finer match by the rule's identifier and its depth in the condition lists would cost more lines.

## Working copies

`.runs/executor-5/` held the size script and
the test outputs. It has been removed, and `git status` is clean.

## Other places that state what changed

- Searched `SAVED_CONDITIONS|checkProgramBy` over the files git lists: only the guideline named them, and it is
  changed.
- D-376 states the editor's range and is unchanged, as the decision says.
- D-213 and D-401 say nothing of the editor's reading.

## Defects left uncorrected

- `tests/sim/pressure.test.mjs:672`, case „a turn of „Ucisk” dealing 3”: assigned to no slice, as in the earlier
  reports.

## Unread material

- `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5a-report.md`: not read. I read
  `program-check.ts` itself and the commit `757aaa0f` log line.
- Of `src/browser/sim/program-check.ts`, I read the header, the readings and `checkProgram` (lines 1–35,
  132–150, 384–400 before my change), not the whole file. The rest is Slice 5a's move, unchanged by me.

## Searches not found or unclear

- Unclear: whether "warunek, którego edycja nie ruszyła" asks for a match by the rule's place. I matched by the
  kind and the number or place (see the own-work check).
- Not found: a gear place that no item fits today, so the place half of the edit reading has no case.
