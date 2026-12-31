# Handoff — executor of slice 3

You act under the delegation of the user who started the task cycle; your answers are never the human's approval.

- Worktree: the task's worktree (work from its root). Base of your slice: b1b6caf626f0c2d5a484ba2be837c09a265567ec (branch task/podpowiedzi-grupy-funkcje).
- Method: .the-way/task-cycle/change/SKILL.md (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; a file it names only when its step comes.
- Stage and boundary: make this slice, commit, return before review.
- Frozen task: .runs/task-cycles/podpowiedzi-grupy-funkcje/task.md (read the passages your *Read* names). Plan: .runs/task-cycles/podpowiedzi-grupy-funkcje/plan.md (your section is copied below). No spec.
- Two questions at start: no trust boundary, no irreversible operation. No new decision numbers for you.
- Report: .runs/task-cycles/podpowiedzi-grupy-funkcje/reports/slice-3-report.md — it is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
- Working directory for your copies: .runs/executor-3/
- Do not read cycle.md or other agents' files of the record directory unless named here.
- Current ranges of the foundation entries of your *Read* (they moved after the plan was written; these hold): D-482 `foundations/decisions.md:16778-16802` · D-396 `:6001-6021` · D-75 find by its heading · D-536 `:16991-17014`. Row 5 of the plan's *Foundation entries* is D-482.
- Line ranges of code that slices 1 and 2 moved: find them again by name. Slice 1 (8d0a2164e) put a later step's frame at the bottom of the phone window and added `.over-screen-sheet` as a zone kept clear; slice 2 (b1b6caf62) made the step wait, frame hidden, while a sheet leaves it no room, and scroll only when the frame first stands.
- Found by the walks of slices 1 and 2 (you may read their reports, slice-1-report.md and slice-2-report.md in the record's reports/ directory): no screen shows a step of a later moment with a real bottom sheet, so both used an element of class `over-screen-sheet` added by script; how slice 1 composed its saved game is described there, and slice 2's composer is reports/slice-2-walk-compose.mjs.
- Where your change alters what a user sees, walk through it in the running product as .the-way/task-cycle/change/walkthrough.md gives.
- Read every file your *Read* names, the guideline files included, before you change code. Remove your working copies before you return.

## Your slice, copied from the plan

### Slice 3 — blank room at the end of the page

- **Goal:** In the phone layout, from the moment a step of a later moment stands, the last rule and the buttons under it can be scrolled above its frame. P-1: The blank room is padding at the end of the page, as high as the frame, its 8 px to the edge, its 12 px to an element above it and the zones pinned under it, given by the step's control through one custom property on the page's root and read in `src/browser/styles.css`; it is there before the first scroll is measured and goes only when the hint goes. P-4: Before the blank room goes, the step's control scrolls the page back itself through `scrollPageForHint` by what the page loses, so that the browser's own correction does not close an open sheet. The comment at the top of `src/browser/view/controls/react-tutorial-step.tsx` and the one over the step in `src/browser/styles.css` say what is now true of the length of the page. A new scenario in a real browser holds the first two acceptance criteria: at 360 × 740, with a program of eight rules in a map run and „Pomarańczowy pasek”, every rule, the group's header and „+ reguła” can be scrolled to where they take touch on at least 48 × 48 px; a scroll by the hint leaves an open bottom sheet open while a scroll of the player closes it. The slice walks the blank room, what slice 1 left to it included: To do, point 1, its first item, and the first acceptance criterion, with the page at its end when „Rozumiem” is pressed, also beside an open sheet. On top it walks the whole of point 1 of *To do* once on the finished frame: slices 1 and 2 walked the frame at the bottom, the one scroll and the waiting hint each by itself. On the same walk the buttons of the pace of a map run are measured in the phone layout, paused, running and with a hint: one below 48 × 48 px is mended in `src/browser/styles.css` with a check that fails without the mend; where none is found the report says which states were measured.
- **Change:** `src/browser/view/controls/react-tutorial-step.tsx` · `src/browser/styles.css` · `tests/browser/tutorial-phone.test.mjs`
- **Read:** `.runs/task-cycles/podpowiedzi-grupy-funkcje/task.md:26-33` To do, point 1 · `.runs/task-cycles/podpowiedzi-grupy-funkcje/task.md:57-61` Acceptance criteria · `.runs/task-cycles/podpowiedzi-grupy-funkcje/task.md:119-119` Context, PR 309 · Foundation entries, row 5 · `foundations/decisions.md:16778-16799` D-482 · `foundations/decisions.md:6001-6021` D-396 · `foundations/decisions.md:1085-1099` D-75 · `foundations/invariants.md:488-497` browser-view-token-values · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/styles.css:2300-2355` the step of the tutorial · `src/browser/styles.css:2515-2530` the smooth scroll · `src/browser/styles.css:1880-1905` touch targets of the phone layout · `tests/browser/end-window.test.mjs:1-60` a browser test on the phone · `src/browser/over-screen.css:68-125` the sheet · `tests/browser/known-game.mjs` · `.claude/skills/loop2-play/SKILL.md:31-69` Start the game · `.claude/skills/loop2-play/SKILL.md:116-160` Check the phone layout
- **Model:** same — a page whose end moves under a scrolled hint shows its faults only in a browser
- **Risk:** none
- **Checks:** the failing scenario written first in `npm test -- tests/browser/tutorial-phone.test.mjs`; `npm test -- tests/view/tutorial-step.test.mjs`; `npm test -- tests/view/tutorial-step-place.test.mjs`; `npm test -- tests/view/tutorial-window.test.mjs`; `npm test -- tests/view/over-screen.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk in a browser
- **Depends on:** Slice 1 · Slice 2 · Foundation entries, row 5

Rows of the plan's *Foundation entries* that the section above names:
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


