# Handoff — executor of slice 6, task "edycja-reguly"

The person who requested the cycle delegated intermediate choices to the cycle's orchestrator; nothing here is that person's approval.

- Worktree (work only from its root): `the worktree's root`, branch `task/edycja-reguly`. `node_modules` is installed there. Process pin `33adedc82603015eea7cce7fbf9cb005dfd78bf4` in `.the-way`.
- Your stage and variant: slice 6 of the plan, with `make-change`: "a slice, or the retry of a slice". Read WHOLE `.the-way/task-cycle/change/SKILL.md` and follow it; read `.the-way/task-cycle/change/slice.md` for how a slice is read, and the other files of that directory (`walkthrough.md`, `ui_check.md`) when your slice's section or the method sends you to them. You are not a skill: you read the method as a file.
- Boundary: make the slice's *Goal* within its *Change*, commit by path (`git add <file> ...`, never `-A`), return. You make no other slice, you do not write foundation entries (the foundation step has written them), and you do not start a review.
- Report path (input of the cycle's scripts; the name starts with your stage): `.runs/task-cycles/edycja-reguly/reports/executor-6-report.md`. Its mandatory sections include **Unread material**, **Searches not found or unclear**, **Other places that state what changed** and your own-work check (as the method gives); `none` is an answer.
- Directory for your working copies: `.runs/executor-6/` under the worktree.
- Task, plan and other files of the record directory are not yours to read unless a line below or your *Read* names them. The frozen task is `.runs/task-cycles/edycja-reguly/task-frozen.md`; the plan is `.runs/task-cycles/edycja-reguly/plan.md`.
- Checks you run: the focused checks of your *Checks* (each with command and exit code in your report). The full gate (`npm test` with no file, the whole suite) is NOT yours: the cycle holds it back until a start signal and runs it itself. Where a *Checks* line runs `npm test -- <file>` it runs that file alone. A test that fails on the slice's base too is none of your slice's unless its *Goal* names it (see `slice.md`); measure it on the base.
- Citations: the final gate runs `python -B .the-way/elements/common/foundation_check.py`, which checks every line `decision:` and `invariant:` of the tests against the foundation. Whether or not your *Checks* list it, run it and make it list no failure in any file you change or create: each quotation must begin a sentence of a binding sentence of the entry it names (as the foundation now holds it). Failures in files you do not change are later slices'.
- Risk of the slice: none.
- Walk: this slice has none.

Copied word for word from the cycle's rules ("Working copies"):

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## The slice, copied word for word from the plan

### Slice 6 — No mutual import in the editor, and the targets of conditions from the data

- **Goal:** With no change of behaviour, the types `PickCell` and `PickSection` move from `src/browser/view/program-editor.ts` into a new file `src/browser/view/pick-cells.ts` (Choices: the pick types in a file of their own), so that `item-target-pick.ts` and `program-editor.ts` no longer import each other, and each importer points at the new file. The kinds of conditions that point at a resource, an item or a place, which `program-editor.ts` writes out by hand in lists that differ (the checks of `kind === "hereBelow"` and the others), come from the function of the simulation that Slice 1 added over the data of the conditions; a list without `emptyPlace` stays where it means the conditions that point at a resource or an item alone, and the checks of the kind in `rule-sentence.ts`, which also narrow types, stay (To do 19).
- **Change:** `src/browser/view/program-editor.ts` · `src/browser/view/item-target-pick.ts` · `src/browser/view/pick-cells.ts` · `src/browser/view/rule-panel.tsx` · `src/browser/view/rule-pick.tsx`
- **Read:** `.runs/task-cycles/edycja-reguly/task-frozen.md:120-120` To do · `src/browser/sim/action-targets.ts` · `src/browser/sim/data/conditions.ts` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/item-at-least-editor.test.mjs` · `npm test -- tests/view/gear-editor.test.mjs` · `npm test -- tests/view/condition-window.test.mjs` · `npm test -- tests/view/item-verb-panel.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` — no function or file of this slice's *Change* named · `npx eslint src/browser/view/program-editor.ts src/browser/view/item-target-pick.ts src/browser/view/pick-cells.ts src/browser/view/rule-panel.tsx src/browser/view/rule-pick.tsx` · `npx prettier --check src/browser/view/program-editor.ts src/browser/view/item-target-pick.ts src/browser/view/pick-cells.ts src/browser/view/rule-panel.tsx src/browser/view/rule-pick.tsx`
- **Depends on:** Slice 1

## Foundation entries named in your section (read each whole, by its range at the current head)

- none named


## Choices of the plan your Goal names (copied)

| The pick types in a file of their own: `PickCell` and `PickSection` move into `src/browser/view/pick-cells.ts`, so that `item-target-pick.ts` and `program-editor.ts` no longer import each other | the type moved into `item-target-pick.ts` | one small file more |

## Reading

Read what your *Read* names: the passages of the frozen task by their line ranges, the ranges of code and tests, and the guideline files each WHOLE. A range of code or tests is as it stands at your base; if an earlier slice moved it, find it again by its name. Every file you change you read whole before changing it (the method says so).

## Return

Status (`done`, `done with concerns`, `questions`, `returned`, `blocked`), commits, a one-line check result naming what failed or did not run, the report path, questions and concerns, **Unread material**, **Searches not found or unclear**.
