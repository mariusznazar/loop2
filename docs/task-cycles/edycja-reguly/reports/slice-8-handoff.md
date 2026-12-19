# Handoff — executor of slice 8, task "edycja-reguly"

The person who requested the cycle delegated intermediate choices to the cycle's orchestrator; nothing here is that person's approval.

- Worktree (work only from its root): `the worktree's root`, branch `task/edycja-reguly`. `node_modules` is installed there. Process pin `33adedc82603015eea7cce7fbf9cb005dfd78bf4` in `.the-way`.
- Your stage and variant: slice 8 of the plan, with `make-change`: "a slice, or the retry of a slice". Read WHOLE `.the-way/task-cycle/change/SKILL.md` and follow it; read `.the-way/task-cycle/change/slice.md` for how a slice is read, and the other files of that directory (`walkthrough.md`, `ui_check.md`) when your slice's section or the method sends you to them. You are not a skill: you read the method as a file.
- Boundary: make the slice's *Goal* within its *Change*, commit by path (`git add <file> ...`, never `-A`), return. You make no other slice, you do not write foundation entries (the foundation step has written them), and you do not start a review.
- Report path (input of the cycle's scripts; the name starts with your stage): `.runs/task-cycles/edycja-reguly/reports/executor-8-report.md`. Its mandatory sections include **Unread material**, **Searches not found or unclear**, **Other places that state what changed** and your own-work check (as the method gives); `none` is an answer.
- Directory for your working copies: `.runs/executor-8/` under the worktree.
- Task, plan and other files of the record directory are not yours to read unless a line below or your *Read* names them. The frozen task is `.runs/task-cycles/edycja-reguly/task-frozen.md`; the plan is `.runs/task-cycles/edycja-reguly/plan.md`.
- Checks you run: the focused checks of your *Checks* (each with command and exit code in your report). The full gate (`npm test` with no file, the whole suite) is NOT yours: the cycle holds it back until a start signal and runs it itself. Where a *Checks* line runs `npm test -- <file>` it runs that file alone. A test that fails on the slice's base too is none of your slice's unless its *Goal* names it (see `slice.md`); measure it on the base.
- Citations: the final gate runs `python -B .the-way/elements/common/foundation_check.py`, which checks every line `decision:` and `invariant:` of the tests against the foundation. Whether or not your *Checks* list it, run it and make it list no failure in any file you change or create: each quotation must begin a sentence of a binding sentence of the entry it names (as the foundation now holds it). Failures in files you do not change are later slices'.
- Risk of the slice: none.
- Walk: this slice has none.

Copied word for word from the cycle's rules ("Working copies"):

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## The slice, copied word for word from the plan

### Slice 8 — Tests first: „Objaśnienia” in the header of the program

- **Goal:** The tests say what Slice 9 makes, and fail until it: the header of the program on the screen of a map run and on Programy holds the shared switch of a setting „Objaśnienia”, one setting for both screens, on by default and remembered by the browser under the key of today, and the window of a rule holds no switch; while it is on, each cell of a pick shows its description under its name, and while it is off none does. The case of `tests/view/shared-controls.test.mjs` that reads „Opisy” in the window of a rule through `RuleWindowTop` reads „Objaśnienia” in the header of the program instead, so the file no longer imports `rule-window.js`; `tests/view/rule-panel-descriptions.test.mjs` and `tests/view/descriptions-game.test.mjs` read the switch in the header. The `decision:` lines quote the sentences of Foundation entries, rows 8 and 28. `tests/view/shared-controls.test.mjs`, `tests/view/rule-panel-descriptions.test.mjs` and `tests/view/descriptions-game.test.mjs` fail until Slice 9.
- **Change:** `tests/view/shared-controls.test.mjs` · `tests/view/rule-panel-descriptions.test.mjs` · `tests/view/descriptions-game.test.mjs`
- **Read:** `tests/view/shared-controls.test.mjs:1-60` · `tests/view/shared-controls.test.mjs:3620-3710` · `.runs/task-cycles/edycja-reguly/task-frozen.md:89-92` To do · `.runs/task-cycles/edycja-reguly/task-frozen.md:264-265` Decisions in play · Foundation entries, row 8 · Foundation entries, row 28 · `src/browser/view/rule-window.tsx:70-185` · `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md`
- **Model:** same — tests that fix the behaviour a later slice makes, written against no code yet
- **Risk:** none
- **Checks:** `npm test -- tests/view/rule-panel-descriptions.test.mjs`, `npm test -- tests/view/descriptions-game.test.mjs` and `npm test -- tests/view/shared-controls.test.mjs` run and fail only in the cases of the switch · `python -B .the-way/elements/common/foundation_check.py` — no failure of a citation in a file of this slice's *Change* · `npx prettier --check tests/view/shared-controls.test.mjs tests/view/rule-panel-descriptions.test.mjs tests/view/descriptions-game.test.mjs`
- **Depends on:** Foundation entries, rows 8 and 28

## Foundation entries named in your section (read each whole, by its range at the current head)

- Foundation entries row 8: D-486 — How does the player read what the colours of a program's rules mean and what an action, a condition and an item are before picking one? — written; now at `foundations/decisions.md:11342-11360`
- Foundation entries row 28: D-501 — Which shared controls besides the button, the fields and the pick cell do the screens build on? — written; now at `foundations/decisions.md:5759-5775`


## Choices of the plan your Goal names (copied)

(none)

## Reading

Read what your *Read* names: the passages of the frozen task by their line ranges, the ranges of code and tests, and the guideline files each WHOLE. A range of code or tests is as it stands at your base; if an earlier slice moved it, find it again by its name. Every file you change you read whole before changing it (the method says so).

## Return

Status (`done`, `done with concerns`, `questions`, `returned`, `blocked`), commits, a one-line check result naming what failed or did not run, the report path, questions and concerns, **Unread material**, **Searches not found or unclear**.
