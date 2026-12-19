# Handoff — executor of slice 4, task "edycja-reguly"

The person who requested the cycle delegated intermediate choices to the cycle's orchestrator; nothing here is that person's approval.

- Worktree (work only from its root): `the worktree's root`, branch `task/edycja-reguly`. `node_modules` is installed there. Process pin `33adedc82603015eea7cce7fbf9cb005dfd78bf4` in `.the-way`.
- Your stage and variant: slice 4 of the plan, with `make-change`: "a slice, or the retry of a slice". Read WHOLE `.the-way/task-cycle/change/SKILL.md` and follow it; read `.the-way/task-cycle/change/slice.md` for how a slice is read, and the other files of that directory (`walkthrough.md`, `ui_check.md`) when your slice's section or the method sends you to them. You are not a skill: you read the method as a file.
- Boundary: make the slice's *Goal* within its *Change*, commit by path (`git add <file> ...`, never `-A`), return. You make no other slice, you do not write foundation entries (the foundation step has written them), and you do not start a review.
- Report path (input of the cycle's scripts; the name starts with your stage): `.runs/task-cycles/edycja-reguly/reports/executor-4-report.md`. Its mandatory sections include **Unread material**, **Searches not found or unclear**, **Other places that state what changed** and your own-work check (as the method gives); `none` is an answer.
- Directory for your working copies: `.runs/executor-4/` under the worktree.
- Task, plan and other files of the record directory are not yours to read unless a line below or your *Read* names them. The frozen task is `.runs/task-cycles/edycja-reguly/task-frozen.md`; the plan is `.runs/task-cycles/edycja-reguly/plan.md`.
- Checks you run: the focused checks of your *Checks* (each with command and exit code in your report). The full gate (`npm test` with no file, the whole suite) is NOT yours: the cycle holds it back until a start signal and runs it itself. Where a *Checks* line runs `npm test -- <file>` it runs that file alone. A test that fails on the slice's base too is none of your slice's unless its *Goal* names it (see `slice.md`); measure it on the base.
- Citations: the final gate runs `python -B .the-way/elements/common/foundation_check.py`, which checks every line `decision:` and `invariant:` of the tests against the foundation. Whether or not your *Checks* list it, run it and make it list no failure in any file you change or create: each quotation must begin a sentence of a binding sentence of the entry it names (as the foundation now holds it). Failures in files you do not change are later slices'.
- Risk of the slice: none.
- Walk: this slice has none.

Copied word for word from the cycle's rules ("Working copies"):

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## The slice, copied word for word from the plan

### Slice 4 — Shared controls in a bracket, and the kitchen-sink page

- **Goal:** The frame of a shared control — the plain button and its small variant, the switch of joined buttons, the button „⋯”, the pick cell and the number field — reads the custom property `--place-control-border`, which a place sets, and falls back to `--control-border` where no place sets it, as the pick cell reads `--pick-cell-fill` (Choices: the frame of a control in a bracket; the styleguide's sentence on it is row 6); no place sets it in this slice, so no screen changes. The kitchen-sink page shows the switch of a setting with the words „Objaśnienia” in place of „Opisy”, and a sample of those shared controls standing on `--bracket` in a frame of `--bracket-border` with `--place-control-border` set to `--bracket-border`, at rest and under the pointer, where they take `highlight` (task lines 299-304); it shows no sample of the editing of a rule. The kitchen-sink page is no screen of the running product, so the slice has no walk.
- **Change:** `src/browser/styles.css` · `src/browser/kitchen-sink/control-samples.tsx` · `src/browser/kitchen-sink/kitchen-sink.css`
- **Read:** `src/browser/styles.css:400-480` · `src/browser/styles.css:985-1070` · `src/browser/styles.css:1235-1340` · `src/browser/styles.css:1395-1590` · `.runs/task-cycles/edycja-reguly/task-frozen.md:45-55` To do · `.runs/task-cycles/edycja-reguly/task-frozen.md:94-94` To do · `.runs/task-cycles/edycja-reguly/task-frozen.md:164-172` Questions to settle · `.runs/task-cycles/edycja-reguly/task-frozen.md:299-309` Decisions in play · `.runs/task-cycles/edycja-reguly/task-frozen.md:350-350` Settlements to record · Foundation entries, row 23 · `foundations/decisions.md:4479-4510` D-269 · `foundations/invariants.md:518-526` application-build-kitchen-sink · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/invariants/test_application_build_kitchen_sink.py` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_browser_view_focus_outline.py` · `npm test -- tests/quality/test_function_and_file_size.py` — no function or file of this slice's *Change* named · `npx eslint src/browser/kitchen-sink/control-samples.tsx` · `npx prettier --check src/browser/styles.css src/browser/kitchen-sink/control-samples.tsx src/browser/kitchen-sink/kitchen-sink.css`
- **Depends on:** Slice 3

Rows of the task's *Settlements to record* that the section above names:
- row 6 — Ramkę wspólnej kontrolki stojącej w nawiasie daje właściwość ustawiana przez miejsce, jak `--pick-cell-fill` przy wyborze na ekranie Postać, a reguła przewodnika „States of shared controls” mówi o tym zdanie.

## Foundation entries named in your section (read each whole, by its range at the current head)

- Foundation entries row 23: switch of a setting — written; now at `foundations/glossary.md:369-374`


## Choices of the plan your Goal names (copied)

| The frame of a control in a bracket: the frame of a shared control reads the custom property `--place-control-border`, which a place sets, and falls back to `--control-border`, as the pick cell reads `--pick-cell-fill` | a variant of each shared control for a bracket, or the stylesheet of the editing overriding the controls' frames | one more property for the controls' rules to read |

## Reading

Read what your *Read* names: the passages of the frozen task by their line ranges, the ranges of code and tests, and the guideline files each WHOLE. A range of code or tests is as it stands at your base; if an earlier slice moved it, find it again by its name. Every file you change you read whole before changing it (the method says so).

## Return

Status (`done`, `done with concerns`, `questions`, `returned`, `blocked`), commits, a one-line check result naming what failed or did not run, the report path, questions and concerns, **Unread material**, **Searches not found or unclear**.
