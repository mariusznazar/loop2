PASS 1161572fcc2574ac3bd9766aa724d6387c73efa3

# Review of the merge with the target branch

Merge 1161572f: first parent 4861e5fda (the reviewed head), second parent c3deba0cf (origin/main, pull request 321), merge base fb269858.

## Findings

Critical: none. Important: none. Minor: none. Out of scope: none.

## What was checked, and why the two sides hold together

- No manual resolution: `git show --cc 1161572f` gives no combined hunk.
- `guidelines/coding-saved-game.md`, the one file both sides changed: the added and removed lines of each side against the merge base are the same as the added and removed lines the merge brings on top of the other side. The branch changed steps 4 and 5 of the list for the author of a shape change. Main changed the paragraph on the fight round (the reaction of a creature compared with the game data). The two texts do not contradict each other.
- `foundations/decisions.md`: main changes D-213 only (scope simulation). Its new agreement of fields reads the game data in the load (`src/browser/sim/saved-game.ts`, `answeredActions`). No change bears on build-tools or on D-950.
- `src/browser/sim/carried-save.ts` is not changed by the merge, so `GROUPS_FROM = [24, 25, 27, 47]` still matches the thresholds of the reader. The version-group tests pass on the merged build, so the new check of the load does not make the reader treat one version of a group otherwise than another.
- Main adds no test file (the only added file is `src/browser/sim/combat-rules.ts`), so the dealing of Node test files to the parts by name is as on the reviewed head.
- `node_modules` is current: the merge changes no `package.json`, `package-lock.json` or `requirements-quality.txt`, and `npm ls --depth=0` exits 0.

## Declined to judge

none

## Checks

Run in the reviewed worktree at the head commit. The build writes the ignored `dist/` there; `git status --short` is empty afterwards and HEAD is unchanged.

- `python -B .runs/heavy/heavy.py -- node scripts/build.mjs`: exit 0.
- `... heavy.py -- node --test --test-concurrency=2 "tests/sim/carried-fields*.test.mjs" tests/sim/carried-version-groups.test.mjs`: exit 0, 29 tests, 29 pass, 0 fail, 0 skipped, 188 s (23 files of `carried-fields*`).
- `... heavy.py -- python -B scripts/test.py tests/quality/test_gate_parts.py`: exit 0, 8 tests, OK.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `.the-way` HEAD equals the pinned gitlink (05c7b272).
- `npm ls --depth=0`: exit 0.
- Not run: the full gate (excluded by the handoff). The times of the four parts on GitHub for the merged tree are not measured here.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- Diff of the merge in `src/browser/sim/` (saved-game.ts, program.ts, skills.ts, data/creatures.ts, combat-rules.ts, fight-resources.ts): to see whether the new load check touches what the reader or the version groups rest on.
- `tests/sim/carried-version-groups.test.mjs`, `carried-reading.mjs`, `carried-fields-fixture.mjs`, whole: to judge the same.
- Diff of the branch in `scripts/test.py`, `tests/quality/test_gate_parts.py` and `guidelines/testing.md`; a search of `foundations/` and `guidelines/` for the names of these files: statements main could have made stale.

## Working copies

No worktree or clone. Three run logs stood in `.runs/review-merge/`; the logs and the directory are removed.

## Unread material

none

## Searches not found or unclear

none
