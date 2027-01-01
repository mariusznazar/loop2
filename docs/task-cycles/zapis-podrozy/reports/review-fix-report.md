PASS afe01c77843650552bd4d96b617c5a63ffd4c524

# Review of the fix, `zapis-podrozy`

Range `46272d243..afe01c778`, one commit. Findings of the file: 6, all Minor; fixed 6, remaining 0, contested 0. New findings in the fix diff: none.

## Findings of the findings file

1. **The version rule of `guidelines/coding-saved-game.md`: fixed.** A paragraph now stands before "Niczego innego z danymi gry nie porównuje" and names the comparison of a journey's missing pieces with what the seed puts on the tile by `lands.ts`, and that a change of that raises the version. The list of exceptions names it too, and "według akapitów wyżej" takes the new paragraph in. It agrees with D-213, D-1168 and the section "Podróż po wczytaniu".
2. **D-208, the Rationale: fixed.** The comma stands and "those three ways" matches the three named. The binding text is unchanged.
3. **The comment over `DOCUMENT`: fixed.** "a manual map run, two earning loops and a report", as at the base; the contradiction with "It holds no journey" is gone. The other words of the comment are the same, only wrapped again.
4. **The clamp in `revealedTile`: fixed.** The test reads the stock through `revealedTile` and expects 0. With the clamp taken out of a copy's `dist/`, this test alone fails.
5. **The order of two unsettled deaths: fixed.** The new test in `tests/sim/carried-journey.test.mjs` expects the results D-546 gives with one use left and with two. With `team.team` in place of `teamAfterRun(team.team, run, nowMs)` in a copy's `dist/`, this test alone fails.
6. **Comments not wrapped: fixed.** The comment lines the change had made too long are wrapped, with their words unchanged. What is still long among the added lines is quotations of decisions in `decision:` lines, one list of version numbers that was as long before, and two lines a few characters over the rest.

In `src/` the fix changes comments only, so the behaviour reviewed at `46272d243` stands.

**Declined to judge:** none

## Checks run

- `node scripts/build.mjs` in a copy at `afe01c778`, then `node --test --test-concurrency=2 tests/sim/carried-journey.test.mjs tests/sim/saved-game-journey.test.mjs`: 46 passed, 0 failed.
- The same two files with each of the two breaks: 45 passed, 1 failed each time, the test meant to catch it.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `git status --short` after the review: empty; head `afe01c778`.
- Not run: the whole test set at `afe01c778`. The last full run on GitHub is that of `46272d243` (53068451553); the run on the pull request has to give it for this commit. I took the author's linter, types, size and formatting checks from the fix report and did not repeat them.

No command ran longer than 15 minutes.

Reach beyond the dispatch: none.

Working copies: `.runs/review-whole/` with a detached worktree `wt`; the worktree was removed and pruned, and the directory removed.

**Unread material:** none

**Searches not found or unclear:** none
