FAIL 4d46f9261f376263a49673b83be6fca76b107ba1

# Review of slice 10: the load refuses a rank above its tier and a dodge's damage with no „Kontra”

Range `262253f9..4d46f926`, one commit. The two checks in `src/browser/sim/saved-game.ts` do what the slice asks. The slice cannot be taken as it stands: it turns a passing test of the gate red.

Counts: 1 blocking, 3 Minor, 0 out of scope.

## Important (blocking)

### I1. `tests/view/combat-line-spells.test.mjs` passes on the base and fails on the head

- **Place:** `tests/view/combat-line-spells.test.mjs:213-214`, the case „an encounter loaded from a saved game reads the same words, the character's order and the lost turn kept”.
- **What is wrong:** its fixture gives `sparkSpell` practice 70 with `firstBlow`, and `gustSpell` practice 30 with `galeOpening`. Both are level 4, and both branches stand in tier 5 (D-496). The new check at `saved-game.ts:503-504` refuses the document, so the case fails with `{"ok":false,"reason":"shape"}`.
- **Why it matters:** the full gate (`npm test`) would be red on this head. The case holds that a loaded encounter reads the same words (D-213, D-147), and today it asserts nothing past the load. The plan and the executor's report name only `saved-game-suppression` and `saved-game-pieces`. The executor ran no view test.
- **Evidence:** `node --test tests/view/combat-line-spells.test.mjs` after `node scripts/build.mjs` exits 0 at `262253f9` and 1 at `4d46f926`.
- **Probe of the fix:** practice 70 raised to 130 on line 213 and 30 raised to 55 on line 214 (the same values the slice uses in the suppression test) makes the file exit 0. No expectation of the case reads those numbers.
- Contradiction: no

## Minor

### M1. The header of the new test states the wrong rank count of „Kontra”

`tests/sim/saved-game-tiers.test.mjs:7-8` says „Kontra” „costs 2 for its one rank (D-496, D-498)”. It has two ranks at prices 2, 2 (D-498; `costs: [2, 2]` in `src/browser/sim/data/skills.ts`). The one-rank branch of that tree is „Zwinny odskok”. A reader would take the sentence as fact about the data.

### M2. A test comment names the bug backwards

`tests/sim/saved-game-tiers.test.mjs:190-191` says „Catches a load that admits the map run's character's ranks the team's character lacks”. The case asserts that the load admits them, so what it catches is a load that **refuses** them.

### M3. `decision:` lines on admission cases that hold nothing of the quoted sentence

The clearest is line 243, on „a dodge's damage is admitted … with a shield or without”. It quotes D-144's „only while the character holds no shield in the second hand”, while the case pins that the load admits damage with a shield. Code that goes against that clause (a „Kontra” that hurts with a shield) does not fail this case. A later search of the tests for D-144 would read the shield clause as held here. Lines 193 (D-494) and 229 (D-144) are of the same kind: their cases guard against over-refusal, which the quoted sentences do not speak of. `.the-way/task-cycle/change/SKILL.md` gives the line only to a test whose break is code going against the sentence.

## What was checked and holds

- **Reach of the tier check:** `characterSkills` has two callers, the team's characters and `plainMapRun`, which serves the manual map run and every earning loop. A combat result holds no skills.
- **No refusal of a state the game makes:** ranks are written only by `buyBranch`, which checks `tierReached`. Practice never falls except at a death with no use of resurrection left, which empties the ranks too. A map run copies the skills at its start, `lastCombat` starts `null` in a new run, and combat is the only source of dodge damage and reads that run's skills.
- **Crafted input at the trust boundary:** the new code reads only values already validated (own keys through `oneOf`, whole practice, finite damage from 0) and goes through `refuse()`. No map suppresses `dodging`, so the unsuppressed read of „Kontra” opens nothing there.
- **Admissions the spec asks for:** any damage from 0 with „Kontra”, with a shield or not; skills of a map run's character that differ from the team's.
- **Version:** stays 22, and no key is added.
- **Guidelines:** both new checks are named in `guidelines/coding-saved-game.md`; the row of `guidelines/testing.md` names the new file and its case names match. `saved-game.ts` is a standing size exception (D-425). The new refusal cases carry `// invariant: save-version`. No invariant test changed its expectation; the version case of `saved-game-pieces` moved to 22 as the version did.
- **Fixture change in `saved-game-suppression.test.mjs`:** only practice rose; no assertion changed.

## Declined to judge

- The 3 errors of `foundation_check.py` in `character-screen`, `knowledge-screen` and `maps-screen` tests: files this slice does not touch (left to slices 12 and 15 by the handoff).
- The judging cache of the browser view, named as a trust boundary of the cycle: the slice changes nothing there.

## Checks

Run in a copy at the head unless said otherwise.

| Command | Exit | Result |
|---|---|---|
| `git rev-parse HEAD` (task worktree) | 0 | `4d46f926…`, as given |
| `node scripts/build.mjs` | 0 | built |
| `node --test` over the 38 `tests/**/*.test.mjs` that name the saved-game load, save or route (`rg -l "loadSavedGame\|savedGame\(\|saved-game\.js\|/api/saved-game"`) | 1 | one failure, I1; includes the handoff's `saved-game*` and `previous-programs` files |
| `node --test` over 18 further view and sim files (judging cache, run screen, state store, maps screen, program panel, take-back, tiers, counter, copy among them) | 0 | passed |
| `node --test tests/view/combat-line-spells.test.mjs` at `262253f9`, then at the head | 0, then 1 | I1 |
| the same with the two practice values raised (probe) | 0 | I1's fix |
| `python -B tests/invariants/test_character_team.py` · `test_program_closed_lists.py` · `test_simulation_inputs.py` · `test_simulation_isolation.py` | 0 each | passed |
| `python -B tests/quality/test_mutation_test_selection.py` | 0 | passed |
| `node node_modules/prettier/bin/prettier.cjs --check` on the five changed code files | 0 | formatted |
| `node node_modules/eslint/bin/eslint.js src/browser/sim/saved-game.ts tests/sim/saved-game-tiers.test.mjs` | 0 | clean |
| `python -B .the-way/instruction-files/check_instructions.py` (task worktree) | 0 | 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` (task worktree) | 1 | 3 errors, those under Declined to judge |
| `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/saved-game.ts:501-504,src/browser/sim/saved-game.ts:1091-1096"` | 0 | 28 mutants, 28 killed, 0 survived; the dry run of all 103 sim test files passed; 5 min 23 s |

Not run: the full gate (`npm test`), held back by the cycle. The handoff's `npm test -- <file>` checks ran as `node --test` after the build.

## Reach beyond the dispatch

- `foundations/decisions.md` D-498 (prices of „Kontra”, to check the test header) and D-425 (the size exception of `saved-game.ts`); D-495 and D-496 read with the range of D-494.
- `src/browser/sim/combat.ts`, `loop.ts`, `game.ts`, `run.ts`, `understanding.ts`, `data/skills.ts`, `data/maps.ts`: the writers of skills and of combat records, to look for a state the game makes and the load would refuse.
- `tests/view/combat-line-spells.test.mjs` and the other tests that load a saved game, for the same reason.
- `.the-way/task-cycle/change/SKILL.md` on the `decision:` line.

## Working copies

- `.runs/review-slice-10/wt`, a detached worktree of the head with a plain copy of `node_modules` (no `npm ci`), and the logs and probe diff beside it in `.runs/review-slice-10/`: removed (`git worktree remove --force`, `git worktree prune`, then the directory). The task worktree is clean at the head.

## Unread material

- `.runs/task-cycles/specjalizacja-w-drzewach/task.md`: lines 1-153 of 324 read; the rest not read. The rows the slice names are in the handoff.
- `.runs/task-cycles/specjalizacja-w-drzewach/spec.md`: the passage taken from the handoff word for word; the file not opened.

## Searches not found or unclear

none
