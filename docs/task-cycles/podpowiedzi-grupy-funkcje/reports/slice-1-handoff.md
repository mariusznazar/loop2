# Handoff — executor of slice 1

You act under the delegation of the user who started the task cycle; your answers are never the human's approval.

- Worktree: the task's worktree (work from its root). Base of your slice: c32fb13eb9a9701108fc2266a866defbb689d7eb (branch task/podpowiedzi-grupy-funkcje).
- Method: .the-way/task-cycle/change/SKILL.md (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; a file it names only when its step comes.
- Stage and boundary: make this slice, commit, return before review.
- Frozen task: .runs/task-cycles/podpowiedzi-grupy-funkcje/task.md (read the passages your *Read* names). Plan: .runs/task-cycles/podpowiedzi-grupy-funkcje/plan.md (your section is copied below). No spec.
- Two questions at start: no trust boundary, no irreversible operation. No new decision numbers for you.
- Report: .runs/task-cycles/podpowiedzi-grupy-funkcje/reports/slice-1-report.md — it is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
- Working directory for your copies: .runs/executor-1/
- Do not read cycle.md or other agents' files of the record directory unless named here.
- Current ranges of the foundation entries of your *Read* (they moved after the plan was written; these hold): D-482 `foundations/decisions.md:16778-16802` · D-536 `foundations/decisions.md:16991-17014` · D-396 `:6001-6021` · D-1193 `:17144-17161` (where the paragraph on the bar of tabs now stands). The row numbers 4, 6, 7 of the plan's *Foundation entries* are: row 4 D-536, row 6 D-536, row 7 D-536. The report of the agent that wrote the entries names the quotations of tests your change updates; they are in your *Goal*.
- Where your change alters what a user sees, walk through it in the running product as .the-way/task-cycle/change/walkthrough.md gives.

## Your slice, copied from the plan

### Slice 1 — the places of a later step's frame on the phone

- **Goal:** In the phone layout the frame of a step of a later moment stands first stuck to the bottom of the window, 8 px above its edge or above what stands at that edge, and then at the places it has today: under its element, above it, beside it. It never covers its element: where the place at the bottom would, after a scroll of the player or since the element is too tall, the next of those places holds. When such a step comes to stand at an element the frame at the bottom would cover, the page scrolls once, only as far as brings the element above the frame, keeping it in sight under a bar of tabs stuck to the top; every later scroll is the player's. An open bottom sheet is a zone kept clear as a pinned bar is, and the frame is placed anew when a sheet opens or closes. P-2: The step's control finds an open bottom sheet in the page's body by its class `.over-screen-sheet` and treats it as a zone kept clear; no other part has to report it. The steps of first visits and of the first map run and the computer layout do not change. The lines `decision:` of `tests/view/tutorial-step-place.test.mjs` and `tests/view/tutorial-step.test.mjs` quote the new words of D-536 and of D-482 where these changed; those of `tests/view/tutorial-window.test.mjs`, two lines that quote D-482, are left to slice 4, and until then the foundation check may name that file. The foundation step moved the paragraph of D-536 on the bar of tabs, word for word, into the new decision D-1193: the three lines `decision:` that quote it (`tests/view/tutorial-step-place.test.mjs:217` and `:227`, `tests/view/tutorial-step.test.mjs:1098`) name D-1193 with the same quotation. The last rules of a short page still stand covered until slice 3 gives the page its blank room; the walk of that room alone is left to slice 3: To do, point 1, its first item, and the first acceptance criterion. This slice walks its own change on the phone at 360 × 740 in a map run with „Pomarańczowy pasek”: the frame at the bottom, the one scroll at an element the frame would cover, the frame after a scroll of the player that brings the element under it, and an open bottom sheet with room above it, which the scroll of the hint leaves open and a scroll of the player closes; the page of a map with the pinned bar of „Wejdź →” where a later step can stand there; and it looks at a step of a first visit and at the computer layout, which do not change.
- **Change:** `src/browser/view/controls/react-tutorial-step.tsx` · `tests/view/tutorial-step-place.test.mjs` · `tests/view/tutorial-step.test.mjs`
- **Read:** `.runs/task-cycles/podpowiedzi-grupy-funkcje/task.md:26-33` To do, point 1 · Foundation entries, row 4 · Foundation entries, rows 6-7 · `foundations/decisions.md:16778-16799` D-482 · `foundations/decisions.md:16988-17009` D-536 · `foundations/decisions.md:6001-6021` D-396 · `foundations/invariants.md:1498-1507` function-and-file-size · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/tutorial-step.test.mjs:18-66` the places from rectangles · `tests/view/tutorial-step.test.mjs:808-865` a step of a later moment · `.claude/skills/loop2-play/SKILL.md:31-69` Start the game · `.claude/skills/loop2-play/SKILL.md:116-160` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-782` End the check
- **Model:** same — the order of places, the one scroll and the sheet decide each other, and today's cases have to hold
- **Risk:** none
- **Checks:** the failing tests of the new places written first in `npm test -- tests/view/tutorial-step-place.test.mjs`; `npm test -- tests/view/tutorial-step.test.mjs`; `npm test -- tests/view/tutorial-step-reach.test.mjs`; `npm test -- tests/view/tutorial-copy-amber.test.mjs`; `npm test -- tests/view/tutorial-menu-wait.test.mjs`; `npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`; the walk in a browser
- **Depends on:** Foundation entries, row 4 · Foundation entries, rows 6-7

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — D-536: the place at the bottom of the window comes first for a step of a later moment on the phone — D-536
- Foundation entries, row 6 — D-536: an open bottom sheet is a zone kept clear, and the hint waits where it leaves no room — D-536
- Foundation entries, row 7 — D-536: the one scroll that brings a covered element above the frame — D-536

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


