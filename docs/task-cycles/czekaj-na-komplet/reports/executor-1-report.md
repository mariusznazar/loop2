# Executor report — slice 1: move the closing of outings out of the carried-save reader

**Status:** done with concerns

## Commit and files

- Commit `4ba9f6974` on `task/czekaj-na-komplet` (base `b36ae9aa2`), one commit, explicit paths, not pushed.
- `src/browser/sim/carried-closing.ts` — new, 364 lines (added).
- `src/browser/sim/carried-save.ts` — 948 → 620 lines (−346 net of the move; 340 deletions in total with the import trim).
- `guidelines/coding-simulation-module.md` — +1 row `carried-closing.ts | copy | —`.
- `guidelines/coding-saved-game.md` — +1 row `carried-closing.ts | reader | D-546`, beside `carried-outings.ts`.
- `foundations/part_map.md` — +1 line in the trust boundary of `simulation`, beside `carried-numbers.ts`.

## What moved, what stayed

- Moved unchanged to `carried-closing.ts`: `runFate`, `holdsSlot`, `carriedUnread`, `outingCharacter`, `ownerPlace`, `withoutHeldGear`, `teamBesideOutings`, `withProgramName`, `ReadOutings`, `readOutings`, `goodsOf`, `heldByOuting`, `closed`, plus `textKeys` (used by both files).
- Stayed in `carried-save.ts`: `lostGoneSkills` (between `readOutings` and `goodsOf`, not on the slice's list), `withCopyKept` and everything from `LIST_CATALOGUES` on.
- The new file imports nothing from `carried-save.ts`; `carried-save.ts` imports `closed`, `readOutings`, `teamBesideOutings`, `textKeys` from `carried-closing.ts`. No re-export in either direction.

## Choices

- **Choice: the type `Part` did not move.** The closing reads only two of its values, so `ReadOutings.unread` and the local `unread` in `readOutings` are typed `("run" | "loops")[]`. The reader keeps `type Part = keyof typeof PART_NAMES` unchanged. Rejected: moving `Part` and `PART_NAMES` into the new file, which would drag the reader's naming table across the boundary. Cost if wrong: none at runtime; if the closing later reads another part, the literal union needs widening.
- **Choice: `textKeys` lives in the new file and is exported.** Rejected: putting it in `document-checks.ts`, which is a trust-boundary file outside this slice's *Change* list. Cost: the reader now imports a generic helper from the closing file, a small oddity.
- The new file's header comment is in English, one paragraph, saying why the file exists (size rule D-425) and the one-way import.

## Changed outside my Change (on the coordinator's instruction)

- `guidelines/testing.md`, table "Granica z mapy", new row after `carried-outings.ts` (line 207): `| src/browser/sim/carried-closing.ts | \`saved-game-reader\`. |`. Committed by path as `12b1d46cb`. Checks after it: `test_guideline_tables.py` exit 0 (2 tests OK); `foundation_check.py` exit 0, "0 errors".
- The sweep proof was not run; it is not part of this slice.

## Checks

| Check | Command | Result |
|---|---|---|
| Build | `python the shared queue script of this computer -- npm run build` | exit 0 |
| Focused node tests | `node --test --test-concurrency=2 tests/sim/carried-save.test.mjs tests/sim/carried-outings.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-team.test.mjs tests/sim/closed-outings.test.mjs tests/view/page-carried-save.test.mjs` | exit 0; 187 tests, 187 pass, 0 fail; about 274 s |
| Size rule | `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` (via heavy queue) | exit 0, 2 tests OK |
| Guideline tables | `python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"` (via heavy queue) | exit 0, 2 tests OK |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | exit 0, "0 errors" |
| Extra: lint of the two files | `npx eslint src/browser/sim/carried-closing.ts src/browser/sim/carried-save.ts` | exit 0 (not a named check) |
| Extra: format of the two files | `npx prettier --check ...` | exit 0 (not a named check) |

Not run: a separate type check — the repository has no `tsconfig.json` at its root, so there was nothing to run; the build and the node tests cover what compiles. No `npm test` (forbidden for this stage).

No failing test was seen, so no measure on the base was needed. No test was written or changed: the slice is a move with no behaviour change, and the existing `carried-*` and `closed-outings` tests exercise the moved code.

Own-work check (section 3): requirement — behaviour does not change and the reader stays under the size rule. Check — the focused node tests (187/187), the size test, and the build. Result — all passed; the size test passed without any exception being added.

## Concerns for the orchestrator

1. **Sweep proof before merge.** `guidelines/coding-simulation-module.md`, opening section, and `AGENTS.md` ("A rebuild of the simulation that is not to change how the game plays") require an identical `sweep` result before and after a move that does not change gameplay, or two identical `progression --full` runs when the move touches enchanted things. This is not among the slice's named checks and I did not run it. It is a merge-time proof for the cycle, not for this slice; it needs the balance skill `.claude/skills/loop2-balance/SKILL.md`, section "A rebuild of the simulation".
2. **Other place that states the trust boundary files, not changed (outside *Change*):** `guidelines/testing.md`, table "Granica z mapy", rows at lines 203–206 list each reader file with `saved-game-reader`. `src/browser/sim/carried-closing.ts` is now a trust-boundary file in `foundations/part_map.md` but has no row there. The method says a place outside *Change* is named, not changed. The orchestrator should decide whether to add `| src/browser/sim/carried-closing.ts | \`saved-game-reader\`. |` beside line 206 (`carried-outings.ts`). The reader's `saved-game-reader` invariant is the same, so the addition is a one-liner.
3. **Coding guideline mention, still true, no change:** `guidelines/coding.md:362` names `carried-save.ts` as the reader that checks documents with `document-checks.ts`; it stays accurate.

## Reads

- Method: `.the-way/task-cycle/change/SKILL.md` (whole) and `.the-way/task-cycle/change/slice.md` (whole).
- Named by the slice: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/testing.md` (whole); `foundations/part_map.md:30-53`; `foundations/decisions.md` D-425 (898–915), D-206 (4088–4135), D-546 (4597–4613); `foundations/invariants.md` `function-and-file-size` (1488–1496) and `saved-game-reader` (1428–1436).
- Read beyond the dispatch: `src/browser/sim/carried-save.ts` whole (the file being cut); the first few lines of `carried-outings`-related imports only through the file itself. No reach into other foundation entries.
- Unread material: `tests/sim/*.test.mjs` contents — not read, only run. `foundations/decisions.md` D-206 and D-546 read as ranges, as named.
- Searches not found or unclear: none. The search for places that state the reader's file list found the two items above and nothing else.

## Working copies

None made. The check logs were written to the session scratch directory only as command output, not as working copies. No worktree or clone was created, so nothing had to be removed.
