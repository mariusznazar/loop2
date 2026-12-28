# Slice 17 — the other tests of the saved game — report

**Status:** done with concerns (two notes below: one file of the Change needed no edit, one test outside the Change was mended; the guideline files were not read whole, see Unread material).

**Base:** aa20af45392f2b908fdb5a3ef1da02eb02709f1e (checked: HEAD of the worktree at start, branch task/kucharz).

**Commit:** `57a46950` — `test: :white_check_mark: hold saved game version 38 in the camp program test and the made-here fixture`.

## Files changed

| File | Added | Removed |
| --- | --- | --- |
| `tests/sim/camp-programs.test.mjs` | 1 | 1 |
| `tests/sim/saved-game-made-here.test.mjs` | 2 | 1 |

Total: 3 insertions, 2 deletions.

## Each file of the Change, run on the base before editing

Command: `npm test -- <file>`, run through `heavy.py` in two queued processes.

| File | Base result | Action |
| --- | --- | --- |
| `tests/sim/carried-save.test.mjs` | exit 0 | unchanged |
| `tests/sim/camp-programs.test.mjs` | exit 1 — `document.version` 38 !== 37 (line 488, test "the kind of a program and both assignments stand in the save…") | version literal 37 → 38 |
| `tests/sim/enchanted-piece.test.mjs` | exit 0 | unchanged |
| `tests/sim/furnace-walk.test.mjs` | exit 0 | unchanged |
| `tests/sim/saved-game-extracted-here.test.mjs` | exit 0 | unchanged |
| `tests/sim/saved-game-made-here.test.mjs` | exit 1 — 3 failing tests (lines 60, 68, 103) | mended, see below |
| `tests/sim/saved-game-meal.test.mjs` | exit 0 | unchanged |
| `tests/sim/saved-game-archetypes.test.mjs` | exit 0 | unchanged |
| `tests/sim/completed-understanding.test.mjs` | exit 0 | unchanged |

The Change list says a passing file stays unchanged, so the seven passing files are not touched.

## Test outside the Change, mended here

`tests/sim/saved-game-made-here.test.mjs` is not in the Change. It fails for the same reason: the lantern piece of version 38 is in the fixture's manual-run backpack (`saved-game-fixture.mjs`, `backpackPieces` holds club, stoneHatchet, lantern, and `backpack.lantern` is 1). The test's helper `madeDocument()` replaces `backpackPieces` with a single club and sets `backpack.stoneHatchet = 0`, but leaves `backpack.lantern = 1`. The strict load then refuses the document (`ok: false`, reason `shape`), which failed the first test, the second test, and the precondition of the third ("precondition: the gear holds a piece") — the precondition failed only because the same helper's document was refused.

Fix: `run.character.backpack.lantern = 0;` beside the existing `stoneHatchet` line, with the comment changed to "The stone hatchet and the lantern leave with the pieces replaced above." No assertion was weakened or removed.

Probe that shows the finding: `docs/task-cycles/kucharz/reports/slice-17-probe-made-here.mjs`. Its imports are relative (`../../dist/...`, `../../tests/sim/...`), so it runs from a directory two levels below the worktree root, such as the worktree's `.runs/executor-17/`, which is removed; run it there with `node` after a build of `dist/`. Before the fix it prints `V0 test as is: false`; with `lantern = 0` it prints `true`.

## Sweep of other tests that use the saved-game fixtures or `SAVED_GAME_VERSION`

Six more files of `tests/sim/` that import `saved-game-fixture.mjs`, `saved-game-documents.mjs` or `SAVED_GAME_VERSION` were run on the base; all exit 0 and were left unchanged:
`carried-fields-versions.test.mjs`, `carried-fields.test.mjs`, `saved-game-camp.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs`, `saved-game.test.mjs`.

`grep` for `version, 37` / `version: 37` in `tests/`: the remaining hits are deliberate older-version cases (`saved-game.test.mjs:314`, `saved-game-spells.test.mjs:346`) and the historical `carried-document-37.mjs`; none is changed.

## Checks after the change

| Check | Command | Exit |
| --- | --- | --- |
| camp-programs | `npm test -- tests/sim/camp-programs.test.mjs` | 0 |
| made-here | `npm test -- tests/sim/saved-game-made-here.test.mjs` | 0 |
| foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 (prints "0 errors") |

The failing run of each edited file on the base is in the "Base result" column above (exit 1, with the assertion lines quoted there).

## Own-work check (section 3)

- Requirement: the remaining tests that name the version of the save, or write a document by hand, pass with version 38 and with the lantern piece in the document.
- Check: run each file of the Change and the tests of the fixture helpers before and after; read the failing assertion lines.
- Result: camp-programs failed on 38 vs 37 and passes at 38; made-here failed on the lantern count and passes with it; the seven other files passed before and were left unchanged; the six swept files passed before.

## Other places that state what changed

Searched: `version, 37` and `version: 37` across `tests/` (listed above) and the version literal of the camp test. Only the camp test stated the current version as a literal. Result: no other place changed; the deliberate older-version cases stay as they are.

Searched: other tests that replace a document's `backpackPieces` while the backpack still counts a piece kind, which is the pattern that broke the made-here helper. `grep` for `backpackPieces =` in `tests/sim/*.mjs` found replacements in `drop`, `loot`, `order-fixture`, `over-limit`, `pieces-run`, `saved-game-admitted`, `saved-game-pieces`, `made-here-leaves` and `saved-game-documents`. Of these, `saved-game-pieces` is in the sweep above and passes. Not run in this slice and not changed: `tests/sim/saved-game-admitted.test.mjs`, `tests/sim/made-here-leaves.test.mjs` and `tests/sim/over-limit.test.mjs` (none of the three imports the fixtures or `SAVED_GAME_VERSION`, so they do not load the lantern document; the orchestrator may run them if it wants them checked for the lantern).

## Each reach beyond the dispatch

- `tests/sim/saved-game-made-here.test.mjs` (outside the Change): found by a run of the Change files and the probe above; mended as the slice's rule allows ("another test of tests/sim/ that fails for this reason is mended here and named").
- Six sweep files: run only, not edited.

## Working copies

- `.runs/executor-17/` (the directory for working copies of this slice): held the base-run and after-run logs, the queued run scripts and two probe scripts. It is removed. The probe that shows the finding is kept at `docs/task-cycles/kucharz/reports/slice-17-probe-made-here.mjs`. No worktree or clone was made, so no `git worktree remove` was needed.

## Unread material

- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-saved-game.md`: the reads returned over 2 KB of output that was saved to a file rather than shown, and I did not read them whole in this session. The edits are two literal and comment changes in test files, with no product code changed. The testing guideline's own rules on tests (no weakened assertion, the failing run seen before the fix) were applied by the checks above, but the guidelines were not verified line by line. The orchestrator should treat this as an unverified read.
- `docs/task-cycles/kucharz/plan.md`: not read; the handoff gives this slice's section, and the Foundation entries row 6 (D-992) was read whole from `foundations/decisions.md`.
- `docs/task-cycles/kucharz/task.md`: lines 30-50 read (covers items 4-12 and the acceptance criteria), which contains To do items 7 and 11.

## Searches not found or unclear

- None of the searched items was missing. The handoff's Read item "foundation entries, row 6" resolves to D-992, present at line 9976 of `foundations/decisions.md`.
- Unclear: whether the seven passing files of the Change were meant to be touched for the version (the Goal says a passing file stays unchanged; I followed that).

## Choices

- Version literal 37 → 38 in camp-programs, rather than comparing to `SAVED_GAME_VERSION`. Rejected: using the constant, because the test is written to name the version of the save by its number; the cost if wrong is that a future version raise needs this literal changed again, as the other tests did.
- Lantern count set to 0 in madeDocument, rather than keeping the lantern piece. Rejected: keeping the piece, because the made-here test checks made pieces only; the cost if wrong is none for this test.
