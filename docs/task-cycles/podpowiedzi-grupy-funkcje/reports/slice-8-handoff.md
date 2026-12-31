# Handoff — executor of slice 8

You act under the delegation of the user who started the task cycle; your answers are never the human's approval.

- Worktree: the task's worktree (work from its root). Base of your slice: 46554b6380064e8f8fc7ef4fdb8946adc6002f4d (branch task/podpowiedzi-grupy-funkcje).
- Method: .the-way/task-cycle/change/SKILL.md (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; a file it names only when its step comes.
- Stage and boundary: make this slice, commit, return before review.
- Every path you read, edit or write lies under the worktree: ... . the main checkout's src/... and its other top-level directories are the main checkout, another tree: never edit or write there.
- Frozen task: .runs/task-cycles/podpowiedzi-grupy-funkcje/task.md (read the passages your *Read* names). Plan: .runs/task-cycles/podpowiedzi-grupy-funkcje/plan.md (your section is copied below). No spec.
- Two questions at start: no trust boundary, no irreversible operation. No new decision numbers for you.
- Report: .runs/task-cycles/podpowiedzi-grupy-funkcje/reports/slice-8-report.md — it is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
- Working directory for your copies: .runs/executor-8/
- Do not read cycle.md or other agents' files of the record directory unless named here.
- Current ranges in foundations/decisions.md of the decisions of your *Read* (and D-482, D-810, D-1221): D-1142:10636-10652 · D-482:16778-16802 · D-526:16915-16927 · D-810:17015-17056 · D-1190:17090-17107 · D-1191:17108-17127 · D-1192:17128-17143 · D-1221:17320-17353 · . Rows 1, 2 and 3 of the plan's *Foundation entries* are D-1190, D-1191 and D-1192.
- What earlier slices left (find code by name, lines moved): slice 5 (6a4c2a337) src/browser/view/program-advice-report.ts; slice 6 (801f7692e) src/browser/sim/program-advice.ts, whose caller excludes the program the copy came from (P-10), and the data of `sameRules` and `longGroup`; slice 7 (46554b638) the words src/browser/view/program-advice-words.ts, the layer's drawing and the held advice type in tutorial-shared.ts, with a `copy` field that the panel is to fill (P-9).
- Acceptance criterion 1 and 2 are held by tests/browser/tutorial-phone.test.mjs (slice 3).
- The walk: phone 360 × 740 and computer; no screen shows a later step with a real bottom sheet; a composed saved game is described in the reports slice-1-report.md and slice-3-report.md of the record's reports/ directory, which you may read, with slice-3-walk.mjs beside them. Check at least 6 GB free; one browser, headless; push no screenshot anywhere; keep a screenshot of each of the two hints on the phone in reports/ (names slice-8-*.png).
- READ WHOLE every file your *Read* names, the guideline files and src/browser/AGENTS.md included, before you change code; a report that names one of them unread comes back to you. Read a long file in several parts where one read is truncated.
- Where your change alters what a user sees, walk through it in the running product as .the-way/task-cycle/change/walkthrough.md gives. Remove your working copies before you return.
- Every check of your report carries its command and exit code.

## Your slice, copied from the plan

### Slice 8 — the two hints stand at a closed editing

- **Goal:** When the editing of a rule or of a group closes, on Programy and in a map run, in a camp program too, the player gets at most one hint about the layout of the program, as points 2-9 of *To do* ask; a drag and an entry to the screen raise none, and the map run goes on. P-7: The tracker holds one advice at a time. A closing leaves the advice that stands on the screen as long as it fits; otherwise it takes the first of „Wspólny warunek”, „Te same reguły”, „Długa grupa” that fits and is not among the hints shown. Where none of them does, the advice held stays as it is. The advice that lost waits for the next closing, in no queue. Without a closing, the advice held moves to the next group of its kind that fits, its text with it, or goes where none fits; bringing the hints back shows it again while its group fits. P-8: The mark `data-tutorial` may hold several names with a space between two, as `data-tutorial-window` does, since one header may carry both new hints. The hook marks the header of the first group from the top that fits, folded or not. P-10: The other programs compared are the saved programs of the same kind in the order of their list, without the program shown and, where the copy is shown, without the program the copy came from. P-9: The words for a map run (with „zapisz program”) stand where the panel shows the copy of the map run; where the run screen shows a saved program it edits that program itself, so the words of the screen Programy stand there. The hook that slice 5 left in `src/browser/view/program-advice-report.ts` reports the three advices, read by what slice 6 left in `src/browser/sim/program-advice.ts`; the choice between them stands in `src/browser/view/tutorial-shared.ts`; the layer of slice 7 draws the one held. The slice walks both hints on the phone and on the computer, and its walk also covers what slices 6 and 7 leave to it: points 2-9 of *To do* and the third acceptance criterion as the player sees them, with the choice of variables that stands between „Zrób z tego funkcję” and the function put in (D-1142); a sentence of point 9 that this way makes untrue is reported, not reworded. On the same walk, on the phone, the amber frame of a changed rule (D-1221) is looked at while a step of the tutorial stands over the list, which a closed editing that raises a hint shows (task, Context, PR 315, point 2); slice 4 could not look at it. A fault seen is reported. A name the player typed for a program or a group stays as typed in the hint's text, `{imię}` included: found by slice 7, whose layer replaces `{imię}` in every text after the words are filled.
- **Change:** `src/browser/view/program-advice-report.ts` · `src/browser/view/tutorial-shared.ts` · `src/browser/view/tutorial-tracker.ts` · `src/browser/view/program-panel.tsx` · `tests/view/tutorial-program-advice.test.mjs` · `src/browser/view/tutorial-layer.tsx` · `src/browser/view/program-advice-words.ts`
- **Read:** `.runs/task-cycles/podpowiedzi-grupy-funkcje/task.md:34-55` To do, points 2-9 · `.runs/task-cycles/podpowiedzi-grupy-funkcje/task.md:60-61` Acceptance criteria, the third · `.runs/task-cycles/podpowiedzi-grupy-funkcje/task.md:118-118` Context, the choice of variables · Foundation entries, rows 1-3 · `foundations/decisions.md:16912-16924` D-526 · `foundations/decisions.md:10636-10652` D-1142 · `foundations/invariants.md:1498-1507` function-and-file-size · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/view/program-panel.tsx:380-520` ProgramPanelView · `tests/view/program-panel-advice.test.mjs:1-135` the panel's reports · `.claude/skills/loop2-play/SKILL.md:31-69` Start the game
- **Model:** same — the panel, the tracker and the hints already shown must agree at each closing
- **Risk:** none
- **Checks:** the failing tests written first in `npm test -- tests/view/tutorial-program-advice.test.mjs`, a camp program and a map run among its cases; `npm test -- tests/view/program-panel-advice.test.mjs`; `npm test -- tests/view/tutorial-shared-condition.test.mjs`; `npm test -- tests/view/tutorial-tracker.test.mjs`; `npm test -- tests/view/tutorial-layer.test.mjs`; `npm test -- tests/view/program-panel.test.mjs`; `npm test -- tests/view/camp-programs.test.mjs`; `npm test -- tests/browser/tutorial-phone.test.mjs`; `npm test -- tests/quality/test_function_and_file_size.py`; the walk in a browser
- **Depends on:** Slice 3 · Slice 5 · Slice 6 · Slice 7 · Foundation entries, rows 1-3

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — a new decision (from D-1190): the hint about a long group — D-1190
- Foundation entries, row 2 — a new decision: the hint about the same rules in a second place — D-1191
- Foundation entries, row 3 — a new decision: at most one hint about the layout of a program at a closing, and their order — D-1192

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


