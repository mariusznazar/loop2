# Report — slice 3, executor

**Status:** done

## Files and commits

Commit `4902ef621` — feat: :sparkles: load and save the variables of functions and the values of their uses (not pushed; the branch has no upstream).

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/sim/saved-game.ts` | 30 | 5 |
| `tests/sim/saved-game-functions.test.mjs` | 151 | 0 |
| `guidelines/coding-saved-game.md` | 15 | 2 |

`functionList` now takes `variables` and `nextVariableId`, both or neither, and passes them to `checkStoredFunctionContent`. Nothing else in the loader needed a change: the values of uses in the list, the copy, the base and the loop programs already pass through the program check. `savedGame` copies the whole state, so writing needed no change. The version stays 44.

## Checks

| Command | Exit | What it showed |
| --- | --- | --- |
| `npm run build` then `node --test --test-concurrency=2 tests/sim/saved-game-functions.test.mjs`, before the code | 0, then fail | 17 pass, 3 fail: the three new tests (round trip from list, copy and base; loop round trip; the refusal test at its precondition, since the well-formed base did not load) |
| `npx prettier --check`, `npx eslint` on the two code files | 0 | clean |
| `npm run build`; `node --test --test-concurrency=2 tests/sim/saved-game-functions.test.mjs tests/sim/saved-game.test.mjs` | 0, 0 | 120 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

**Invariant test seen failing** (`saved-game-reader`): "a saved game with ill-formed variables or values is refused whole, throwing nothing".
- Break: `&& variables.length <= MOST_VARIABLES` removed from `src/browser/sim/variable-check.ts`; after `npm run build`, `node --test --test-name-pattern="ill-formed variables" tests/sim/saved-game-functions.test.mjs` exit 1, `AssertionError: the list: eleven variables`.
- Restored by `git checkout -- src/browser/sim/variable-check.ts`; rebuild and the same command exit 0.

Not run: `npm test` and `tests/quality` (the handoff gives the gate to CI); StrykerJS (the reviewer of the whole change runs it).

## Own-work check

Requirement most likely missed: a crafted document is refused or loaded, never thrown on, and nothing unchecked reaches the game. Probe: each of the 54 places at or under `variables`, `nextVariableId`, `values`, `thingVariable` and `numberVariable` in a saved map run was replaced by each of 21 hostile values (removal, prototype keys, objects that refuse to become text, nested lists, huge numbers); every admitted document was saved, loaded again and played 30 minutes. Result: 1068 refused, 66 admitted, 0 faults.

## Walk

None: the change alters no behaviour a user sees, since no screen makes a variable before Slice 12 and documents without variables load as before (the untouched tests of `saved-game.test.mjs` pass).

## Choices

- The refusal test carries both `invariant: saved-game-reader` (the handoff asks it) and `invariant: save-version` (by the table of trust boundaries in `guidelines/testing.md`, that invariant holds the load's refusal for `variable-check.ts`). Rejected: one line only. Cost if wrong: one comment line.
- The new tests build their game through `gameWith` and the game's own acts, not through `DOCUMENT` of `saved-game-fixture.mjs`, which is outside my *Change* and which Slice 4 fills with variables. Cost if wrong: none for behaviour.
- In `guidelines/coding-saved-game.md` I also added the new optional keys and marks to the list of optional keys in "Odmowa zamiast wyjątku", besides the section "Funkcje i numery ich reguł", since that list states which keys may be absent.
- `saved-game.ts` stands over 800 lines as one of the two exceptions of D-425, so no move was made.

## Reaches beyond the dispatch

- `src/browser/sim/variable-check.ts` whole and parts of `program-check.ts` (`checkStored*`, `contentBy`, `checkFunctionUse`, `shown`): to see what the check already judges and that it cannot throw on an object.
- `src/browser/sim/program-functions.ts:100-260` (`expandedProgram`, `plainProgram`): to confirm that a loop program holds no misfit part, which the load would refuse.
- `tests/sim/saved-game-functions.test.mjs` whole, `tests/sim/function-variables-check.test.mjs` in part (shapes of variables and values).
- D-425 and `tests/quality/eslint-size-rules.mjs`: the size rule for `saved-game.ts`.

## Working copies

`.runs/executor-3/` held the probe script `probe.mjs`; removed before return. No worktree or clone made.

## Other places that state what changed

Searched the tracked files outside `.the-way` for the lists of optional keys of the saved game, the keys of a stored function and `functionList`. Found and changed: `guidelines/coding-saved-game.md` (list of optional keys; section on functions) and the comment of `functionList` in `saved-game.ts`. Nothing else states them. The comment of `SAVED_GAME_VERSION` and `DOCUMENT` belong to Slice 4 and are unchanged. No code taken over.

## Unread material

`src/browser/sim/saved-game.ts`, a file I changed, was read in part and not whole (2565 lines): the passages found by search, among them lines 130-372, 580-725, 1415-1470, 1838-1938 and 2355-2495. `tests/sim/saved-game-fixture.mjs` was read only at the ranges the handoff names. Task items 12 and 15 were read as copied in the handoff. The foundation entries named were read whole.

## Searches not found or unclear

none
