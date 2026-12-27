# Executor report — slice 8

**Status:** done with concerns. One file outside *Change* was changed: `src/browser/sim/carried-programs.ts`.

## Commit and files

Commit `a7240d9f` "feat: :sparkles: admit, save and load a condition with a second direction". Worktree clean, not pushed.

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/sim/program-check.ts` | 30 | 4 |
| `src/browser/sim/saved-game.ts` | 1 | 1 |
| `src/browser/sim/carried-programs.ts` (outside *Change*) | 7 | 1 |
| `tests/sim/condition-direction-check.test.mjs` (new) | 205 | 0 |
| `tests/sim/carried-document-33.mjs` (new) | 2754 | 0 |
| `tests/sim/carried-versions.test.mjs` | 18 | 5 |
| `tests/sim/carried-fields.test.mjs` | 3 | 1 |
| `tests/sim/saved-game-fixture.mjs` | 15 | 10 |
| `tests/sim/saved-game.test.mjs` | 15 | 3 |

## Adaptation of the plan

*Change* leaves out `src/browser/sim/carried-programs.ts`, the reader of the programs of a saved game. It rebuilt each condition from kind, target and number, so it dropped `opposite`. A carried or rescued document of the current version would then give the reversed rule back in the first direction, and `carried-fields.test.mjs`, one of this slice's *Checks*, fails. The reader now passes the key on, and the program check judges it (a wrong one makes a gone part). `guidelines/coding-saved-game.md`, step 2 of a shape change, asks for this. I treated it as a small mismatch. Way rejected: list the three `opposite` fields as skipped, which keeps the loss. Cost if wrong: a later slice that changes the same lines of the reader merges them.

## Checks

| Command | Exit |
| --- | --- |
| `npm test -- tests/sim/condition-direction-check.test.mjs`, written first, before the code (5 of 6 failed on their assertions) | 1 |
| `npm run typecheck` | 0 |
| `npm test -- tests/sim/condition-direction-check.test.mjs`, first run after the code (see below) | 1 |
| the same, final (7 tests) | 0 |
| `npm test -- tests/sim/program-closed-lists.test.mjs` | 0 |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 |
| `npm test -- tests/sim/carried-versions.test.mjs` | 0 |
| `npm test -- tests/sim/carried-fields.test.mjs` | 0 |
| `npm test -- tests/sim/carried-save.test.mjs` (51 of 51) | 0 |
| `eslint` on the changed files; `prettier --check src tests/sim`; `node tests/quality/eslint-size-rules.mjs` (0 over a threshold) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 |
| `node --test --test-concurrency=2` over `saved-game-pieces`, `saved-game-spells`, `saved-game-meal`, `saved-game-made-here`, `saved-game-extracted-here`, `enchanted-piece`, `former-names`, `document-checks` (95 of 98) | 1 |

Each `npm` command ran through `.runs/heavy/heavy.py`.

- The first run after the code failed in one case, "a program with second directions is saved and loaded as it was". The cause was in the test: its new game had no `saveTimeMs`, so the load refused every such document. Fixed in the test. The same fault made the refusal case vacuous, so it now has a precondition that the valid document loads.
- **Invariant tests seen failing:** with the two direction refusals of `checkCondition` taken out, `npm test -- tests/sim/condition-direction-check.test.mjs` exited 1, among the failures "a saved document holding a wrong direction is refused" (`save-version`) and "the reader carries a second direction and makes a wrong one a gone part" (`saved-game-reader`). Restored, exit 0.
- The foundation check reports 68 errors, all of the kind "the quotation stands in no binding sentence" in the ones shown, and none names a file of this slice. I did not run it on the base; this slice changed no decision and none of the files listed there, as far as I searched.
- The three failures of the last row are those the *Goal* leaves to Slice 11, all on the number 33: `saved-game-pieces.test.mjs:281`, `saved-game-spells.test.mjs:231` and `:662`.
- Not run: the full suite and the full gate (the cycle's and CI's), and the mutation tool (the reviewer's).

## Own-work check

Requirement most at risk: "a program with second directions saved and loaded as it was", through the reader as well as the strict load. Check: `carried-fields.test.mjs` with `carried-programs.ts` as on the base. It exited 1 and named `...rules.*.condition.opposite`, `...condition.parts.*.opposite` and `...parts.*.parts.*.opposite` as "neither carried nor listed as skipped". With the change it exits 0.

## Walk

No behaviour a user can see changes in the running product by any control: the editor offers no second direction yet. The one visible effect of the version raise is that an older save is carried by the reader, which the tests above cover. No walk was made.

## Choices

- Which kinds take `opposite` is read from the data (`directions` in `CONDITIONS`), today every kind but `always` and `itemAtLeast`. Rejected: a second list in the check. Cost if wrong: a kind given `directions` later takes the key with no change of the check.
- Any own key `opposite` on a one-direction kind is refused, `undefined` included.
- A list of conditions carrying `opposite` is treated as before (an edit ignores the extra key, the load refuses it).
- The direction plays no part in deciding whether an edit left a number as it was (D-376 names the kind alone).
- The fixture takes `opposite` in one program of the list (rule 4, the group "Noc" and its bracket), not in the run's copy or a loop.
- `carried-fields.test.mjs` takes about 260 s.

## Other places that state what changed

Searched tracked files outside `.the-way` and the kept documents for the version 33, the range "24 to 32" and `opposite`.

- Changed: the headers of `carried-versions.test.mjs` and `carried-fields.test.mjs`, the comments in `saved-game-fixture.mjs` and `saved-game.test.mjs`.
- Only named, outside *Change* (Slice 11): `tests/sim/saved-game-pieces.test.mjs:283`; `tests/sim/saved-game-spells.test.mjs:230`, `:233`, `:664`.
- No code was taken over.

## For a later slice

`conditionWords` in `src/browser/sim/carried-programs.ts` names a gone condition without reading its direction. A gone condition that had `opposite` (for example its item left the data) is then named with the words of the first direction ("Zapas poniżej …"). Not changed here.

## Reach beyond the dispatch

- `carried-programs.ts` (whole relevant part, changed), `element-words.ts` (the gone part's name), `data/conditions.ts` (`directions`), `program.ts` around `conditionHolds`.
- `tests/sim/program-fixture.mjs`, `condition-directions.test.mjs` (head), `program-closed-lists.test.mjs` (head), `game.ts` `newGame`, for writing the test.

## Working copies

`.runs/executor-8/` of the worktree held scripts, logs and copies of two source files. Removed: `.runs/executor-8`. No worktree or clone was made.

**Unread material:** none.

**Searches not found or unclear:** none.
