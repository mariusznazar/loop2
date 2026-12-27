PASS 53e63d9ec45471b44d2fc9f043f9d7b26c73f977

# Review of slice 3 (60d9f476..53e63d9e)

Blocking: 0. Minor: 1. Out of scope: 0.

## Findings

### Critical

none

### Important

none

### Minor

1. `tests/sim/simulation-randomness.test.mjs:632-633` (and the test below it, 634-656): the comment says the test "Catches a generator of extraction that starts from something other than the map run's seed". It does not. The test compares two sends with the same real time and checks that the state is none of the other five, so a state that does not depend on the seed passes.
   - Evidence: with `src/browser/sim/run.ts:307` changed to `extractionRandom: 5,`, and again to `streamState(1, "extraction"),`, `npm test -- tests/sim/simulation-randomness.test.mjs` exited 0 with 8 of 8 passing. With `streamState(seed, "gather")` the test failed, as it should.
   - Why it matters: a reader would take the seed dependence as held here. It is held only by "a map run starts the generator of extraction from its seed" in `tests/sim/saved-game-pieces.test.mjs` (near line 1500), which failed on all three changes. That is why this does not block: the suite catches the fault.
   - Fix: narrow the comment to what the test holds ("starts alike for one seed, apart from the other generators"), or also assert that a send with `T_OTHER` gives another state.

## Judged and found right

- The refusal of the saved game at the trust boundary: an absent, inherited, throwing-getter, `undefined`, `null`, text, boolean, boxed, `valueOf` object, list, bigint, `NaN`, `Infinity`, negative, fractional or 2^32 `extractionRandom` is refused as `shape`, with no exception; 0 and 2^32 - 1 load. Probe: `reports/review-slice-3-probe.mjs`.
- The plan's new cases that the executor did not repeat do exist: absent, too large, negative and fractional in `tests/sim/saved-game-pieces.test.mjs:407-414`, each asserted as `shape` (line 436). The text case is new in `saved-game.test.mjs`.
- Version 33 in `saved-game.test.mjs`: 32 is refused in the server's-save test and in the "another version" loop, and `DOCUMENT_OF_VERSION` has its entry. These changed expectations come from the raise of the version (D-206), so they weaken nothing.
- The list of "every other generator" in the new test (wander, gather, piece, flint, attack) matches the generator states of the map run in `src/browser/sim/types.ts`.
- No product code changed; no branch or value made for a test. No invariant test was weakened; one control test was added under `simulation-randomness`.

## Declined to judge

- The product code of extraction and of version 33 (`run.ts`, `saved-game.ts`, `types.ts`): slice 2, outside the range.
- The `listed:` line of `foundation_check.py` for `trip-plan-progress` (`foundations/invariants.md:1027`): not from this slice's files; the executor's report already asks to name it in the request.
- StrykerJS: the guideline gives it to the reviewer of the whole change.

## Checks

All runs were in a worktree of 53e63d9e unless said otherwise.

- `npm test -- tests/sim/saved-game.test.mjs`: exit 0, 89 pass.
- `npm test -- tests/sim/simulation-randomness.test.mjs`: exit 0, 8 pass.
- `npm test -- tests/sim/saved-game-pieces.test.mjs`: exit 0, 26 pass.
- `python -B .the-way/elements/common/foundation_check.py` (in the reviewed worktree): exit 0, 0 errors, the one `listed:` line above.
- `npx prettier --check` and `npx eslint` on the two changed files: exit 0, exit 0.
- `node reports/review-slice-3-probe.mjs <worktree>`: the results under "Judged and found right".
- Three one-line changes of `run.ts:307`, each restored with `git checkout`: the results in finding 1.
- The first run of the two focused tests in the new worktree exited 1 before any test ran (no `node_modules` there); `npm ci` through `heavy.py` (exit 0) fixed it.
- `git -C .the-way rev-parse HEAD` equals the pinned gitlink (41f4444b). The reviewed worktree is at 53e63d9e, and `git status` is clean.
- Not run: the full suite (the cycle's run).

## Reach beyond the dispatch

- `tests/sim/saved-game-pieces.test.mjs` (the extraction cases and the seed test; also run): to verify the executor's claim that the plan's cases already stood there.
- `src/browser/sim/saved-game.ts` (`uint32` and the map run's fields), `src/browser/sim/types.ts` (generator fields), `src/browser/sim/run.ts:307`: for the hostile input, the list of generators and the changes of finding 1.
- `foundations/decisions.md` (a search for the sentence of D-22 the new test quotes): found once.

## Working copies

`.runs/review-slice-3/` (a worktree `wt` with its own `node_modules`, and logs): removed with `git worktree remove --force`, `git worktree prune` and removal of the directory. The probe is kept as `reports/review-slice-3-probe.mjs`.

## Unread material

`task.md` and `spec.md` were not opened: the handoff says to read only the passages its section names, and the slice's section names none. The slice was judged against the plan's section as the handoff carries it.

## Searches not found or unclear

The plan's Goal asks for cases that slice 2 had already added in a file outside slice 3's *Change*. The handoff also names no passage of the task, although the method expects the slice's reviewer to get those passages.
