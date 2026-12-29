# Slice 17 — the measurements are as they were (executor-17 report)

**Status:** done with concerns. The new test is committed and passes. The slice's Goal is NOT met: the sweep comparison on the base commit 459233816 and this branch differs in all 63 reference programs, and the difference comes from this branch's code (see "Difference found" below). Per the handoff, that difference is a fault of the slice that made it; I did not change any product code and leave the decision to the orchestrator.

**Commits:** `2b89e03f3` test: :white_check_mark: keep dishes out of the balance instrument's things and programs (branch `task/potrawy-kucharza`).

**Files changed:** `tests/balance/dishes-unmeasured.test.mjs` +78 / -0 (new file).

## Difference found (for the orchestrator)

- First map, program and seed that differ: **forest, forestOldAcceptance, seed 1**. The difference is present in all 500 seed rows and in the summary of every one of the 63 programs.
- What differs: on this branch, each per-item tally holds two extra keys, `"berrySoup": 0` and `"mossBrew": 0`, which the base side does not have. Affected tallies include `summary.backpackAtSolve`, `summary.taken` and the per-seed rows.
- What does not differ: a key-by-key comparison of all 63 pairs finds no other difference. Outcomes, minutes, causes, practice, gathering and every other number are identical. Every added key is 0.
- Likely cause (read from code, not run to prove): `balance/engine.mjs:68` builds the item list of the game's understanding as `Object.keys(ITEMS)`, and the two dishes became `ITEMS` entries in commit `614372226` (feat: add the two dishes of the cook as counted food things). Tallies that run over that list then carry the dishes at 0. I did not verify the full path from `fullUnderstanding()` into the tallies.
- So `cmp` says the files differ, while the results (the numbers that decide a measurement) agree. Whether a zero key counts as a change of results is for the orchestrator to decide; by the Goal's wording ("exactly the results it gave"), it is a difference and goes back to the slice that made it.

## Checks I ran

| Check | Command | Exit code | Result |
|---|---|---|---|
| Build, this branch | `python the shared test queue script -- npm run build` | 0 | `.runs/executor-17/build-1.log` |
| Build, base 459233816 | same, in the base worktree (see below) | 0 | `.runs/executor-17/build-base.log`. The first base build (exit 1, `Cannot find module ... typescript-compiler\lib\tsc.js`) ran while `npm ci` was still writing `node_modules`; I started it too early. It is not a result. The second run after `npm ci` ended with exit 0. |
| `npm ci` in base | `python ... heavy.py -- npm ci` | 0 | `.runs/executor-17/npmci-base.log` |
| Focused tests | `python ... heavy.py -- node --test --test-concurrency=2 tests/balance/dishes-unmeasured.test.mjs tests/balance/craftwork.test.mjs tests/balance/agreement.test.mjs tests/balance/extraction-stock.test.mjs tests/balance/craftsman-start.test.mjs` | 0 | 78 pass, 0 fail (`.runs/executor-17/tests-1.log`). The 4 new tests all pass. |
| Break check of the new test | added `"berrySoup"` to the gear list at `tests/sim/reference-programs.mjs:2524` (the `gear` of a `REFERENCE_PROGRAM_NEEDS` entry), ran `node --test tests/balance/dishes-unmeasured.test.mjs`, then `git checkout -- tests/sim/reference-programs.mjs` | 1 (the run that must fail) | "no reference program takes, wears or otherwise names a dish" fails; the other 3 pass. The file was restored and `git status` showed only the new test. |
| Prettier | `npx prettier --write tests/balance/dishes-unmeasured.test.mjs` | ran, reformatted the new file only | — |
| ESLint | `npx eslint tests/balance/dishes-unmeasured.test.mjs` | 0 | — |
| Foundation check, after commit | `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors" (`.runs/executor-17/foundation-check.log`) |
| Sweep, both sides, 63 programs, seeds 1-500 | `node balance/cli.mjs sweep --map M --program P --seeds 1-500 [flags] --out F`, through the queue, one stream per side | 0 for all 63 on each side | status lists in the probe folder (below) |
| `cmp` of each pair | `cmp base new` | 1 for all 63 | every pair differs; see above |
| Key-level comparison | `node compare.mjs base new` for each pair | — | 63 of 63 pairs: 0 differences other than dish keys at 0; `compare-all.txt` |

The run of the new test on the base side is not applicable: the file does not exist there.

## Sweep method (how the flags were made)

- The 63 programs come from `REFERENCE_PROGRAMS`; the map from `REFERENCE_PROGRAM_MAPS`.
- `--ranks`: the branches of `REFERENCE_PROGRAM_NEEDS` plus `neededBranches(program)` from `balance/character.mjs`, each at its number of costs (the highest rank).
- `--gear`: the items of `REFERENCE_PROGRAM_NEEDS.gear`, each in the first free slot from `slotsOf`.
- `--chest`: `tripPlan.take`.
- `--overlay`: for the one craftsman program on `slope` (`slopeFlintCamp`), `measuredBy: "craftsman"`, the same file for both sides (`reports/executor-17-probe/craftsman-slope.json`).
- The generator is `.runs/executor-17/gen-sweeps.mjs`; its output is `.runs/executor-17/sweeps.tsv`. The same flags went to both sides.
- Not covered, as the skill says: programs on maps other than their own and practice-only code (for the end-of-project measurement).

## Working copies and cleanup

- Base worktree `.runs/executor-17/base` at 459233816: removed with `git worktree remove --force` and `git worktree prune`. It no longer appears in `git worktree list`.
- Sweep outputs `new/` and `base-out/` (about 200 MB): removed. The one pair kept as evidence is in `reports/executor-17-probe/`: `base-forestOldAcceptance.json` and `new-forestOldAcceptance.json`.
- Kept in `reports/executor-17-probe/` (the input and commands of the probe): `sweeps.tsv`, `gen-sweeps.mjs`, `run-sweeps.sh`, `compare.mjs`, `first-seed.mjs`, `compare-all.txt`, `craftsman-slope.json`.
- Logs remain in `.runs/executor-17/` (build, npm ci, tests, foundation check).

## Unread material

- `guidelines/coding.md`: the file is over the tool's size limit. I read only its opening part and did not read it whole. The new file is a test, and I followed `guidelines/testing.md` (read whole).
- `.the-way/task-cycle/change/SKILL.md` and `slice.md`: read whole.
- `task.md`: read lines 55-70 (item 13 and the acceptance criteria), not the whole task.
- `foundations/invariants.md`: read the two entries named in the handoff.
- `.claude/skills/loop2-balance/SKILL.md:731-782`: read.

## Searches not found or unclear

- None that affect the work. The base build needed a second run (the first was started before `npm ci` had finished; see the table).

## Other places that state what changed

- none (the change adds one test file and alters no file a document states).

## Defects left uncorrected

- none outside the difference above, which I did not correct.

## Questions for the orchestrator

1. The difference: zero-valued `berrySoup` and `mossBrew` keys in every item tally of the instrument's output. Options: (a) the slice that added the dishes to `ITEMS` (`614372226`) keeps the tallies free of dish keys, so the output matches the base, which the Goal requires; or (b) the instrument's file format changes, which the Goal does not allow in this slice. My recommendation is (a): the tallies should ignore dishes, since the Goal says no dish may appear in a result, and an extra key in every tally is a visible change of the instrument's output even though no number moved.
