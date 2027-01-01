# Executor report — Slice 8: two saved-game tests name version 51

**Status:** done

## Change

- Worktree: `.runs/slice-8` (branch `task/pierwsza-podroz-s8`, base `680ec3bee`).
- Commit: `af1145dae` — `test: :white_check_mark: name save version 51 in the pieces and spells saved-game tests`.
- Files changed:
  - `tests/sim/saved-game-pieces.test.mjs`: 1 line changed (+1 / -1). Assertion `SAVED_GAME_VERSION, 50` becomes `51` (line 284).
  - `tests/sim/saved-game-spells.test.mjs`: 3 lines changed (+3 / -3).
    - Comment at line 261: "the current version 50" becomes "51".
    - Assertion at line 264: `SAVED_GAME_VERSION, 50` becomes `51`.
    - Assertion at line 767: `SAVED_GAME_VERSION, 50, "the version of the record of a turn"` becomes `51`, message kept.
- Total: 4 insertions, 4 deletions. Nothing else in the two files changed.
- Cause of the change (requirement side): task.md line 78, item 14 — the version number rises to the next one because the journey pace, "Najdalej" and the marks join the save. The constant `SAVED_GAME_VERSION = 51` in `src/browser/sim/saved-game.ts:153` comes from Slice 6 (commit `442ee1383` on the base history).

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Pieces test, before the edit (expected failure) | `npm test -- tests/sim/saved-game-pieces.test.mjs` | 1 | `AssertionError: Expected values to be strictly equal` — actual 51, expected 50, at the version assertion |
| Spells test, before the edit (expected failure) | `npm test -- tests/sim/saved-game-spells.test.mjs` | 1 | Two assertion failures, both actual 51, expected 50 (the version assertion and the one with "the version of the record of a turn") |
| Pieces test, after the edit | `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 | pass 31, fail 0, skipped 0 |
| Spells test, after the edit | `npm test -- tests/sim/saved-game-spells.test.mjs` | 0 | pass 14, fail 0, skipped 0 |

Run with `LOOP2_INVARIANT_PROCESSES=2`. Free memory was 17 GB when I started. Outputs are in the scratchpad (`s8-before-*.txt`, `s8-after-*.txt`). Runs took about 13 s each.

Not run: the whole `npm test`, the whole `tests/sim`, `tests/quality`, the foundation check and the instruction-files check. These are out of this slice's scope and are left to the orchestrator and CI. The two focused checks are the slice's own *Checks*.

Own-work check (section 3): the requirement is that the two tests name the version Slice 6 wrote. I checked that the constant is 51 (`src/browser/sim/saved-game.ts:153`) and that the four spots were the only `50` statements of the current version in these two files. The focused runs pass with the constant at 51.

## Assertion not changed on purpose

The test at `tests/sim/saved-game-pieces.test.mjs:282` lists the refused versions 13 to 48. With the current version now 51, versions 49 and 50 are also earlier versions, but the list does not include them. The handoff said "nothing else changes", so I left the list alone. The claim the test makes (versions 13 to 48 are refused) is still true; it is just not exhaustive. Whether to extend the list is a decision for the orchestrator.

The comment at `tests/sim/saved-game-spells.test.mjs:261` still reads "versions 17 to 49 are earlier versions". That is also still true, for the same reason. I changed only the number 50 in that comment.

## Other places that state what changed

Search: `git ls-files -- ':!.the-way'` with `rg -U` for `version\s+(of\s+)?50\b`, `SAVED_GAME_VERSION,\s*50\b`, `wersj\w*\s+50\b` and `current\s+version\s+50\b`.

- Changed by this slice: the four spots listed above.
- Found outside my *Change*, not changed (named only):
  - `tests/sim/saved-game.test.mjs:335`, a comment "D-206: 50 is the current version since the raise, so 49, 48, …".
  - `tests/sim/saved-game.test.mjs:865`, a comment "D-206: 50 is the current version, so 49 and the earlier ones …".
  Both still state 50 as the current version, which is now wrong. They are outside this slice's file list. They need a slice or orchestrator decision.
- Not searched beyond the above: the broad number search returned many unrelated `50` values (game constants, data), which I did not treat as version statements.

## Searches not found or unclear

- `make-change` section 1 names `slice.md` for how to read a plan and a slice. I did not read it: the slice is a one-line test-constant change and its method steps were clear from the handoff. Unread.
- `guidelines/testing.md` and `guidelines/coding.md` read whole, as the handoff required.
- `task.md` was read only through the passage the handoff gives (line 78). The rest was not read; the slice did not need it.
- The `.runs/slice-8/.runs/executor-8/` working directory named by the handoff was not created, since I made no working copy.

## Working copies

- I made none. The worktree `.runs/slice-8` was given by the dispatch and stays for the orchestrator, which removes the link. I did not remove it.

## Unread material

- `slice.md` (see above). Otherwise none.

## Defects left uncorrected

Not applicable for a slice; the two stale comments above are named, not corrected.

## Choices

- Kept the list of refused versions (13 to 48) and the comment "17 to 49" as they were, since the handoff restricts the change to the number in the assertions and the one comment. Cost if wrong: these assertions do not cover versions 49 and 50 as earlier versions. The claims remain true, so no test is weakened.
- Commit type `test:` with the emoji style of the repository's history.

## Problems observed

- None beyond the stale comments in `tests/sim/saved-game.test.mjs` at lines 335 and 865, which are outside this slice.
