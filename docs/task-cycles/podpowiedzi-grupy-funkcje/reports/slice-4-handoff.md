# Handoff — executor of slice 4

You act under the delegation of the user who started the task cycle; your answers are never the human's approval.

- Worktree: the task's worktree (work from its root). Base of your slice: 6d8143e9e13598f70967fd14f41ffe96582964a4 (branch task/podpowiedzi-grupy-funkcje).
- Method: .the-way/task-cycle/change/SKILL.md (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; a file it names only when its step comes.
- Stage and boundary: make this slice, commit, return before review.
- Frozen task: .runs/task-cycles/podpowiedzi-grupy-funkcje/task.md (read the passages your *Read* names). Plan: .runs/task-cycles/podpowiedzi-grupy-funkcje/plan.md (your section is copied below). No spec.
- Two questions at start: no trust boundary, no irreversible operation. No new decision numbers for you.
- Report: .runs/task-cycles/podpowiedzi-grupy-funkcje/reports/slice-4-report.md — it is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
- Working directory for your copies: .runs/executor-4/
- Do not read cycle.md or other agents' files of the record directory unless named here.
- Current ranges of the foundation entries of your *Read* (they moved after the plan was written; these hold): D-482 `foundations/decisions.md:16778-16802` · D-536 `:16991-17014` · D-1193 (the bar of tabs, moved out of D-536) `:17144-17161` · D-1221 and D-75 find by their headings. Rows 4 and 5 of the plan's *Foundation entries* are D-536 and D-482.
- Line ranges of code that earlier slices moved: find them again by name. Slices 1 to 3 (8d0a2164e, b1b6caf62, 6d8143e9e) put a later step's frame at the bottom of the phone window, made it wait at an open sheet, and gave the page blank room at its end.
- READ WHOLE every file your *Read* names, the guideline files and src/browser/AGENTS.md included, before you change code; a report that names one of them unread comes back to you. Read a long file in several parts where one read is truncated.
- Where your change alters what a user sees, walk through it in the running product as .the-way/task-cycle/change/walkthrough.md gives. Remove your working copies before you return.
- Every check of your report carries its command and exit code.

## Your slice, copied from the plan

### Slice 4 — the scroll of the window, and a steady header of a group

- **Goal:** (1) The window of the tutorial scrolls the page (`makeRoomFor`) through `scrollPageForHint` of `src/browser/view/controls/tutorial-reach.ts`, as the step does, so its scroll does not close an open bottom sheet and a scroll of the player still does. (2) In a map run on the phone the header of a group keeps its height whatever its number of rules and its count of actions say („20 reguł”, „21 reguł”), so the rows under it do not jump; a test in a real browser measures it. (3) The amber frame of a changed rule (D-1221) is looked at on the phone while a step of the tutorial stands over the list; a fault seen is mended here where it lies in `src/browser/program-panel.css`, else reported. (4) The lines `decision:` of `tests/view/tutorial-window.test.mjs` that quote D-482 quote its words as they now stand, and with that the foundation check names no test of this change. (5) The example under "Good" and the rules of the section "Hints of the tutorial" of the styleguide hold no words that D-482 and D-536, as this change left them, make untrue: on the phone the frame of a step of a later moment stands first at the bottom of the window. Its list *Decision* of that section names D-1193 beside D-536. (6) The line `decision:` of `tests/view/tutorial-layer.test.mjs` near line 720 quotes D-536 from the middle of a sentence, so the foundation check names it: widen the quotation to the start of its sentence.
- **Change:** `src/browser/view/controls/react-tutorial-window.tsx` · `src/browser/program-panel.css` · `guidelines/styleguide-browser-view.md` · `tests/view/tutorial-window.test.mjs` · `tests/browser/screen-layout.test.mjs` · `tests/view/tutorial-layer.test.mjs`
- **Read:** `.runs/task-cycles/podpowiedzi-grupy-funkcje/task.md:119-121` Context, PR 309 and PR 315 · Foundation entries, rows 4-5 · `foundations/decisions.md:17247-17263` D-1221 · `foundations/decisions.md:1085-1099` D-75 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/program-panel.css:455-475` the counts of a header · `src/browser/program-panel.css:585-625` the frame of a change · `src/browser/program-panel.css:750-768` the title · `src/browser/program-panel.css:1425-1465` the phone layout · `src/browser/view/rule-row.tsx:817-852` GroupHeader · `.claude/skills/loop2-play/SKILL.md:31-69` Start the game
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests written first in `npm test -- tests/view/tutorial-window.test.mjs`; `npm test -- tests/browser/screen-layout.test.mjs`; `npm test -- tests/view/over-screen.test.mjs`; `npm test -- tests/quality/test_styleguide_length.py`; `python -B .the-way/elements/common/foundation_check.py`; the look at a map run in the phone layout
- **Depends on:** Foundation entries, rows 4-5

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — D-536: the place at the bottom of the window comes first for a step of a later moment on the phone — D-536
- Foundation entries, row 5 — D-482: the blank room at the end of the page, the exception from „moves nothing” — D-482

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


