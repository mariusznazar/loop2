# Executor report: slice 10

**Status:** done

Worktree `.runs/worktrees/skutki-w-walce-i-czary-s10`, branch `task/skutki-w-walce-i-czary-slice-10`, base `ef698097`.

## Commits and files

- `efb0f910` test: add three reference programs that cast „Żar” and „Szron” (slice 10, D-581)
- `ff80bba2` docs: count the 45 reference programs in the balance skill (slice 10)

| File | Added | Removed |
|---|---|---|
| `tests/sim/reference-programs.mjs` | 70 | 31 |
| `AGENTS.md` | 1 | 1 |
| `.claude/skills/loop2-balance/SKILL.md` | 4 | 4 |
| `.agents/skills/loop2-balance/SKILL.md` | 4 | 4 |

- Added `wastelandDenEmber`, `wastelandDenFrost`, `ravineFrostEmber`, with the action notations `ember` and `frost`, and their lines at the end of `REFERENCE_PROGRAMS`, `REFERENCE_PROGRAM_MAPS` and `REFERENCE_PROGRAM_NEEDS` (`strongerSpark` alone). At the end, so no existing label `P1`..`P42` moves.
- The list of decisions that need a full measurement gained D-581 in `AGENTS.md` and both skill copies.
- No test of the balance instrument that counts the programs by hand failed.

## `fullUnderstanding` and the measured character

`balance/engine.mjs` `fullUnderstanding` returns `Object.keys(ACTIONS)` for actions and `Object.keys(SKILLS)` for trees, so `ember`, `frost` and their trees are in it. `buildSkills` takes the predispositions of `CREATED_ARCHETYPE`, the mage. No change needed.

## Each program casts its spells

Probe `reports/executor-10-probe.mjs` (run as `node .runs/executor-10/probe.mjs` from the worktree root; its imports are relative to that place), exit 0. It steps seeds 1-10 with `makeState`/`startOf` of the engine and `stepMinute`, one rank of `strongerSpark`, the take list in the chest, and sums `lastCombat.result.ruleStarts` of the rules of „Walka”.

| Program | Fights | Starts | Seeds of 10 with a cast |
|---|---|---|---|
| `wastelandDenEmber` | 14 | ember 20, spark 59, strike 1 | ember 10 |
| `wastelandDenFrost` | 10 | frost 20, spark 42, strike 58 | frost 10 |
| `ravineFrostEmber` | 33 | frost 45, ember 39, spark 42, strike 68, kick 1 | frost 10, ember 10 |

These runs use a character with no practice from earlier maps, so their outcomes (mostly deaths) say nothing of the maps' balance. The full `progression` was not run (forbidden to the slice); the change of the reference programs needs it before the merge.

The `trace` command of the instrument (5 seeds per program, exit 0) prints no combat turns, so it could not show the casts.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/balance/progression-character.test.mjs` | 0 |
| `npm test -- tests/balance/engine.test.mjs` | 0 |
| `npm test -- tests/balance/agreement.test.mjs` | 0 |
| `npm test -- tests/sim/acceptance.test.mjs` | 0 |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` (again after the second commit) | 0, 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn) |
| `npm test -- tests/balance/cli.test.mjs` | 0 |
| `npm test -- tests/balance/check-map.test.mjs` | 0 |
| `npm test -- tests/balance/progression.test.mjs` | 0 |
| `npx --no-install eslint tests/sim/reference-programs.mjs` | 0 |
| `npx --no-install prettier --check tests/sim/reference-programs.mjs AGENTS.md` | warning for `AGENTS.md` alone; the `.mjs` passes. Not measured on the base; D-32 names TS/JS, not Markdown |
| `python -B .the-way/elements/common/foundation_check.py` (not in the slice's Checks) | 1, 17 errors. The ones read cite files under `tests/` and `foundations/` that this slice did not change. Not measured on the base |

Not run: the full gate and the full `progression` (handoff); `pieces.test.mjs` (red before, handoff); `campaign`, `threads`, `progression-feed` tests (they inject their own programs or name fixed ones; left to the gate).

## Own-work check

Requirement: each new program is its model except the named rules, and no existing program changed. Check: compared `REFERENCE_PROGRAMS` of the base and of the change as JSON. Result: 42 old, 45 new, none of the old changed; the „Walka” rules are `ember,spark,strike,kick`, `frost,spark,strike,kick` and `frost,ember,spark,strike,kick`, all „Zawsze”; `ravineFrostEmber` outside „Walka” equals `forestDeepSparkBest`.

**Walk:** the change alters no behaviour a player sees; it adds programs of the tests and the balance instrument and a line of instructions.

## Reach beyond the dispatch

- `balance/engine.mjs` (`runOnce`, `startOf`, `makeState`), `src/browser/sim/types.ts` (`CombatResult.ruleStarts`): to write the probe.
- `src/browser/sim/data/actions.ts`, the entries `ember` and `frost`: to confirm the action identifiers.
- `foundations/decisions.md` D-425: the file stands over 800 lines, but the limit on a file is off under `tests/`, so no move was needed.
- `package.json`, the `balance` command table of the skill: to run the instrument.

## Working copies

`.runs/executor-10/` in the slice's worktree (the edit script, a copy of the base's program file, check logs, traces, the probe): removed. The probe is kept in `reports/executor-10-probe.mjs`.

## Other places that state what changed

- Searched the list of decisions (`D-498|D-562`): `AGENTS.md:19` and line 446 of both skill copies; all changed.
- Searched the count of programs (`42 programs`, `42 reference programs`): line 132 of both skill copies states the count of today, changed to 45. Lines 527 and 530 of both copies are records of measured times with 42 programs; left as they are. The „about 1 minute 20 seconds” of line 132 was measured with 42 programs and was not measured again.
- Searched `withSparkInCombat` (renamed to `withSpellsInCombat`): no place left.
- Repeats merged, within the program file: the take list and map of the legowisko programs into `denProgram` (`wastelandDenFight`, `wastelandDenGust` and the two new ones), the settled program with spells into `settledSpellProgram` (`forestDeepSparkBest`, `ravineFrostEmber`). The older programs keep their content.

**Unread material:** none of the named passages; `foundations/decisions.md` D-581 was read in the output of the handoff's ranges.

**Searches not found or unclear:** none.

## Choices

- Merged the programs into two helpers, against copying the take lists once more. Cost if wrong: a later change of one model changes its variants with it, which is what „derived from its model” asks.
- Added D-581 alone to the list, as the plan's „new entry on the five branches”; the entry of „Tańszy szron” was not added. Cost if wrong: one identifier missing from the list.
