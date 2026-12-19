Status: done

# Slice 8 — the store of the game state without the tracker of the hints

## Status

`done`. The slice is made and committed on `task/samouczek`. Nothing that a player sees changed: no screen reads `store.hints` (see the search below), and the tracker's own module `src/browser/view/hint-tracker.ts` stays, as the slice's *Change* does not name it.

## Commits

- `7c1f8e9e` refactor: :recycle: the store of the game state holds no tracker of the hints (base `73f0a762`)

## Files changed

- `src/browser/view/state-store.ts`: +2 / −23 (the field `hints`, the import of the tracker, its creation, its calls in `take`, `apply`, `takeAsAct` and `send`, and the comments about it; the module comment no longer names the tracker).
- `tests/view/state-store.test.mjs`: +4 / −110 (the five cases of the hints with their helpers `oneMinuteBeforeTheFirstBand` and `draw`, the `drawn` option of the harness that only the last case used, the now unused imports `end` and `restart`, and the file comment's words on the tracker).

## Checks

Each check was run from the worktree root.

| Check | Command | Exit code | Result |
|---|---|---|---|
| State-store test on the slice base (before the change) | `npm test -- tests/view/state-store.test.mjs` | 0 | 17 pass, 0 fail |
| State-store test after the change | `npm test -- tests/view/state-store.test.mjs` | 0 | 12 pass, 0 fail (the 5 removed hint cases account for the difference) |
| Account-screen test after the change | `npm test -- tests/view/account-screen.test.mjs` | 0 | 135 pass, 0 fail |

Logs: `.runs/executor-8/base-state-store.log`, `.../check-state-store.log`, `.../check-account-screen.log`.

No check failed, so no test has a result on the base to report. The account-screen test was not run on the base because it passes after the change.

Not run: the full gate (`npm test` without a file), as the handoff forbids. `python -B .the-way/elements/common/foundation_check.py` was not named by this slice's *Checks* and was not run.

A TypeScript type-check with `npx tsc --noEmit -p .` failed with TS5081 (no `tsconfig.json` at the worktree root); this is a wrong invocation on my side, not a check result. The build that `npm test` runs compiled the changed module: `dist/browser/view/state-store.js` contains no `hint` text after the run.

## Own-work check (the requirement and the check)

- Requirement (slice *Goal*): the store makes no tracker of the hints and tells none of its results, sends and stops; the field `hints` and its comments go; the hint cases of `tests/view/state-store.test.mjs` go, each with its cause; nothing a player sees changes.
- Check 1: a search for `hint` and `D-482` in both changed files gave no match after the change (`grep` exit 1). A search for any read of `.hints` or the tracker's names across `src/browser` and `tests` found no consumer of `store.hints` left (the only remaining users of the tracker are `hint-tracker.ts` and its own test, `hint-reading.ts`, which nothing imports, and `game-view.ts` uses `restoreHints` from the simulation, not the store).
- Check 2: the remaining 12 store cases pass, so the take, the clock's reading, the saver's moments and `halt()` still behave as before.

## Walk of the running product (walkthrough.md)

Not run: the slice alters no behaviour a user sees (the slice's *Goal* says "Nothing a player sees changes"), so per `walkthrough.md` no walk applies, for the reason that the code path the tracker covered was already unread by every screen.

## Reach beyond the handoff

- The handoff names `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/testing.md` and `src/browser/AGENTS.md`. I read all five whole, after making the change, not before it. None of them states a rule this change breaks; the styleguide's "Hints of the tutorial" rule names `react-hint.tsx` and `hint-moments.ts`, which the slice does not change.
- `hint-tracker.ts` still imports the `StateStore` type; it takes its dependencies as parameters, so it still compiles. It is not changed here.

## Other places that state what changed

Search: the words `hint`, `hints`, `tracker`, `runStopped`, `observe`, `sent()`, `stood` and `D-482` across the repository, excluding `node_modules`, `dist`, `.runs` and `.the-way`, and the phrase `state-store` across the same set.

Changed by this slice:
- `src/browser/view/state-store.ts`: the module comment, the import, the field and its comment, and the calls (named above).
- `tests/view/state-store.test.mjs`: the file comment and the hint cases (named above).

Named, not changed (outside the slice's *Change*):
- `tests/view/hint-tracker.test.mjs:15`: the comment says that the store's calls at a „Restart” or „Zakończ” are tested in `tests/view/state-store.test.mjs`. After this slice that file holds no such case, so the pointer is stale. The owner of the tracker's removal (a later slice) should drop or re-point it; I did not change it, as it is outside my *Change*.
- `src/browser/view/hint-tracker.ts` header (lines 2–8) and `src/browser/view/hint-moments.ts` line 7 describe the tracker as one the game view and the store hold; the store no longer holds it. Outside my *Change*; for the slice that deletes the tracker.
- `guidelines/coding-browser-module.md` lines 53–55 list `hint-moments.ts`, `hint-reading.ts` and `hint-tracker.ts` as `copy` files; they still exist, so the list stays true.

No other place in the repository states that the store holds a tracker.

## Searches not found or unclear

- none

## Defects left uncorrected

- none (the stale pointer in `tests/view/hint-tracker.test.mjs:15` is named above, not a defect in my change)

## Unread material

- none. (I read the frozen task's line 42, the three named guideline files, `coding-browser-module.md`, `styleguide-browser-view.md` and `src/browser/AGENTS.md` whole.)

## Working copies

- none made. The `.runs/executor-8/` directory holds only the check logs listed above; it stays in the ignored `.runs/` of the worktree.

## Choices

- I removed the harness's `drawn` option and the two imports (`end`, `restart`) because only the removed cases used them; leaving them would have left unused code in the test file.
- I kept `oneMinuteBeforeTheFirstBand` out: it is a helper only the removed hint cases used, so it went with them, as the slice's *Goal* says ("with their helper").
- The `apply` of the clock now calls `take(result)` as a statement, dropping the `hints.observe()` branch; `take`'s boolean return is unused there, which is fine for a function that returns `void` in its type.
