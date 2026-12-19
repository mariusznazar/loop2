# Handoff — executor of slice 2, task "edycja-reguly"

The person who requested the cycle delegated intermediate choices to the cycle's orchestrator; nothing here is that person's approval.

- Worktree (work only from its root): `the worktree's root`, branch `task/edycja-reguly`. `node_modules` is installed there. Process pin `33adedc82603015eea7cce7fbf9cb005dfd78bf4` in `.the-way`.
- Your stage and variant: slice 2 of the plan, with `make-change`: "a slice, or the retry of a slice". Read WHOLE `.the-way/task-cycle/change/SKILL.md` and follow it; read `.the-way/task-cycle/change/slice.md` for how a slice is read, and the other files of that directory (`walkthrough.md`, `ui_check.md`) when your slice's section or the method sends you to them. You are not a skill: you read the method as a file.
- Boundary: make the slice's *Goal* within its *Change*, commit by path (`git add <file> ...`, never `-A`), return. You make no other slice, you do not write foundation entries (the foundation step has written them), and you do not start a review.
- Report path (input of the cycle's scripts; the name starts with your stage): `.runs/task-cycles/edycja-reguly/reports/executor-2-report.md`. Its mandatory sections include **Unread material**, **Searches not found or unclear**, **Other places that state what changed** and your own-work check (as the method gives); `none` is an answer.
- Directory for your working copies: `.runs/executor-2/` under the worktree.
- Task, plan and other files of the record directory are not yours to read unless a line below or your *Read* names them. The frozen task is `.runs/task-cycles/edycja-reguly/task-frozen.md`; the plan is `.runs/task-cycles/edycja-reguly/plan.md`.
- Checks you run: the focused checks of your *Checks* (each with command and exit code in your report). The full gate (`npm test` with no file, the whole suite) is NOT yours: the cycle holds it back until a start signal and runs it itself. Where a *Checks* line runs `npm test -- <file>` it runs that file alone. A test that fails on the slice's base too is none of your slice's unless its *Goal* names it (see `slice.md`); measure it on the base.
- Risk of the slice: none.
- Walk: this slice has none.

Copied word for word from the cycle's rules ("Working copies"):

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## The slice, copied word for word from the plan

### Slice 2 — The mark of each condition from the function that picks the rule

- **Goal:** `judgeProgram` in `src/browser/sim/program.ts`, the one function the pick, the combat pick and what the program shows beside its rules come from, gives besides the bar of each rule and rule group whether each condition of its condition holds now — every condition of the closed list in the shape of its condition, those in brackets and those after one that already decided their list included, each counted as the pick counts it (Choices: marks from the pick). `ruleSigns` hands them on with the judgement, so `src/browser/sim/game.ts`, at the threshold of a file, does not change. The pick itself, its winner and its bars do not change. The invariant of Foundation entries, row 24 says the marks come from that function.
- **Change:** `src/browser/sim/program.ts` · `tests/sim/condition-marks.test.mjs`
- **Read:** `.runs/task-cycles/edycja-reguly/task-frozen.md:56-56` To do · `.runs/task-cycles/edycja-reguly/task-frozen.md:262-263` Decisions in play · `.runs/task-cycles/edycja-reguly/task-frozen.md:297-298` Decisions in play · Foundation entries, row 7 · Foundation entries, row 24 · `foundations/decisions.md:9371-9402` D-491 · `foundations/decisions.md:865-882` D-425 · `src/browser/sim/game.ts:206-251` · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/condition-marks.test.mjs`, written first and failing before the change · `npm test -- tests/sim/rule-signs.test.mjs` · `npm test -- tests/sim/joined-program.test.mjs` · `npm test -- tests/invariants/test_program_rule_pick.py` · `npm test -- tests/quality/test_function_and_file_size.py` — no function or file of this slice's *Change* named · `npx eslint src/browser/sim/program.ts tests/sim/condition-marks.test.mjs` · `npx prettier --check src/browser/sim/program.ts tests/sim/condition-marks.test.mjs`
- **Depends on:** Foundation entries, rows 7 and 24

## Foundation entries named in your section (read each whole, by its range at the current head)

- Foundation entries row 7: D-300 — What does the program editor show beside a condition? — written; now at `foundations/decisions.md:10794-10808`
- Foundation entries row 24: rule-state-from-pick — written; now at `foundations/invariants.md:1228-1237`


## Choices of the plan your Goal names (copied)

| Marks from the pick: `judgeProgram` in `src/browser/sim/program.ts` gives whether each condition of each rule and rule group holds, in the shape of its condition, every condition counted as the pick counts it, none skipped after its list decided; `ruleSigns` hands them on unchanged | a second function beside `judgeProgram` | marks that could disagree with the pick, against the invariant `rule-state-from-pick` |

## Reading

Read what your *Read* names: the passages of the frozen task by their line ranges, the ranges of code and tests, and the guideline files each WHOLE. A range of code or tests is as it stands at your base; if an earlier slice moved it, find it again by its name. Every file you change you read whole before changing it (the method says so).

## Return

Status (`done`, `done with concerns`, `questions`, `returned`, `blocked`), commits, a one-line check result naming what failed or did not run, the report path, questions and concerns, **Unread material**, **Searches not found or unclear**.
