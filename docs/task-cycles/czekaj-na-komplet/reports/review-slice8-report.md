PASS e1c120f68db3828186b12ee537aad9e76efcea76

# Review of slice 8 — the reader of older saves closes a waiting loop

Range c8e45ed57..e1c120f68 (one commit). No blocking finding. 3 Minor, 1 line out of scope.

## Findings

### Critical
None.

### Important
None.

### Minor

**M1. D-546 *Verification* now says something that is not true.**
- Place: `foundations/decisions.md`, D-546, *Verification*: "No invariant and no test checks the closing of an earning loop that waits, ...".
- Wrong: `tests/sim/carried-waiting-loop.test.mjs` checks that closing for a carried game. It carries `decision: D-546 "An earning loop that waits ..."` and `invariant: saved-game-reader`.
- Why it matters: a reader of the entry would think this part has no test and would compare it by hand.
- Evidence: the test header, lines 1-4, and the entry. The range does not change the entry and the file is outside the slice's *Change*; the executor named it and no slice of the plan picks it up (no mention found in plan.md).

**M2. The tests do not hold two bounds of the new validation.**
- Place: `src/browser/sim/carried-closing.ts`, `readableWait`; `tests/sim/carried-waiting-loop.test.mjs`, the table of damaged waits.
- Wrong: no case has a negative or non-number `sinceMs`, and no case has the largest valid seed `0xffffffff`.
- Evidence: two mutants of the built file each left the new test file green: `finite(sinceMs, 0)` -> `finite(sinceMs)`, and `<= 0xffffffff` -> `< 0xffffffff`. The code itself is right: the probe shows `sinceMs: -1` named "Pętle" and seed `0xffffffff` with `sinceMs: 0` not named.
- Consequence if broken: only whether the notice names "Pętle".

**M3. The seed bound is written a second time.**
- Place: `carried-closing.ts`, `readableWait`: `count(ownField(waiting, "seed")) <= 0xffffffff`.
- Wrong: it repeats the private `uint32` of `src/browser/sim/saved-game.ts:245`, next to `count` and `finite`, which this function already imports from there.
- Why it matters: structure only; Slice 9 will read the same wait in the strict load, so the two readings can drift apart. `saved-game.ts` is outside this slice's *Change*.

## What was checked and holds

- Against the slice's *Goal* and task To do 11: a sound wait closes with practice paid once, no gear and no backpack, nothing named; a missing or damaged wait is named as unread and still paid; the gear on the team's list stays, also for the changed slots.
- Trust boundary: 357 crafted documents (hostile values for `loops`, a loop, an extra loop, `run`, `waiting`, `seed`, `practice`, each beside a manual run going on, dead or completed) threw nothing. `carriedSave` throws when the load refuses its state, so this also covers the "load accepts" half of `saved-game-reader` for them. Keys `__proto__`, `x`, `-1` as loop keys pay and give nothing.
- Manual run of the character of a waiting loop (damaged documents only): going on, death (with and without a resurrection left), completion, unreadable end, settled death. No throw, the character's own gear stays; `settleDeath` and `settleCompletion` do not read `loops`, so the loop object with no `waiting` handed to the closing is safe.
- `closedOutings` reads a loop only through `runOfLoop`, so the cast `{ practice, run: null }` is safe there.
- Guidelines (coding, saved-game, testing): shared checkers of `document-checks.ts` used, no re-export, no mutation of the document, size rules clean, test data picked by identifier. The `decision:` line of the test quotes D-546 word for word.
- No reserved choice taken. No branch or value made for a test's input found.
- Walk of the executor: its judgment that a player sees a change agrees with the code; its cases follow the requirements; the unchecked cases carry reasons.
- One claim of the executor's report is inaccurate, in the safe direction: removing the `noRun` branch in `closed()` is caught, by the fourth test (`null !== 'club'`). No action needed.
- No existing test changed; no changed invariant test.

## Declined to judge

- The strict load at this head (`saved-game.ts`, `earningLoop`) reads no `waiting`, so a document of the current version with a waiting loop is refused by it and goes to the reader. Out of scope: the plan gives the load to Slice 9.

## Checks

All runs in a worktree of the head, with a junction to the task worktree's `node_modules`; at least 14 GB free.

| Command | Result |
| --- | --- |
| `npm run build` | exit 0 (a first try before the junction exit 1: no `node_modules` in the copy) |
| `node --test --test-concurrency=2 tests/sim/carried-waiting-loop.test.mjs tests/sim/carried-outings.test.mjs tests/sim/carried-save.test.mjs tests/sim/carried-versions.test.mjs tests/sim/closed-outings.test.mjs` | exit 0, 157 pass, 0 fail (217 s) |
| `python -B .the-way/elements/common/foundation_check.py` (task worktree) | exit 0, 0 errors |
| `node tests/quality/eslint-size-rules.mjs` | exit 0, 0 over a threshold |
| `npx eslint` on the three files | exit 0 |
| `npx prettier --check` on the three files | exit 0 |
| `node .runs/review-slice8/probe.mjs` | 357 hostile cases, 0 threw |
| Manual mutants of the built `carried-closing.js`, new test file each time | seed bound exclusive: survives; `sinceMs` minimum removed: survives; `sinceMs` check removed: caught; `!loop.noRun` removed from `inLoop`: caught; `noRun` branch removed: caught |
| `python -B .the-way/task-cycle/handoff_rows_check.py` on the handoff, task and plan | exit 0 |

Not run: `npm test` and `tests/quality` (excluded by the handoff), StrykerJS (the review of the whole change), a browser.

## Reaches beyond the dispatch

- `src/browser/sim/carried-save.ts:140-200` and `440-614`: how the reader calls the closing.
- `src/browser/sim/loop-state.ts` `runOfLoop`, `mapOfLoop`: what the closing reads of a loop.
- `src/browser/sim/game.ts` `settleDeath`, `settleCompletion`: they now run for a character with a waiting loop.
- `src/browser/sim/saved-game.ts` (`orNothing`, `finite`, `count`, `uint32`, `earningLoop`, the version constant): semantics of the checks and what the load reads.
- `plan.md`, its *Foundation entries* table and a search for the new test and D-546 *Verification*: whether a later slice corrects M1.
- `tests/sim/saved-game-fixture.mjs`: imported by the probe.

## Working copies

- `.runs/review-slice8/` in the task worktree (worktree `wt` of e1c120f68, its `node_modules` junction, build, test and mutant logs, the probe): removed; the junction was removed first and the task worktree's `node_modules` is intact. `git worktree prune` run.
- Kept: `reports/review-slice8-probe.mjs`. Its imports are relative: to rerun, put it in `.runs/review-slice8/` beside a built worktree `wt` of the head.

## Unread material

None of the named passages. The two `carried-save.ts` ranges are given "at the base": the carried game was read at the head (lines 440-614), the closing of outings as `carried-closing.ts`, whole.

## Searches not found or unclear

- `carried-save.ts:773-948` does not exist at the head (614 lines); found by name.
