# Handoff — executor of slice 5

You act under the delegation of the user who started the task cycle; your answers are never the human's approval.

- Worktree: the task's worktree (work from its root). Base of your slice: b27ea41c56b65c7a89c5bc8e1eca00014f16ece9 (branch task/podpowiedzi-grupy-funkcje).
- Method: .the-way/task-cycle/change/SKILL.md (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; a file it names only when its step comes.
- Stage and boundary: make this slice, commit, return before review.
- Frozen task: .runs/task-cycles/podpowiedzi-grupy-funkcje/task.md (read the passages your *Read* names). Plan: .runs/task-cycles/podpowiedzi-grupy-funkcje/plan.md (your section is copied below). No spec.
- Two questions at start: no trust boundary, no irreversible operation. No new decision numbers for you.
- Report: .runs/task-cycles/podpowiedzi-grupy-funkcje/reports/slice-5-report.md — it is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
- Working directory for your copies: .runs/executor-5/
- Do not read cycle.md or other agents' files of the record directory unless named here.
- Current ranges of the foundation entries of your *Read* (they moved after the plan was written; these hold): D-425 find by its heading · D-810 `foundations/decisions.md:17015-17056`.
- Line ranges of code that earlier slices moved: find them again by name (slices 1 to 4 changed react-tutorial-step.tsx, tutorial-layer.tsx, react-tutorial-window.tsx, program-panel.css).
- READ WHOLE every file your *Read* names, the guideline files and src/browser/AGENTS.md included, before you change code; a report that names one of them unread comes back to you. Read a long file in several parts where one read is truncated.
- Your change alters no behaviour, so it takes no walk. Every check of your report carries its command and exit code.

## Your slice, copied from the plan

### Slice 5 — room in the view for the new hints

- **Goal:** The behaviour does not change. P-5: The effects by which the program panel reports its advice move into a hook in a new file `src/browser/view/program-advice-report.ts`, and the progress of a path of steps inside `createTutorialTracker` moves into a function of its own in `src/browser/view/tutorial-tracker.ts`. The hook takes what the panel knows and reports as today; neither file re-exports what the other defines and neither uses the other's definitions. P-11: Before the data gain the new kind of hint, the view passes over a kind it does not know: a moment the game state does not hold and the tracker has no case for never lasts, and the layer draws nothing for a kind it has no case for.
- **Change:** `src/browser/view/program-panel.tsx` · `src/browser/view/program-advice-report.ts` · `src/browser/view/tutorial-tracker.ts` · `src/browser/view/tutorial-moments.ts` · `src/browser/view/tutorial-layer.tsx`
- **Read:** `foundations/part_map.md:3-35` browser-view · `foundations/decisions.md:898-916` D-425 · `foundations/decisions.md:17010-17055` D-810 · `foundations/invariants.md:35-44` browser-view-framework · `foundations/invariants.md:1298-1307` cross-part-imports · `foundations/invariants.md:1498-1507` function-and-file-size · `guidelines/coding.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/view/tutorial-shared.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** no test changes; `npm test -- tests/view/program-panel-advice.test.mjs`; `npm test -- tests/view/program-panel.test.mjs`; `npm test -- tests/view/camp-programs.test.mjs`; `npm test -- tests/view/tutorial-tracker.test.mjs`; `npm test -- tests/view/tutorial-moments.test.mjs`; `npm test -- tests/view/tutorial-paths.test.mjs`; `npm test -- tests/view/tutorial-first-run-steps.test.mjs`; `npm test -- tests/view/tutorial-shared-condition.test.mjs`; `npm test -- tests/view/tutorial-layer.test.mjs`; `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 2

## Limits of this computer (word for word from the user who started the cycle, translated)

Another session (a different task) runs beside this one. Before every test run and build check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result with a loop or the harness's wait, never a fixed sleep. tests/quality, npm ci and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of the author's machine> -- <command>`. Break code on purpose only with the test that must catch it. Never run the full gate locally; CI on the request is the gate. One browser at a time, at least 6 GB free, headless. The dependencies of the worktree are installed (npm ci).

## Working copies


An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.


