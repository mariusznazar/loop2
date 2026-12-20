# Handoff — correction 1 after the human's remarks (task podzial-game-i-run)

You are the one author, resumed for a correction. Variant of `make-change`: "a correction for the human's remarks"
(`.the-way/task-cycle/change/SKILL.md`; read the part it names for a correction whole). Worktree
`the root of the task's worktree`, branch `task/podzial-game-i-run`, head `a16485fc`
(code head `8e55e6c7`); the request is https://github.com/mariusznazar/loop2/pull/230 (open, not merged).

The remarks bind; they stand word for word in `reports/correction-1-remarks.md`
(`.runs/task-cycles/podzial-game-i-run/reports/correction-1-remarks.md`); read it whole. Summary only for routing:
fix in this request (1) the re-exports of `src/browser/sim/types.ts` — re-point the importers of the ten
re-exported types to the files the types live in, remove the re-export, import lines only; (2a) one sentence in
`guidelines/coding-simulation-module.md` (or the guideline an agent reads when it changes the simulation) that sends
a change meant not to alter play to the rule of the identical full `progression`; (2b) `src/browser/sim/loop.ts`
uses `requireSafeMoment` in place of `assertMoment` and of the check in `takeEnd`, **only if** the copies refuse
the same moments as `requireSafeMoment` and no test checks their text — the orchestrator read them: `assertMoment`
refuses the same set with the same message form (`<name>: <value> is not a safe integer moment`), and the check
in `takeEnd` does so with name `endLoopRun`, placed after the `none` early return — keep that order of effects;
no test grep found a test of the text. Verify it yourself and say in your report if a copy differs; (2c) one row
for `src/browser/sim/knowledge-seen.ts` with its status in the table "Files of this kind" of
`guidelines/coding-simulation-module.md`. Let through, do not touch: `pick-reading.ts`, the comment at `run.ts:313`,
the comment lines of 101–122 characters.

Rules: behaviour of the game does not change; the rest of the task stays binding (`task-frozen.md`: no test changes
an expectation or a check, only import lines; no file re-exports another — `types.ts` is now in scope, and after
your change `grep -rnE "^export (type )?\{|^export \* from" src/browser/sim/` must find nothing, say in the report
if it still finds something). For the row of `knowledge-seen.ts` read the file and the table's statuses and choose its
status as the table's other rows are chosen; say why. Then repeat the return step for what you touched
(`.the-way/task-cycle/skill/return_step.md`, read whole): compare the entries, the part map and every place that states
what you altered (guideline text about `types.ts` and the table), correct what no longer matches.

Checks you run (focused, with command and exit code): prettier and eslint on the changed files, `npm run --silent
typecheck`, `npm run --silent build`, `node tests/quality/eslint-size-rules.mjs`, `node --test tests/sim/*.test.mjs`
plus the changed tests of `tests/view` and `tests/balance` (one by one is fine), the three Python tests you ran
before (`tests/invariants/test_simulation_isolation.py`, `tests/quality/test_function_and_file_size.py`,
`tests/agent_workflow/test_loop2_balance_skill.py` through `npm test -- <file>`), `foundation_check.py` and
`check_instructions.py`. No full `npm test`, no `progression` (the orchestrator's), no full Stryker. Show by the same
diff check as before that, in the re-pointing commit, only import lines of tests/balance/scripts/view changed.

Commits: one for the re-pointing and the removal of the re-export (with the `types.ts` row of the table if it changes),
one for `loop.ts`, one for the guideline sentence and the new row (your split is fine if each reads alone).
Working copies: `.runs/author-correction-1/`, removed before you return (as before; the working-copies paragraph of
your first handoff still binds). Report: `.runs/task-cycles/podzial-game-i-run/reports/author-correction-1-report.md`
with checks, own-work check, Defects left uncorrected, the return-step items, Unread material, Searches not found or
unclear, working copies. Return status, commits, check result, report path.
