# Handoff — executor of slice 2

You act under the delegation of the user who started the task cycle; your answers are never the human's approval.

- Worktree: the task's worktree (work from its root). Base of your slice: 8d0a2164e29991e5587b2500bd6dbfa709614098 (branch task/podpowiedzi-grupy-funkcje).
- Method: .the-way/task-cycle/change/SKILL.md (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; a file it names only when its step comes.
- Stage and boundary: make this slice, commit, return before review.
- Frozen task: .runs/task-cycles/podpowiedzi-grupy-funkcje/task.md (read the passages your *Read* names). Plan: .runs/task-cycles/podpowiedzi-grupy-funkcje/plan.md (your section is copied below). No spec.
- Two questions at start: no trust boundary, no irreversible operation. No new decision numbers for you.
- Report: .runs/task-cycles/podpowiedzi-grupy-funkcje/reports/slice-2-report.md — it is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
- Working directory for your copies: .runs/executor-2/
- Do not read cycle.md or other agents' files of the record directory unless named here.
- Current ranges of the foundation entries of your *Read* (they moved after the plan was written; these hold): D-482 `foundations/decisions.md:16778-16802` · D-525 `:16902-16914` · D-536 `:16991-17014`. Row 6 of the plan's *Foundation entries* is D-536.
- Line ranges of code and tests that slice 1 moved: find them again by name in `src/browser/view/controls/react-tutorial-step.tsx`. Slice 1 (commit 8d0a2164e) made `.over-screen-sheet` a zone kept clear and added `watchSheets` there.
- Found by the walk of slice 1: its executor saw no screen that shows a step of a later moment together with a real bottom sheet, and checked with an element of class `over-screen-sheet` added by script. Look for a real case yourself (the sheets: chest item and „Autorzy grafiki” on Siedziba, the card of Wiedza); where there is none, do the same substitute and say so in your report.
- Where your change alters what a user sees, walk through it in the running product as .the-way/task-cycle/change/walkthrough.md gives.

## Your slice, copied from the plan

### Slice 2 — a hint waits while an open sheet leaves it no room

- **Goal:** In the phone layout a step of a later moment that comes up, or already stands, while an open bottom sheet leaves its frame no room above it waits at once until the player closes the sheet, and stands then if its moment still lasts. With a pinned bar, which nobody can close, the frame takes the other places it has today instead. P-3: While no room is left above an open sheet the step draws neither its frame nor its lit element, keeps its moment, and does not count as shown; the layer tells the tracker that a hint has stood only when the step's control says that its frame stands. What stands here rests on slice 1, which made an open sheet a zone kept clear. This slice walks its own change on the phone at 360 × 740: a hint that comes up while a high sheet stands open, a sheet opened while a hint stands, the hint standing once the player closes the sheet, and none where its moment ended meanwhile. It leaves no walk to a later slice.
- **Change:** `src/browser/view/controls/react-tutorial-step.tsx` · `src/browser/view/tutorial-layer.tsx` · `tests/view/tutorial-layer.test.mjs`
- **Read:** `.runs/task-cycles/podpowiedzi-grupy-funkcje/task.md:26-33` To do, point 1 · Foundation entries, row 6 · `foundations/decisions.md:16778-16799` D-482 · `foundations/decisions.md:16899-16911` D-525 · `foundations/invariants.md:1498-1507` function-and-file-size · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/tutorial-layer.test.mjs:60-175` the setup · `tests/view/tutorial-layer.test.mjs:370-405` a step of a later moment · `tests/view/tutorial-layer.test.mjs:476-500` what counts as shown · `.claude/skills/loop2-play/SKILL.md:31-69` Start the game · `.claude/skills/loop2-play/SKILL.md:116-160` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-782` End the check
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing test written first in `npm test -- tests/view/tutorial-layer.test.mjs`: with a sheet open the hint is not drawn and not counted, and it stands once the sheet is gone; `npm test -- tests/view/tutorial-step.test.mjs`; `npm test -- tests/view/tutorial-tracker.test.mjs`; `npm test -- tests/view/tutorial-band-chill.test.mjs`; `npm test -- tests/quality/test_function_and_file_size.py`; the walk in a browser
- **Depends on:** Slice 1 · Foundation entries, row 6

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — D-536: an open bottom sheet is a zone kept clear, and the hint waits where it leaves no room — D-536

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


