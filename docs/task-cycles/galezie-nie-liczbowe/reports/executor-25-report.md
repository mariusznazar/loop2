# Executor report — Slice 25

**Status:** done with concerns

**Concern:** one test of `tests/sim/` was red in the batch run (`cheaper-spells.test.mjs`, "each new branch stands after the branches of its tree of its tier, in the order of the data"). It is fixed in this slice, in a file the Change did not name, as a list of content (see the section "Test repaired outside the Change"). The file is named here; it was red on the base too.

## Commit

- `cc71bc48` on `task/galezie-nie-liczbowe`, base `80a66590`. Not pushed.

## Files changed

| File | Added | Removed |
|---|---|---|
| `stryker.config.json` | 9 | 0 |
| `guidelines/coding-simulation-module.md` | 2 | 0 |
| `AGENTS.md` | 1 | 1 |
| `.claude/skills/loop2-balance/SKILL.md` | 1 | 1 |
| `.agents/skills/loop2-balance/SKILL.md` | 1 | 1 |
| `tests/sim/cheaper-spells.test.mjs` | 1 | 0 |

Total: 15 added, 3 removed. The two balance skill copies are byte-equal before and after (checked with `cmp` before the edit; both got the same edit).

## What changed

- `stryker.config.json`: the nine `tests/sim/*.test.mjs` files missing from `tap.testFiles` are added in alphabetical order: `attack-possible`, `branch-condition`, `dismantle`, `great-renewal`, `paw-kick`, `saved-game-meal`, `summon`, `throw`, `warm-meal`.
- `guidelines/coding-simulation-module.md`: table "Files of this kind" gains `src/browser/sim/attack-cooldown.ts` and `src/browser/sim/branch-actions.ts`, both status `copy`, decision `—`, the same as the rows around them. Both files exist.
- `AGENTS.md` line 19 and the two `loop2-balance/SKILL.md` copies (line 446): the list of price decisions reads `… D-562, D-581, D-772)`.
- `tests/sim/cheaper-spells.test.mjs`, line 111–116: the expected order of `senseSpell` gains `"summoning"` between `"widerSense"` and `"cheaperSense"`.

## Measures and checks

- Before the change, the set comparison of `tests/sim/*.test.mjs` (minus `rules.test.mjs`) against `tap.testFiles` showed nine missing names. That is the base's red state of `test_mutation_test_selection.py`.
- `src/browser/sim/data/skills.ts`: 723 lines (the rule is at most 760). Not changed by this slice.

| Check | Command | Result |
|---|---|---|
| Stryker list | `python -B tests/quality/test_mutation_test_selection.py` (through the queue) | exit 0, 1 test OK (was red on the base: 9 missing) |
| Balance skill | `python -B tests/agent_workflow/test_loop2_balance_skill.py` | exit 0, 3 tests OK |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn, 134 info |
| Function and file size | `python -B tests/quality/test_function_and_file_size.py` (through the queue) | exit 0 |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| Build | `npm run build` (directly, 15.7 GB free) | exit 0 |
| Sim and view tests, once each | `node --test --test-concurrency=2` over the 412 `tests/sim/*.test.mjs` and `tests/view/*.test.mjs` files, in 17 batches of 25 (last batch 12 files), each through the queue, each started with at least 5 GB free | 6149 tests run, 6148 pass, 1 red in batch 01 (see below) |
| Repaired file alone | `node --test --test-concurrency=2 tests/sim/cheaper-spells.test.mjs` (directly) | exit 0, 6 of 6 pass |

Batch results: batch-00 433/433, batch-01 425/426, batch-02 352/352, batch-03 345/345, batch-04 269/269, batch-05 373/373, batch-06 308/308, batch-07 279/279, batch-08 351/351, batch-09 348/348, batch-10 493/493, batch-11 278/278, batch-12 464/464, batch-13 375/375, batch-14 659/659, batch-15 230/230, batch-16 166/166.

Not run: `tests/browser/` (outside this slice's Checks; no browser was started). `npm test` and the full gate were not run, as the handoff says.

## Red test and its repair

- Test: `tests/sim/cheaper-spells.test.mjs:91`, "each new branch stands after the branches of its tree of its tier, in the order of the data".
- Failure: the `senseSpell` order is `furtherSense, widerSense, summoning, cheaperSense`; the test expected it without `summoning`.
- Result on the base: red too. The cause is in the data, not in this slice: `src/browser/sim/data/skills.ts:638` already has `summoning: BRANCHES_WITHOUT_NUMBER.summoning` (`branches-without-number.ts:49`, tier 4, "Przywołanie", D-775), and `git show 80a66590:src/browser/sim/data/skills.ts` contains it. This slice changes no file the test reads, so the base result equals the worktree result.
- Repair: the expected list gets `"summoning"` between `"widerSense"` (tier 3) and `"cheaperSense"` (tier 6). The order follows the rule the test's own comment cites (D-496: a new branch stands after today's branches of its tier, in tier order), and `summoning` has tier 4.
- The expected value was not weakened: the test still checks the full order.
- Cause: the list of order was not brought to the branch that D-775 added. Cost if wrong: if `summoning` belonged at another place, the test would now hide that; the tier 4 in the data puts it between tiers 3 and 6, which is what the test checks.

## Reaches beyond the dispatch

- `task.md:340` and the handoff's passages: read as given.
- `.the-way/AGENTS.md` and the commit rules: read by the hooks as they fired; nothing in them changed this slice.
- No reach into other files of the task cycle.

## Working copies

- No worktree or clone was made. The working directory `.runs/executor-25/` (lists, logs) was removed. The logs the report needs are kept in `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-25-evidence/` (`batch-01.log`, `cheaper-spells-rerun.log`, `quality-mutation.log`, `quality-size.log`, `balance-skill.log`, `instructions.log`, `foundation.log`, `build.log`).

## Other places that state what changed

Searched for: the list of price decisions, by `D-581`, over all tracked files outside `.the-way` (`git ls-files` piped to `rg -l`). The list itself is in `AGENTS.md:19` and `.claude/skills/loop2-balance/SKILL.md:445-446` and `.agents/skills/loop2-balance/SKILL.md:445-446`; all three changed (D-772 added). Other hits cite D-581 as a decision in code or in the decision log (`src/browser/sim/combat-spells.ts`, `src/browser/sim/data/branch-effects.ts`, `tests/sim/effect-branches.test.mjs`, `tests/sim/spells-data.test.mjs`, `foundations/decisions.md`); they are citations, not the list, and are not changed.

Searched for: the mutation list and its companion statements, by `tap.testFiles`, `rules.test.mjs` and `Files of this kind` over tracked files. `guidelines/testing.md:325-333` describes the mutation list in general terms (`tests/sim/*.test.mjs` except `rules.test.mjs`); it names no file and needs no change. Not changed. The simulation table is `guidelines/coding-simulation-module.md`, changed (two rows). The other `Files of this kind` tables belong to other kinds of code and list no simulation file.

Searched for: `branches-of-making.ts`, `summoning` and `sense-renew` in the tracked files, to see whether another list names the simulation branch files. `guidelines/coding-content-data.md:21` lists `src/browser/sim/data/branches-of-making.ts`, which exists; no change needed for this slice.

Not found or unclear: none.

## Defects left uncorrected

- None outside this slice's Change. The one red test (above) was repaired as described.

## Unread material

- `foundations/decisions.md:1355-1371` (D-94) read as the range given; the whole decision was read.
- `foundations/invariants.md:1477-1486` read as the range given.
- `guidelines/testing.md` read as ranges 1-154 and 284-592, as the handoff gives.
- `guidelines/coding.md` read whole.
- Nothing else of the handoff's list was left unread.

## Choices

- The nine files of the stryker list are added in alphabetical order, not appended at the end: the list is sorted and the test compares sets only.
- The table rows for the two new files use status `copy`, as the neighbouring rows do. Rejected: `do not copy`, which the rows for `loop.ts` and `skills.ts` use; neither file is a loop or the skills data, so `copy` is the default.
- For the failing order test: repaired the list (chosen) rather than leaving it red. The handoff allows the repair only where it is a list of content in a file named here, which holds.
