# Executor report: slice 10 — the load refuses a rank above its tier and a dodge's damage with no „Kontra”

**Status:** done

**Commit:** `4d46f926` on `task/specjalizacja-w-drzewach` (one commit, on top of `262253f9`). The worktree is clean after the commit.

**Base:** `262253f9`. Worktree: `the task's worktree`.

**One-line check result:** the focused checks pass after the change (tiers, saved-game, spells, spells-cast, suppression, pieces, previous-programs, simulation inputs, mutation selection, quality invariants, instruction check). The foundation check exits 1 with 3 errors, all in test files this slice does not touch. The full gate `npm test` was not run (held back by the orchestrator).

## Files changed

| File | Change |
|---|---|
| `src/browser/sim/saved-game.ts` | +21 / −1: the tier check in `characterSkills`, the „Kontra” check in `characterAction`, imports, comments |
| `tests/sim/saved-game-tiers.test.mjs` | new, 266 lines, 8 tests (3 refusal tests of the tier check, 1 refusal test of the „Kontra” check, 4 admission tests) |
| `tests/sim/saved-game-suppression.test.mjs` | 2 lines: practice of „Iskra” branch fixture 70 → 130, of gust spell fixture 30 → 55 |
| `tests/sim/saved-game-pieces.test.mjs` | the version assertion 21 → 22, the version list 13–20 → 13–21, the comment that named version 21 as current |
| `guidelines/coding-saved-game.md` | the paragraph that lists what the load checks against the data names both checks; the Decision line of its rule gains D-144 · D-494 |
| `guidelines/testing.md` | the saved-game trust boundary row names the new file and its refusals; its Decision list gains D-144 · D-494 |
| `stryker.config.json` | +6 lines: `counter`, `cheaper-spells`, `deeper-branches`, `tiers`, `weakening` (earlier slices) and `saved-game-tiers` are listed in `tap.testFiles` |

Version stays `SAVED_GAME_VERSION = 22`; no key added; no data changed.

## What the change does

- `characterSkills` (used for team characters, map run characters and earning-loop characters, since `plainMapRun` calls it): after the points check, every branch with a rank above 0 must satisfy `tierReached(skills, id)`, otherwise `refuse()`. Post-loop because the skill record of a branch is only stored after its entry is read.
- `characterAction`: a turn whose action is `dodge` with damage above 0 is refused unless `branchRank(skills, "counter") > 0`, where `skills` is the map run's character's skills (the `skills` argument that `combatResult`/`lastCombat` pass down from `plainMapRun`). The amount is not compared with the ranks; a shield is not looked at.

## Checks (command, exit code)

All commands run from the worktree root.

1. Red before the code change, `npm test -- tests/sim/saved-game-tiers.test.mjs`: exit 1. Failing: the three tier refusal tests (team, map run, earning loop) and the „Kontra” refusal test. Each failed on its refusal assertion (`{ok: false, reason: "shape"}` expected), not on a missing module. The three admission tests passed on the base code, as expected for guards. Log: `.runs/executor-10/red-tiers.txt`.
2. Green after the code change, `npm test -- tests/sim/saved-game-tiers.test.mjs`: exit 0 (also exit 0 in the final run after prettier).
3. `npm test -- tests/sim/saved-game.test.mjs`: exit 0.
4. `npm test -- tests/sim/saved-game-spells.test.mjs`: exit 0.
5. `npm test -- tests/sim/saved-game-spells-cast.test.mjs`: exit 0.
6. `npm test -- tests/sim/saved-game-suppression.test.mjs`: exit 1 after the code change with the old fixture; 5 tests failed at their precondition, because the fixture gave ranks below their tiers (see the table in "Failing tests on the base" below). After the fixture change: exit 0, 5 pass.
7. `npm test -- tests/sim/saved-game-pieces.test.mjs`: base exit 1 (`SAVED_GAME_VERSION` is 22, the test expects 21, the failure named in the handoff); after the test change: exit 0.
8. `npm test -- tests/sim/previous-programs.test.mjs`: exit 0.
9. `npm test -- tests/invariants/test_simulation_inputs.py`: exit 0.
10. `python -B .the-way/instruction-files/check_instructions.py`: exit 0 (0 errors, 0 warnings, 126 info).
11. `python -B .the-way/elements/common/foundation_check.py`: exit 1, 3 errors, all outside this slice:
    - `tests/view/character-screen.test.mjs:415` — quotation of `D-287` in no binding sentence
    - `tests/view/knowledge-screen.test.mjs:410` — quotation of `D-416`
    - `tests/view/maps-screen.test.mjs:1446` — quotation of `D-287`
    The check reads the decisions and these files; this slice changed no decision and none of these files. I did not run it on the base to confirm the errors are there already, so they stand as unverified-on-base, not as a pass. My own `decision:` lines (D-494, D-144 quotes in the new file) raise no error.
12. `npm test -- tests/quality/test_mutation_test_selection.py`: exit 0 (after the `stryker.config.json` registration; the file lists 103 simulation tests and matches the directory).
13. `npm test -- tests/quality/test_quality_invariants.py`: exit 0 (8 tests).
14. `npx prettier --check` on `src/browser/sim/saved-game.ts`, `tests/sim/saved-game-tiers.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-suppression.test.mjs`, `stryker.config.json`: exit 0 (the new test file was reformatted once, one line wrapped).

Not run: the full gate `npm test` (held back by the orchestrator); StrykerJS mutation run on `saved-game.ts` (the testing guideline has the reviewer run it on the changed simulation file; not done by me); no walk (no screen changes; `walkthrough.md` and `ui_check.md` not read).

## Failing tests on the base, with their results on the slice's base

- `tests/sim/saved-game-tiers.test.mjs`, the 4 refusal tests: failing on the base (checks 1), which is the point of writing them first.
- `tests/sim/saved-game-pieces.test.mjs`, the version-13 test: failing on the base (check 7, base log `.runs/executor-10/base-pieces.txt`), expected 21, actual 22. Repaired by the slice as the handoff says.
- `tests/sim/saved-game-suppression.test.mjs`, 5 tests (`the map runs the game makes on Pustkowie and on Martwa strefa …`, `a map run completed in the minute in which a walk ended …`, `a map run on Martwa strefa that holds what only a suppressed skill gives …`, `the minutes of a spell in the record of a manual map run on Martwa strefa …`, `no value a document can hold, at any place the load compares with the suppressed skills …`): failed after my check with the old fixture, because the fixture's „Iskra” rank (`firstBlow`, tier 5) sat at practice 70 (level 4), and „Gust” rank (`galeOpening`, tier 5) at practice 30 (level 4). On the base they pass: I measured that by putting `git show HEAD` of `saved-game.ts` and of the suppression test into the worktree, running the file (exit 0, 5 pass), then restoring my versions from copies and checking the diff. Log: `.runs/executor-10/base-suppression.txt`.

## Own-work check (section 3)

- **Requirement most likely unmet:** a rank above the tier passes at one of the three character kinds (team, map run, earning loop) if the check is written for only one of them; and the „Kontra” check reads the team's skills instead of the map run's own. **Check:** the three tier refusal tests (each mutates the practice at one kind only, the others stay at level 5) and the „Kontra” refusal test (the team's character keeps the rank, the map run's character loses it). **Result:** all four fail on the base and pass after the change.
- **Second requirement:** damage of „Odskocz” from 0 where „Kontra” is bought is admitted for any amount, with or without a shield; no comparison with the ranks. **Check:** admission tests with damage 1, 2 and 7 and with a shield in the second hand. **Result:** pass after the change (they also pass on the base, as guards).
- **Mutation in the head:** removing the tier check → tier refusal tests fail; checking the team's ranks instead of the map run's → the „Kontra” refusal test fails; comparing the damage with the rank count (e.g. refusing damage 1) → the admission test with damage 1 fails; dropping the `damage > 0` condition → the admission tests with damage 0 (the „no rank” admission test) fail. Not run as a StrykerJS mutation.
- **Level boundary:** the tier test refuses level 3 for tier 4 and admits level 4 (both practice values in the same test file), so a check of `>` instead of `>=` would be caught by the admission at practice 35.

## Choices made

- **Post-loop tier check over all branches.** Rejected: a check inside the per-rank loop of `characterSkills`, because the branch's skill entry is not stored until that loop body ends. Cost if wrong: none; it costs one pass over about 70 branch ids per character at load.
- **„Kontra” identified by its branch id `counter`.** Rejected: reading the `dodgeDamage` effect from the data, which needs a lookup over `BRANCHES` per turn. Cost if wrong: a rename of `counter` breaks the compile (the id is in the `BranchId` union), so the risk is loud, not silent.
- **Fixture practice raised in `saved-game-suppression.test.mjs`** (70 → 130 for the spell tree of „Iskra”, 30 → 55 for the gust tree). The test's expectations do not depend on those values (checked: only `wrapSpell` and `sparkSpell` appear in assertions, and the assertions use the lists of suppressed skills and the result of the load, not the practice numbers). This makes the precondition meet D-494 without weakening a check. Rejected: removing the rank from the fixture (would weaken the suppression test). Cost if wrong: low.
- **Version not raised**, as the spec says: "No new key and no further raise of the version".
- **Refusal tests carry `// invariant: save-version`**; admission tests carry no invariant line; each test with a break against a decision sentence carries `// decision:` lines for D-494 or D-144 (as the testing guideline requires).

## Other places that state what changed

Search: `rg -n` over the repository's git files (excluding `.the-way`) for "current version 21", "version 21", "wersji 21", `SAVED_GAME_VERSION, 21`, for the tier rule ("tier of its skill", "poziom ... rzędu", "tierReached"), and for the Kontra rule, which lives in `D-144`.

- Changed: `tests/sim/saved-game-pieces.test.mjs` lines 281–285 (the comment and the assertion, named in the handoff); `guidelines/coding-saved-game.md` (the data-check paragraph and the rule's Decision line); `guidelines/testing.md` (the trust boundary row and its Decision list).
- Named, not changed: `tests/sim/saved-game.test.mjs` lines 2148–2276 and 2964–2982 mention version 21 as the version before the current one: these are true as they stand. `tests/sim/saved-game-spells.test.mjs:258` refuses version 21 as "version", consistent with version 22 being current. `tests/sim/previous-programs.test.mjs:74` says "the one before the current version 22", consistent.
- Named, not changed: the comment of `SAVED_GAME_VERSION` in `saved-game.ts` (version 22 history) — still true.
- The decision texts D-144 and D-494 and the tier data in `src/browser/sim/data/skills.ts` were not edited; they state the rule the code now follows.

## Defects left uncorrected

None observed in the slice. The 3 foundation-check errors above are outside the slice and were not touched (the handoff does not name them).

## Unread material

- `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:55-81`: taken from the handoff, word for word; the file itself was not opened.
- `foundations/decisions.md` D-496 (line 8192 onward): only its first line and the snippet that D-494 and the tier data name were read; the full entry was not read whole.
- `guidelines/testing.md` lines 168–246 (the table of trust-boundary rows): not read whole; read only the rows matched by a grep for `saved-game` and `save-version`, which include the row the slice changed.
- `foundations/invariants.md`: simulation-isolation, simulation-inputs, save-version read whole; the part map `simulation` entry read whole (lines 35–66).
- `src/browser/sim/data/skills.ts`: only the ranges with `tierReached`, `BranchEffect` and the `counter` and `dodging` entries were read.
- `.the-way/task-cycle/change/fix.md`, `walkthrough.md`, `ui_check.md`: not read (not in the slice's method for this stage; no walk, no screen change).

## Reach beyond the dispatch

- `tests/sim/counter.test.mjs` (template for dodge fights), `tests/sim/saved-game-spells-cast.test.mjs` (template for the document helpers), `tests/sim/understanding-fixture.mjs` and `tests/sim/catch-up.test.mjs` (`startLoop` and `completedByAll` for the earning-loop case). Why: to write the new test in the file's own style and to set up an earning loop without inventing a helper.
- `src/browser/sim/loop.ts:110-135` (`startLoop` contract) and `src/browser/sim/skills.ts` lines 1–135 and 184–196 (`tierReached`, `branchActionAvailable`): to read what the check calls.

## Working copies

- Within `.runs/executor-10/`: log files (`*.txt`, `run-focused.sh`) kept as the evidence of the checks above; the three copies I made to restore files (`saved-game.mine.ts`, `suppression.mine.mjs`, `tiers-before-prettier.mjs`) are removed after this report is written.
- The base measurement swapped two files in the worktree itself for a moment (the HEAD versions), then restored both from the copies; `git status` and `git diff` show no residue, and the commit holds my versions.
- No separate worktree or clone was made for the base check.
- `dist/` was rebuilt by the test runs; it is ignored by git.

## Searches not found or unclear

- Why the 3 foundation-check errors appear: not checked on the base; they name only test files this slice did not touch.
- Full body of D-496 (see Unread material).
