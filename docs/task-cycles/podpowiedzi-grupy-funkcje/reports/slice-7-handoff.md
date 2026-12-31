# Handoff — executor of slice 7

You act under the delegation of the user who started the task cycle; your answers are never the human's approval.

- Worktree: the task's worktree (work from its root). Base of your slice: 801f7692e61897a44b581ee71eaaf2d33b94c6d7 (branch task/podpowiedzi-grupy-funkcje).
- Method: .the-way/task-cycle/change/SKILL.md (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; a file it names only when its step comes.
- Stage and boundary: make this slice, commit, return before review.
- Every path you read, edit or write lies under the worktree: ... . the main checkout's src/... and its other top-level directories are the main checkout, another tree: never edit or write there.
- Frozen task: .runs/task-cycles/podpowiedzi-grupy-funkcje/task.md (read the passages your *Read* names). Plan: .runs/task-cycles/podpowiedzi-grupy-funkcje/plan.md (your section is copied below). No spec.
- Two questions at start: no trust boundary, no irreversible operation. No new decision numbers for you.
- Report: .runs/task-cycles/podpowiedzi-grupy-funkcje/reports/slice-7-report.md — it is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
- Working directory for your copies: .runs/executor-7/
- Do not read cycle.md or other agents' files of the record directory unless named here.
- Current ranges in foundations/decisions.md of the decisions of your *Read*: D-1142:10636-10652 · D-530:16976-16990 · D-1190:17090-17107 · D-1191:17108-17127 · . Rows 1 and 2 of the plan's *Foundation entries* are D-1190 and D-1191.
- Slice 6 (801f7692e) added the data: hints `sameRules` and `longGroup` of kind `programAdvice` in src/browser/sim/data/hints.ts, with the texts `program`, `copyProgram`, `group`, `numberedGroup`, the placeholders its type comments name and `numberWords`, `ruleWords`, `verbs`; the readings are src/browser/sim/program-advice.ts. Line ranges of hints.ts moved: find them by name.
- READ WHOLE every file your *Read* names, the guideline files and src/browser/AGENTS.md included, before you change code; a report that names one of them unread comes back to you.
- Where your change alters what a user sees, walk through it in the running product as .the-way/task-cycle/change/walkthrough.md gives; nothing raises the hints before slice 8. Remove your working copies before you return.
- Every check of your report carries its command and exit code.

## Your slice, copied from the plan

### Slice 7 — the words and the drawing of the two hints

- **Goal:** A standing hint of the new kind `programAdvice`, whose data slice 6 left in `src/browser/sim/data/hints.ts`, is drawn at the header of its group with its small heading, its title, its text and the one button „Rozumiem”. A new file of words fills the text: the number with its declension („jest już 8 reguł”, „są już 22 reguły”; „Te trzy reguły”, „Te cztery reguły”, „Te 5 reguł”, „Te 22 reguły”), the name of the other program, and the group by its name or, without one, by its number. P-9: The words for a map run (with „zapisz program”) stand where the panel shows the copy of the map run; where the run screen shows a saved program it edits that program itself, so the words of the screen Programy stand there. P-8: The mark `data-tutorial` may hold several names with a space between two, as `data-tutorial-window` does, since one header may carry both new hints. `src/browser/view/tutorial-shared.ts` holds the type of the advice of each of the three kinds, which the tracker passes on to the layer. The layer has a case for every kind of hint again, without the pass of slice 5. Nothing raises the hints before slice 8, which walks them; the walk of points 7, 8 and 9 of *To do* is left to it.
- **Change:** `src/browser/view/program-advice-words.ts` · `src/browser/view/tutorial-shared.ts` · `src/browser/view/tutorial-layer.tsx` · `tests/view/program-advice-words.test.mjs`
- **Read:** `.runs/task-cycles/podpowiedzi-grupy-funkcje/task.md:43-55` To do, points 7-9 · Foundation entries, rows 1-2 · `foundations/decisions.md:16973-16987` D-530 · `foundations/decisions.md:10636-10652` D-1142 · `foundations/invariants.md:1298-1307` cross-part-imports · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/sim/data/hints.ts:165-235` HintAdvice and HintDef · `src/browser/sim/data/hints.ts:643-671` sharedCondition · `src/browser/view/shared-condition-words.ts` · `src/browser/view/counted-name.ts` · `tests/view/shared-condition-words.test.mjs:1-60` a test of words
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing test written first in `npm test -- tests/view/program-advice-words.test.mjs`, which draws both hints in the layer too; `npm test -- tests/view/shared-condition-words.test.mjs`; `npm test -- tests/view/tutorial-layer.test.mjs`; `npm test -- tests/view/tutorial-shared-condition.test.mjs`; `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 5 · Slice 6 · Foundation entries, rows 1-2

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — a new decision (from D-1190): the hint about a long group — D-1190
- Foundation entries, row 2 — a new decision: the hint about the same rules in a second place — D-1191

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


