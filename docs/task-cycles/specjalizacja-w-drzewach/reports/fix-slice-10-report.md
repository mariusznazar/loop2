# Fix report: slice 10, findings of the review

**Status:** done
**Commit:** `2711b13d` on `task/specjalizacja-w-drzewach`, on top of `4d46f926`. The worktree is clean after the commit.

## Findings

### I1. `tests/view/combat-line-spells.test.mjs` passes on the base and fails on the head — fixed

- The case „an encounter loaded from a saved game reads the same words, the character's order and the lost turn kept” gave `sparkSpell` practice 70 with `firstBlow` (tier 5) and `gustSpell` practice 30 with `galeOpening` (tier 5). Both are level 4, so the new tier check refused the document.
- Fix: practice 70 → 130 on line 213 and 30 → 55 on line 214, the same values the slice uses in `saved-game-suppression.test.mjs`. No expectation of the case reads those numbers.
- Reviewer's probe reproduced: the fix makes the file exit 0.

## Checks (command, exit code)

1. `node scripts/build.mjs` — exit 0 (log `.runs/fix-slice-10/build.txt`).
2. `npm test -- tests/view/combat-line-spells.test.mjs` — exit 0.
3. `npx prettier --check tests/view/combat-line-spells.test.mjs` — exit 0.
4. Every test that names the saved-game load: `rg -l "loadSavedGame|savedGame\(|saved-game\.js|/api/saved-game" tests` gives 38 `*.test.mjs` files plus Python files. All 38 `.mjs` files run together with `node --test <files>` after the build: exit 0, 1199 tests pass, 0 fail (log `.runs/fix-slice-10/mjs-run.txt`, file list `.runs/fix-slice-10/mjs-files.txt`).
   - Caveat: this runs them through `node --test` directly, not through `scripts/test.py`, so the view tests that the gate runs under a memory-limit wrapper were not run in that wrapper. The per-file `npm test` for `combat-line-spells` did use the gate's path.
5. Python tests from the same search, each via `npm test -- <file>`: `tests/invariants/test_character_team.py` exit 0; `tests/invariants/test_program_closed_lists.py` exit 0; `tests/deploy/test_account_storage.py` exit 0. `tests/invariants/program_fixture.py` is a helper, not a test, so it was not run.

Not run: the full gate `npm test` (held back by the orchestrator); the foundation check was not rerun in this fix, as the fix changes only a test fixture.

## Defects left uncorrected

None found in this fix. The three foundation-check errors reported in the slice report (in `tests/view/character-screen.test.mjs:415`, `knowledge-screen.test.mjs:410`, `maps-screen.test.mjs:1446`) remain; they are outside this fix and were not examined.

## Unread material

- `.runs/task-cycles/specjalizacja-w-drzewach/reports/slice-10-findings.md`: read whole.
- `.runs/task-cycles/specjalizacja-w-drzewach/reports/fix-slice-10-handoff.md`: read whole.
- `.the-way/task-cycle/change/fix.md`: read whole after the commit was made, as the fix variant names it. It asks for each finding to be fixed or contested with its check, which this report gives. The fix itself is one fixture change, so no growth beyond the finding.

## Other places that state what changed

- None. The fix changes two numbers in one test fixture and states nothing else.

## Searches not found or unclear

- None. The search for saved-game-loading tests was run as the handoff gives it.

## Working copies

- `.runs/fix-slice-10/` holds only logs and the list of test files. No copy of the repository or of a file was made, so nothing needs removing.
