PASS 782e0336c9121965622830278a8fac206f264f13

Review of the return step's commits, `7be0d092c..782e0336c` (one commit, four files). HEAD of the worktree is the head given.

## Critical

none

## Important

none

## Minor

none

## What was judged

- **D-980, *Verification*.** The sentence "No invariant and no test checks that the command of a full measurement that names maps narrows the count to them" is true. The test that carries the `decision:` line of the paragraph (`tests/balance/quick-progression.test.mjs`) calls `measureProgression` itself and holds the narrowing and the saving of nothing. A command with the narrowing taken out passes every test of the command I ran (probe below). The form is the template's; the boundary is clear and tests hold the rest, so no pair of examples is due.
- **`src/browser/sim/data/maps.ts`, Martwa strefa.** "more often here than on Las — jar" agrees with the data: 0.034 a minute after 29 minutes of calm against 0.034 after 45. The old words were false of Las — naganka (0.1 / 20), and now of Las — wilczy trop (0.172 / 40). "Harder than that one" agrees with the full measurement of 4836552c: 90.4 % against 100 %.
- **`src/browser/sim/data/maps.ts`, rungs of Las — wataha.** "Las — wataha II measures easier than Las — wataha all the same, an exception D-448 names" agrees with D-448 and with the same measurement: 100 % against 98.8 %.
- **Skill, "Saved results".** It agrees with the passage above it and with step 4 of "A measurement on GitHub". The two copies are byte-identical.
- **Settlements 1 to 5.** Rows 1, 2, 3 and 5 stand in the binding sentences of D-980, D-1030, D-449 and D-448; row 4 in the skill, "What the end of a project may correct" (read by search). The range alters no binding sentence and takes no invariant away. Parts of the sentences written earlier in the change are held by the test named above or named as unchecked in *Verification*; I opened the tests for D-980.
- **No entry for the crossed thresholds.** Agreed: they are the result of this task's one check and set no later rule.
- **Search for other places, repeated.** By "harder than any", "more often than", "oftener", "hardest", "grow harder", "full measurement", "pełny pomiar", `--full`, the old number 0.018, and the names of the four maps and two wolf packs, in the tracked files without `.the-way`. No further place was found that the change made false. D-1161 keeps the attacks of a journey apart from those of the maps, so the changed frequencies do not reach it.
- **`guidelines/coding.md`, "Comments".** The changed comments say why, tell no history and put the decision's number beside its reason.

## Declined to judge

- The soup being nearly enough on Zbocze — chata, against D-1350: outside the range, already raised by the review of the whole change.

## Checks

| Command or method | Result |
|---|---|
| Probe in a worktree of the head: in `balance/cli.mjs` `quick: options.maps && {` replaced by `quick: undefined && {`, then `node --test --test-concurrency=2 tests/balance/saved-progression.test.mjs tests/balance/cli.test.mjs` | 43 pass, 0 fail: the mutant survives, as the new *Verification* says |
| The same probe, `node --test tests/balance/threads.test.mjs` | 13 pass, 0 fail |
| `npx prettier --check src/browser/sim/data/maps.ts` | 0 |
| `npx eslint src/browser/sim/data/maps.ts` | 0 |
| `esbuild --loader=ts --minify` of `maps.ts` at base and head, sha256 | identical: comments only |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `cmp` of the two copies of the skill | same |

The probe used a copy of the reviewed worktree's `dist/`: the build does not run in a nested worktree without its own `node_modules`. The code the build reads does not differ between the two.

Not run: the full suite, the cycle's own run; any measurement; `tests/sim/data.test.mjs` and the tests of the skill, which the author ran and which comments and one sentence cannot move. No command ran longer than 15 minutes.

## Reach beyond the dispatch

- `.the-way/elements/decisions/template.md`, the section on *Verification*: to judge the form of the changed field.
- D-1161, by search: whether attack frequencies of maps bind the lands of a journey.
- `tests/balance/quick-progression.test.mjs`, `saved-progression.test.mjs`, `cli.test.mjs`, `balance/cli.mjs`, by the ranges concerned: the truth of the *Verification*.
- The kept group files of 4836552c in the main checkout's `.runs/pomiary/full/`: the two comments about difficulty.
- `reports/review-whole-findings.md` whole, and single lines of `review-whole-report.md` and `review-fix-1-report.md` by search: what was already raised. The handoff says the files it does not name are not mine to read, so this reach went against it; no judgment above rests on them.

## Working copies

`.runs/review-return/wt`, a worktree of the head: removed, with its directory, and pruned.

## Unread material

none

## Searches not found or unclear

none
