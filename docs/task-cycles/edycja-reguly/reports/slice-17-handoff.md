# Handoff — executor of slice 17, task "edycja-reguly"

The person who requested the cycle delegated intermediate choices to the cycle's orchestrator; nothing here is that person's approval.

- Worktree (work only from its root): `the worktree's root`, branch `task/edycja-reguly`. `node_modules` is installed there. Process pin `33adedc82603015eea7cce7fbf9cb005dfd78bf4` in `.the-way`.
- Your stage and variant: slice 17 of the plan, with `make-change`: "a slice, or the retry of a slice". Read WHOLE `.the-way/task-cycle/change/SKILL.md` and follow it; read `.the-way/task-cycle/change/slice.md` for how a slice is read, and the other files of that directory (`walkthrough.md`, `ui_check.md`) when your slice's section or the method sends you to them. You are not a skill: you read the method as a file.
- Boundary: make the slice's *Goal* within its *Change*, commit by path (`git add <file> ...`, never `-A`), return. You make no other slice, you do not write foundation entries (the foundation step has written them), and you do not start a review.
- Report path (input of the cycle's scripts; the name starts with your stage): `.runs/task-cycles/edycja-reguly/reports/executor-17-report.md`. Its mandatory sections include **Unread material**, **Searches not found or unclear**, **Other places that state what changed** and your own-work check (as the method gives); `none` is an answer.
- Directory for your working copies: `.runs/executor-17/` under the worktree.
- Task, plan and other files of the record directory are not yours to read unless a line below or your *Read* names them. The frozen task is `.runs/task-cycles/edycja-reguly/task-frozen.md`; the plan is `.runs/task-cycles/edycja-reguly/plan.md`.
- Checks you run: the focused checks of your *Checks* (each with command and exit code in your report). The full gate (`npm test` with no file, the whole suite) is NOT yours: the cycle holds it back until a start signal and runs it itself. Where a *Checks* line runs `npm test -- <file>` it runs that file alone. A test that fails on the slice's base too is none of your slice's unless its *Goal* names it (see `slice.md`); measure it on the base.
- Citations: the final gate runs `python -B .the-way/elements/common/foundation_check.py`, which checks every line `decision:` and `invariant:` of the tests against the foundation. Whether or not your *Checks* list it, run it and make it list no failure in any file you change or create: each quotation must begin a sentence of a binding sentence of the entry it names (as the foundation now holds it). Failures in files you do not change are later slices'.
- Risk of the slice: none.
- Walk: this slice has none.

Copied word for word from the cycle's rules ("Working copies"):

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## The slice, copied word for word from the plan

### Slice 17 — The file of the window becomes the file of the editing

- **Goal:** With no change of behaviour, `src/browser/view/rule-window.tsx` is renamed `src/browser/view/rule-editing.tsx` (Choices: the editing drawn by `RulePanelView`), its names that say „window” where they now mean the editing say so, and every import points at the new file; the comment of `src/browser/view/controls/react-hint.tsx` that names `useCoverBelow` in `rule-window.tsx`, which Slice 16 removed, says what stands now.
- **Change:** `src/browser/view/rule-window.tsx` · `src/browser/view/rule-editing.tsx` · `src/browser/view/rule-panel.tsx` · `src/browser/view/program-panel.tsx` · `src/browser/view/controls/react-hint.tsx`
- **Read:** `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/rule-editing.test.mjs` · `npm test -- tests/view/hints-program-panel.test.mjs` · `npm test -- tests/view/hint-frame.test.mjs` · `npm test -- tests/view/program-panel.test.mjs` · `npm test -- tests/view/shared-controls.test.mjs` · `git ls-files -z -- ':!.the-way' | xargs -0 rg -U 'rule-window\.js'` prints no line · `npx eslint src/browser/view/rule-editing.tsx src/browser/view/rule-panel.tsx src/browser/view/program-panel.tsx src/browser/view/controls/react-hint.tsx` · `npx prettier --check src/browser/view/rule-editing.tsx src/browser/view/rule-panel.tsx src/browser/view/program-panel.tsx src/browser/view/controls/react-hint.tsx`
- **Depends on:** Slice 16

## Foundation entries named in your section (read each whole, by its range at the current head)

- none named


## Choices of the plan your Goal names (copied)

| The editing drawn by `RulePanelView`: the editing of a rule or a group stays drawn by `RulePanelView` of `src/browser/view/rule-panel.tsx`, and the parts of the window in `src/browser/view/rule-window.tsx` become the parts of the editing, the file renamed `src/browser/view/rule-editing.tsx` in a slice of its own | a new tree of components beside the old one until a switch, the old files and their tests deleted at the end | one more rename of a file, and its tests' imports |

## Reading

Read what your *Read* names: the passages of the frozen task by their line ranges, the ranges of code and tests, and the guideline files each WHOLE. A range of code or tests is as it stands at your base; if an earlier slice moved it, find it again by its name. Every file you change you read whole before changing it (the method says so).

## Return

Status (`done`, `done with concerns`, `questions`, `returned`, `blocked`), commits, a one-line check result naming what failed or did not run, the report path, questions and concerns, **Unread material**, **Searches not found or unclear**.
