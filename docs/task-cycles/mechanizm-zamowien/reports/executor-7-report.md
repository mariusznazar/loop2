# Executor report: slice 7

- **Status:** done
- **Commit:** 7669b61e (base 8de7113b)

## Files changed (added / removed)

- `src/browser/sim/made-here.ts` 26 / 3 — `nothingCounted(run)`: pieces of backpack and gear unmarked, counts empty; header names it.
- `src/browser/sim/pieces.ts` 7 / 0 — `withoutMadeMark(piece)`, beside `Piece`, for slice 8 too.
- `src/browser/sim/programs.ts` 16 / 14 — `withCopyProgram` (under the condition of the streak) and `switchProgram` call `nothingCounted`; doc comments of these two and of `discardCopyChanges`.
- `tests/sim/made-here-reset.test.mjs` 221 / 0 — new.
- `tests/sim/trip.test.mjs` 14 / 1 — the `trip-plan-progress` test holds the count and the mark too.

## Checks

- Red first, `npm test -- tests/sim/made-here-reset.test.mjs` with `nothingCounted` returning the run unchanged: exit 1, 5 pass and 1 fail (the reset case, `[1,1,2]` against `[0,0,0]`). The other cases state what must not change, so they passed on the stub.
- Invariant `trip-plan-progress` seen failing: `withCopyProgram` broken for a moment to call `nothingCounted` on every change; `npm test -- tests/sim/trip.test.mjs` exit 1 (26 pass, 1 fail, counts `{}` against `{ rope: 2 }`). Restored by `git checkout -- src/browser/sim/programs.ts` from the index, then the same command exit 0 (27 pass).
- `npm test -- tests/sim/made-here-reset.test.mjs` exit 0 (6 pass).
- `npm test -- tests/sim/trip.test.mjs` exit 0 (27).
- `npm test -- tests/sim/streak-program-change.test.mjs` exit 0 (5).
- `npm test -- tests/sim/copy-actions.test.mjs` exit 0 (35).
- `npm test -- tests/sim/program-list.test.mjs` exit 0 (39).
- `npm test -- tests/sim/simulation-inputs.test.mjs` exit 0 (2).
- `python -B .the-way/elements/common/foundation_check.py`: first run exit 1 with 3 errors, two of them mine (`made-here-reset.test.mjs:102` and `:176`, a `D-136` quotation starting mid-sentence); fixed by quoting the whole sentence. Second run exit 1 with 1 error: `foundations/invariants.md:1551: craftsman-first-maps reads test and no test cites it`. The same single error on the base 8de7113b (run in a working copy), so it is not this slice's.
- `npx eslint` on the five changed files exit 0; `npx prettier --check src tests/sim` exit 0; `node tests/quality/eslint-size-rules.mjs` exit 0.
- Not run: the full gate (forbidden by the handoff), StrykerJS (the reviewer's), `progression`.

## Own-work check

Requirement most likely missed: a „Wytwórz” under way at a change of the program still counts when it finishes. Check: the case of that name in `made-here-reset.test.mjs` (made-up order in place of Las); it passes.

## Walk through the running product

The change alters no behaviour a user sees: no map of the data holds an order, so no run has a marked piece or a count to lose.

## Reaches beyond the dispatch

`.the-way/task-cycle/change/slice.md` and `walkthrough.md` (the method names them); `tests/sim/made-here.test.mjs` (how to build a map run with made pieces); `src/browser/sim/character.ts` and `tests/quality/eslint-size-rules.mjs` (existing copy helpers, size rule); D-425 (size threshold).

## Working copies

`.runs/executor-7/base` (worktree of 8de7113b, for the base run of the foundation check): removed with `git worktree remove --force`, then pruned. The logs of the runs (`.runs/executor-7-*.log`) and the then empty `.runs/executor-7/` were removed too.

## Other places that state what changed

Searched, over the files git lists outside `.the-way` and `foundations`: `beaten attacks`, `zeroes the streak`, `streak … becomes/to zero/falls`, `zeruje`, `wyzeruje`, `od zera`. Changed: the doc comments of `withCopyProgram`, `switchProgram`, `discardCopyChanges` in `programs.ts` and the header of `made-here.ts`. Only named, outside my *Change*: `src/browser/view/rule-editing.tsx:47-48` („Zmiana zeruje passę tego przejścia.”, D-302) and `guidelines/styleguide-browser-view.md:1534` — the note speaks of the streak alone, also on a map that is an order; whether it should say anything about pieces there is a matter for the view's slices or D-302, not for this one.

No code was taken over from elsewhere.

## Unread material

`guidelines/testing.md` was read whole, more than the *Read* asked; none unread of the files named. Of `spec.md`, `task.md` the passages copied in the handoff.

## Searches not found or unclear

none

## Choices

- The function is named `withoutMadeMark`; it copies the piece and deletes `madeHere`. Rejected: listing `kind`, `numbers`, `wear`, which would drop a field added to `Piece` later. Cost if wrong: low.
- `nothingCounted` is generic over the run (`<Run extends MapRun>`), so `programs.ts` keeps `GameMapRun`. Cost if wrong: low.
