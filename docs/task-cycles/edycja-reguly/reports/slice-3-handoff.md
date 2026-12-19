# Handoff — executor of slice 3, task "edycja-reguly"

The person who requested the cycle delegated intermediate choices to the cycle's orchestrator; nothing here is that person's approval.

- Worktree (work only from its root): `the worktree's root`, branch `task/edycja-reguly`. `node_modules` is installed there. Process pin `33adedc82603015eea7cce7fbf9cb005dfd78bf4` in `.the-way`.
- Your stage and variant: slice 3 of the plan, with `make-change`: "a slice, or the retry of a slice". Read WHOLE `.the-way/task-cycle/change/SKILL.md` and follow it; read `.the-way/task-cycle/change/slice.md` for how a slice is read, and the other files of that directory (`walkthrough.md`, `ui_check.md`) when your slice's section or the method sends you to them. You are not a skill: you read the method as a file.
- Boundary: make the slice's *Goal* within its *Change*, commit by path (`git add <file> ...`, never `-A`), return. You make no other slice, you do not write foundation entries (the foundation step has written them), and you do not start a review.
- Report path (input of the cycle's scripts; the name starts with your stage): `.runs/task-cycles/edycja-reguly/reports/executor-3-report.md`. Its mandatory sections include **Unread material**, **Searches not found or unclear**, **Other places that state what changed** and your own-work check (as the method gives); `none` is an answer.
- Directory for your working copies: `.runs/executor-3/` under the worktree.
- Task, plan and other files of the record directory are not yours to read unless a line below or your *Read* names them. The frozen task is `.runs/task-cycles/edycja-reguly/task-frozen.md`; the plan is `.runs/task-cycles/edycja-reguly/plan.md`.
- Checks you run: the focused checks of your *Checks* (each with command and exit code in your report). The full gate (`npm test` with no file, the whole suite) is NOT yours: the cycle holds it back until a start signal and runs it itself. Where a *Checks* line runs `npm test -- <file>` it runs that file alone. A test that fails on the slice's base too is none of your slice's unless its *Goal* names it (see `slice.md`); measure it on the base.
- Citations: the final gate runs `python -B .the-way/elements/common/foundation_check.py`, which checks every line `decision:` and `invariant:` of the tests against the foundation. Whether or not your *Checks* list it, run it and make it list no failure in any file you change or create: each quotation must begin a sentence of a binding sentence of the entry it names (as the foundation now holds it). Failures in files you do not change are later slices'.
- Risk of the slice: none.
- Walk: this slice has none.

Copied word for word from the cycle's rules ("Working copies"):

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## The slice, copied word for word from the plan

### Slice 3 — Two roles of a bracket in the tokens

- **Goal:** `src/browser/tokens.css` holds `--bracket`, the background of a bracket of a condition, #332a22, with its source the mockup `program.html` of the review of the mockups, line 10 (`--panel3`) and line 101 (`.blk.any`), and `--bracket-border`, the frame of a bracket, with the hue and saturation of the mockup's `--border` #6e604f lightened only up to 3:1 against `--bracket`, `--highlight` and `--panel` (about #82725e), with its source the threshold of D-42 and the value of the mockup it replaces, its file and line, as `--control-border` names its own (Choices: names of the roles of a bracket, `bracket` and `bracket-border`, from the task's answer to Q7). The test of the invariant of Foundation entries, row 21 checks the new pairs: each text role and `focus` against `--bracket`, `--bracket-border` against `--bracket`, `--highlight` and `--panel`; the test of the names of the tokens of Foundation entries, row 31 reads both roles from the custom property of their own name. The kitchen-sink page shows both roles among the roles. Where the value computed for `--bracket-border` misses a threshold, the slice changes it only within the rule above.
- **Change:** `src/browser/tokens.css` · `tests/invariants/test_design_token_contrast.py` · `src/browser/kitchen-sink/role-samples.tsx`
- **Read:** `src/browser/tokens.css:1-60` · `.runs/task-cycles/edycja-reguly/task-frozen.md:45-55` To do · `.runs/task-cycles/edycja-reguly/task-frozen.md:94-95` To do · `.runs/task-cycles/edycja-reguly/task-frozen.md:164-188` Questions to settle · `.runs/task-cycles/edycja-reguly/task-frozen.md:299-306` Decisions in play · Foundation entries, row 21 · Foundation entries, row 31 · `foundations/invariants.md:508-516` design-token-sources · `foundations/invariants.md:478-486` browser-view-token-values · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/invariants/test_design_token_contrast.py`, its new pairs written first and failing before the tokens · `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_application_build_kitchen_sink.py` · `python -B .the-way/elements/common/foundation_check.py` — no failure of a citation in a file of this slice's *Change* · `npx prettier --check src/browser/tokens.css src/browser/kitchen-sink/role-samples.tsx`
- **Depends on:** Foundation entries, rows 21, 25, 26 and 31

## Foundation entries named in your section (read each whole, by its range at the current head)

- Foundation entries row 21: design-token-contrast — written; now at `foundations/invariants.md:498-507`
- Foundation entries row 25: D-40 — What do the neutral roles of the browser view mean? — written; now at `foundations/decisions.md:5166-5192`
- Foundation entries row 26: D-42 — Which accessibility requirements does the browser view keep? — written; now at `foundations/decisions.md:5208-5228`
- Foundation entries row 31: D-48 — How are the design tokens of the browser view named? — written; now at `foundations/decisions.md:5312-5326`


## Choices of the plan your Goal names (copied)

| Names of the roles of a bracket: `bracket` and `bracket-border`, as the task's answer to Q7 gives them | — (the task settles them) | — |

## Reading

Read what your *Read* names: the passages of the frozen task by their line ranges, the ranges of code and tests, and the guideline files each WHOLE. A range of code or tests is as it stands at your base; if an earlier slice moved it, find it again by its name. Every file you change you read whole before changing it (the method says so).

## Return

Status (`done`, `done with concerns`, `questions`, `returned`, `blocked`), commits, a one-line check result naming what failed or did not run, the report path, questions and concerns, **Unread material**, **Searches not found or unclear**.
