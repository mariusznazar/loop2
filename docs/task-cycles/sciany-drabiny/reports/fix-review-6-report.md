PASS d162ce5693b387d60c3093d62f7ce86f3f341724

# Review of the fix — Slice 6 of the task cycle `sciany-drabiny`

Fix range `6c1e79cb..d162ce56` (one commit, `d162ce56`, `tests/sim/trip.test.mjs` +22 −2, no product
code). `git rev-parse HEAD` in the task worktree gave `d162ce5693b387d60c3093d62f7ce86f3f341724`, the head of
the dispatch.

## Findings of the findings file

**I-1. The start of an earning loop's map run packing up to the raised height is held by no kept test — fixed.**

- New case `tests/sim/trip.test.mjs:821`, "the first map run of an earning loop takes in up to the height of the backpack the item worn on „Plecy” raises, and no more":
  - The setup uses `carryingBerries(true)`, which puts `hideCarrier` on the team character's `back` before any map run, a take list of 40 berries and a chest of 40, then `solvedForest` and `startLoop` on `forest`.
  - The case asserts that the first map run's whole backpack is `berry: 15 + raise`, and that the chest keeps `40 - (15 + raise)`.
  - It also asserts that the raise is a positive whole number, so a raise of 0 would not pass unnoticed.
- The expected value comes from D-64 ("Carrying capacity is 15 pieces", raised by the item worn on „Plecy”) and from the data row's raise. The code under test does not compute it.
- It is marked `invariant: trip-transfer` and quotes D-64. `foundation_check` reports no error in this file.
- Evidence: in a worktree of `d162ce56`, `npm test -- tests/sim/trip.test.mjs` exits 0 with 27 passed. With `src/browser/sim/loop.ts:83` set back to `character.traits.carryingCapacity,` the same command exits 1: 26 passed and 1 failed. The failure is `tests/sim/trip.test.mjs:821`, with `berry: 15` actual where `berry: 20` is expected. The line that regressed in my mutation of the slice review is now caught.

## The fix diff itself

- The fix changes no product code, so no code was made to pass a test.
- The two comment edits fit the cases: the comment over the cases of the height now names the start of an earning loop, and the doc of `carryingBerries` now says "before any map run starts".
- The import of `startLoop` is used.
- Nothing in the diff weakens an existing assertion.
- No place that states what the fix altered was left unchanged: the comment over the cases is updated.

New findings: none.

## Notes outside the fix diff (they do not reopen the review)

- The fix report's "Defects left uncorrected" lists *Verification* sentences that say "no test holds" parts that tests of this branch now hold. These are D-64, D-187, D-439, D-455, D-456, D-479, D-481 and D-121, in `foundations/decisions.md`. They predate this fix and belong to the foundation step of the cycle or the review of the whole change, not to this fix.
- `maps-screen.tsx:262`/`:333` („Wejdzie”) and `SAVED_GAME_VERSION` stay as my slice review's *Declined to judge* gives them: Slice 21 and Slice 7.
- Minor M-1 (`tests/view/gear-editor.test.mjs:139`) and M-2 (a combat result checked against the run's height) were not in the findings file and were not fixed. They block nothing.

## Declined to judge

none

## Checks run

In a worktree of `d162ce56` at `.runs/review-6/head`, with `.the-way` cloned at the pin `0e88493bb5d2ccc316b49d25033cb8b2d460988d` and `npm ci` (exit 0). The checks ran from 21:30:35 to 21:30:50.

| Command | Exit |
|---|---|
| `npm test -- tests/sim/trip.test.mjs` at the fix head | 0: 27 passed, 0 failed |
| the same, with `src/browser/sim/loop.ts:83` set to `character.traits.carryingCapacity,` | 1: 26 passed, 1 failed (`:821`, `berry: 15` actual, `berry: 20` expected); reverted with `git checkout --` |
| `python -B .the-way/elements/common/foundation_check.py` | 1: 10 errors, the same 10 quotations of other slices as before; none in `tests/sim/trip.test.mjs` |

Not run: the full gate, which the handoff excludes; the other test files, since the fix changes only `tests/sim/trip.test.mjs`. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `tests/sim/trip.test.mjs:42-45` (`backpackOf`), `:579-581` (`solvedForest`), `:775-800` (`carryingBerries`): to check what the new case builds.

## Working copies

- `.runs/review-6/head`: a worktree of `d162ce56`. Its `loop.ts:83` was mutated for the check above, then restored. Removed with `git worktree remove --force` (exit 0), then `git worktree prune`.
- `.runs/review-6/`: the logs of the checks. Removed whole by full path (exit 0).

No file went into the session's scratch directory or the system's temporary directory.

## Unread material

- `tests/sim/trip.test.mjs`: not read whole; I read the diff and the helpers named above.
- `reports/fix-6-handoff.md`: not named in my dispatch, so not read.
- The rest of what my dispatch names I read whole: `fix-review-6-handoff.md`, `task-cycle/review/fix.md`, `review-6-findings.md` and `fix-6-report.md`.

## Searches not found or unclear

none
