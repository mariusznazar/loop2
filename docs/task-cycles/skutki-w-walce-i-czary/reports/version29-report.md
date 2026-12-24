# Report — `main` (orders mechanism) joined, saved game at version 29

- **Status:** done
- **Commit:** `855f8ca8`, a merge of `7abc3c23` into `e07f6542` on `task/skutki-w-walce-i-czary-s29`. One commit: the conflicts could not be resolved at version 28 without two shapes sharing that number. Nothing pushed, tree clean.
- Worktree: `.runs/worktrees/skutki-w-walce-i-czary-s29`. The other worktree (`skutki-w-walce-i-czary`) has uncommitted edits in `data/actions.ts` and `data/skills.ts`; I did not touch them and they are not in this commit.

## What changed beside the merge

- `src/browser/sim/saved-game.ts`: `SAVED_GAME_VERSION` 28 to 29. The strict load holds both shapes: `main`'s `madeHere` and `madeHereCounts`, this task's `creatureEffects`, „Żar” and „Szron”.
- No step from 28 to 29 was written. D-206 rejects a chain of steps: one reader (`carried-save.ts`) takes any version from 24 up straight into a new game, so 27 does not pass through 28. The reader needed no change for the new number.
- `tests/sim/carried-documents.mjs`: `DOCUMENT_OF_28`, `main`'s full document copied by script from `7abc3c23`. `DOCUMENT_OF_27` was identical on both sides.
- `tests/sim/saved-game-fixture.mjs`: both documents of the current version say 29 and hold both tasks' fields.
- `tests/sim/carried-versions.test.mjs`: each side had its own test of the document of 27; merged into one that runs for 27 and 28 and keeps the assertions of both, with the count of ropes added. The test of the completion not yet settled runs for both versions too.
- **New test, craftsman:** for 27 and for 28, a craftsman with practice and bought ranks in `weaponCrafting`, `toolCrafting`, `clothingCrafting` and `fireStriking` keeps all of it, the four trees stand in the Understanding, nothing is named as emptied or lost (D-545).
- `carried-combat-set.test.mjs` and `carried-fields.test.mjs` run for version 28 too; `saved-game.test.mjs`, `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs` refuse 28 in the strict load as another version.

Conflicts were in three files only: `carried-documents.mjs`, `carried-fields.test.mjs`, `saved-game.test.mjs`. In `carried-fields.test.mjs` I took `main`'s form (one named helper) over this branch's equal loop.

## Decisions that name the version

None does. I searched `foundations/`, `guidelines/`, `.claude/`, `.agents/`, `src/` and `tests/` for the version numbers 25 to 29, line breaks included in the foundation, guidelines and `.claude`. D-206 and D-213 speak of "the current version" and "from 24 up", so no foundation entry was changed.

## Does `main`'s change touch what the balance measurement counts?

**No, by diff `7a970dd2..7abc3c23`. This is a reading of the diff, not a measurement or a comparison of runs.**

- Unchanged by `main`: `balance/`, `scripts/`, `tests/balance/`, `tests/sim/reference-programs.mjs`, `data/skills.ts` (curves of practice, tiers, prices), `data/actions.ts`, `data/balance.ts`.
- `data/items.ts` gains one type. `data/maps.ts` gains types and the composing of a rung of an order map. No map has `madeHere` or `keepsOut` today.
- Code a map run without orders does pass through, each with the same result as before:
  - `run.ts`, `landing.ts`: the run holds an empty `madeHereCounts`; „Wytwórz” with no asked item returns the pieces and counts as given; the price in nature energy is taken as before.
  - `landing.ts`, „Wyrzuć”: takes the first piece without the mark; with no marks, the first piece, as before.
  - `gear.ts`, `pieces.ts`: a mark is removed from pieces that leave a run; there is none.
  - `trip.ts`: the take list is filtered by `keepsOut`; with none, unchanged.
  - `solving.ts`: one more requirement, only where the map has it.
- No draw of a random number was added, removed or moved. No healing changed.

So `main` gives no reason to repeat a measurement made on this task's code before the merge. The balance skill's text changed in one sentence, on rungs of order maps.

## Checks

| Check | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `npm run typecheck` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors, before and after the commit |
| `prettier --check` on changed TS, TSX, MJS, CSS, JSON | 0 | |
| Focused: `carried-*`, `saved-game*`, `former-names`, `made-here*`, `order-*` | 0 | 405 of 405 |
| `node --test --test-concurrency=2` over `tests/sim`, `tests/view`, `tests/balance`, `tests/*.test.mjs` | 0 | 6658 of 6658, none skipped |
| `test_function_and_file_size.py` | 0 | 2 tests |
| `test_cross_part_imports.py` | 0 | 11 tests |
| `test_mutation_test_selection.py` | 0 | 1 test |
| `test_node_test_selection.py` | 0 | 1 test |

- **Longer than 15 minutes:** the Node run, 16 min 33 s at concurrency 2 (set by the handoff), with another agent at work on the same computer. 13.3 GB was free shortly before it. It has the switch `--test-concurrency`. It started on the staged merge; the commit followed while it ran, with the same content.
- **Craftsman test seen failing:** with `keptRanks` in `dist` broken to empty `fireStriking`, both cases fail on `fireStriking` (exit code not recorded); with the file restored, all 16 tests of the file pass. The other three trees were not broken one by one.
- **Prettier on Markdown:** `.claude/skills/loop2-balance/SKILL.md`, its `.agents` copy, `foundations/decisions.md` and `foundations/invariants.md` do not match Prettier. The three I compared did not match on this branch before the merge either. The repository's format rule covers TS and JS only, so I left them.
- **Not run:** `progression`, the full gate, browser tests, mutation testing, `check_instructions.py`, the other Python tests. The first two by the handoff; the rest were not named in it.

## Own-work check

Requirement most at risk: a save from `main`'s 28 with marked pieces in a run and a loop must bring the pieces to the chest without the mark. The merged test compares the whole list of chest pieces for 28 and passes.

Also checked by hand, not as a test: a document written by this branch while it called itself 28 is carried, with nothing lost and the ranks of „Żar” kept. This matters only where someone played a build of this branch.

No walk through the running game: beside the merge, nothing a user sees changed.

## Other places that state what changed

Every place naming the current version was in the test files above, and all are changed. Code taken over: the two tests of the document of 27, merged. `src/browser/view/` reads the constant.

## Defects left uncorrected

None met.

## Unread material

- `guidelines/testing.md`: read in part (expected values, inputs, changing a test, behaviour, files in the gate, the recipe of a unit test).
- `guidelines/coding.md`: read in part (kinds, size, comments, splitting, no re-export).
- `guidelines/styleguide-browser-view.md`: not read; I wrote no view code, and `main`'s merged without conflict.
- D-213: read in part. `saved-game.test.mjs`, `saved-game-spells.test.mjs`, `saved-game-pieces.test.mjs` and `saved-game.ts`: read around the changes and in the diffs, not whole.

## Searches not found or unclear

- The handoff speaks of decisions that name the version and of a migration step from 28 to 29; the repository has neither, as said above.

## Reach beyond the dispatch

D-206, D-213 and D-545 in `foundations/decisions.md`, for the rule of carrying and the quotation in the new test; `guidelines/coding-saved-game.md`, for what a raise of the version requires.

## Working copies

None made. The logs of the test runs stay in the session's scratchpad.

## Lines added and removed against `e07f6542`

The whole merge: 79 files, +5821 -486. The files of the saved game (added, removed; `main`'s own changes included):

```
47	9	src/browser/sim/saved-game.ts
30	28	tests/sim/carried-combat-set.test.mjs
1586	4	tests/sim/carried-documents.mjs
39	24	tests/sim/carried-fields.test.mjs
2	2	tests/sim/carried-save.test.mjs
132	39	tests/sim/carried-versions.test.mjs
22	6	tests/sim/saved-game-fixture.mjs
2	2	tests/sim/saved-game-pieces.test.mjs
13	3	tests/sim/saved-game-spells.test.mjs
10	2	tests/sim/saved-game.test.mjs
```
