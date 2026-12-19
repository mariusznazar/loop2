# Handoff — executor of slice 5, task "edycja-reguly"

The person who requested the cycle delegated intermediate choices to the cycle's orchestrator; nothing here is that person's approval.

- Worktree (work only from its root): `the worktree's root`, branch `task/edycja-reguly`. `node_modules` is installed there. Process pin `33adedc82603015eea7cce7fbf9cb005dfd78bf4` in `.the-way`.
- Your stage and variant: slice 5 of the plan, with `make-change`: "a slice, or the retry of a slice". Read WHOLE `.the-way/task-cycle/change/SKILL.md` and follow it; read `.the-way/task-cycle/change/slice.md` for how a slice is read, and the other files of that directory (`walkthrough.md`, `ui_check.md`) when your slice's section or the method sends you to them. You are not a skill: you read the method as a file.
- Boundary: make the slice's *Goal* within its *Change*, commit by path (`git add <file> ...`, never `-A`), return. You make no other slice, you do not write foundation entries (the foundation step has written them), and you do not start a review.
- Report path (input of the cycle's scripts; the name starts with your stage): `.runs/task-cycles/edycja-reguly/reports/executor-5-report.md`. Its mandatory sections include **Unread material**, **Searches not found or unclear**, **Other places that state what changed** and your own-work check (as the method gives); `none` is an answer.
- Directory for your working copies: `.runs/executor-5/` under the worktree.
- Task, plan and other files of the record directory are not yours to read unless a line below or your *Read* names them. The frozen task is `.runs/task-cycles/edycja-reguly/task-frozen.md`; the plan is `.runs/task-cycles/edycja-reguly/plan.md`.
- Checks you run: the focused checks of your *Checks* (each with command and exit code in your report). The full gate (`npm test` with no file, the whole suite) is NOT yours: the cycle holds it back until a start signal and runs it itself. Where a *Checks* line runs `npm test -- <file>` it runs that file alone. A test that fails on the slice's base too is none of your slice's unless its *Goal* names it (see `slice.md`); measure it on the base.
- Citations: the final gate runs `python -B .the-way/elements/common/foundation_check.py`, which checks every line `decision:` and `invariant:` of the tests against the foundation. Whether or not your *Checks* list it, run it and make it list no failure in any file you change or create: each quotation must begin a sentence of a binding sentence of the entry it names (as the foundation now holds it). Failures in files you do not change are later slices'.
- Risk of the slice: none.
- Walk: this slice has none.

Copied word for word from the cycle's rules ("Working copies"):

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## The slice, copied word for word from the plan

### Slice 5 — The head and the open rule move out of the program panel

- **Goal:** With no change of behaviour, `src/browser/view/program-panel.tsx` (about 792 of 800 code lines; `ProgramPanelView` close to 200) loses the head of the panel — `RunHead`, `ProgramsHead`, `EndQuestionSlot` and `runNoteText` — to a new file `src/browser/view/program-head.tsx`, where Slices 9 and 21 add the switch „Objaśnienia” and the hiding of the copy's section, and the state of the open rule — the open target and the program it was opened under, its closing when another program is shown or the question „Zapisać, odrzucić, wrócić?” appears, the rule followed to its group, the focus after closing and its layout effect — to a custom Hook in a new file `src/browser/view/open-rule.ts`, which Slice 21 changes (Choices: moves before the editing). Neither file re-exports what another defines; definitions that two of the files use go into the third new file `src/browser/view/program-panel-parts.ts`, and no two of the files use each other's definitions, types included; every import, in the code and in the tests, points at the new places. The exports of `program-panel.tsx` that tests import stay where they are.
- **Change:** `src/browser/view/program-panel.tsx` · `src/browser/view/program-head.tsx` · `src/browser/view/open-rule.ts` · `src/browser/view/program-panel-parts.ts`
- **Read:** `foundations/decisions.md:865-882` D-425 · `foundations/decisions.md:4402-4448` D-265 · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md`
- **Model:** same — a move under the rules of Hooks (D-267) that changes no behaviour, with three new files that must not use each other both ways
- **Risk:** none
- **Checks:** `npm test -- tests/view/program-panel.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/rule-window.test.mjs` · `npm test -- tests/view/hints-program-panel.test.mjs` · `npm test -- tests/view/run-screen.test.mjs` · `npm test -- tests/view/end-question.test.mjs` · `npm test -- tests/view/program-list.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` — no function or file of this slice's *Change* named · `npx eslint src/browser/view/program-panel.tsx src/browser/view/program-head.tsx src/browser/view/open-rule.ts src/browser/view/program-panel-parts.ts` · `npx prettier --check src/browser/view/program-panel.tsx src/browser/view/program-head.tsx src/browser/view/open-rule.ts src/browser/view/program-panel-parts.ts`
- **Depends on:** none

## Foundation entries named in your section (read each whole, by its range at the current head)

- none named


## Choices of the plan your Goal names (copied)

| Moves before the editing: before the editing is set in place of the list, the head of the panel moves from `program-panel.tsx` (about 792 of 800 code lines, `ProgramPanelView` close to 200) to `program-head.tsx` and the state of the open rule to `open-rule.ts`, with no change of behaviour; the estimate of the addition of Slices 9 and 21 to `program-panel.tsx` is about 40 lines | additions to `program-panel.tsx` as it stands | the file and its function over the threshold of D-425 |

## Reading

Read what your *Read* names: the passages of the frozen task by their line ranges, the ranges of code and tests, and the guideline files each WHOLE. A range of code or tests is as it stands at your base; if an earlier slice moved it, find it again by its name. Every file you change you read whole before changing it (the method says so).

## Return

Status (`done`, `done with concerns`, `questions`, `returned`, `blocked`), commits, a one-line check result naming what failed or did not run, the report path, questions and concerns, **Unread material**, **Searches not found or unclear**.
