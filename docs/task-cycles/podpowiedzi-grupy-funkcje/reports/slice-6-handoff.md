# Handoff — executor of slice 6

You act under the delegation of the user who started the task cycle; your answers are never the human's approval.

- Worktree: the task's worktree (work from its root). Base of your slice: 6a4c2a33748018383f94d7ffddba2cb285fa90cb (branch task/podpowiedzi-grupy-funkcje).
- Method: .the-way/task-cycle/change/SKILL.md (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; a file it names only when its step comes.
- Stage and boundary: make this slice, commit, return before review.
- Frozen task: .runs/task-cycles/podpowiedzi-grupy-funkcje/task.md (read the passages your *Read* names). Plan: .runs/task-cycles/podpowiedzi-grupy-funkcje/plan.md (your section is copied below). No spec.
- Two questions at start: no trust boundary, no irreversible operation. No new decision numbers for you.
- Report: .runs/task-cycles/podpowiedzi-grupy-funkcje/reports/slice-6-report.md — it is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
- Working directory for your copies: .runs/executor-6/
- Do not read cycle.md or other agents' files of the record directory unless named here.
- Current ranges in foundations/decisions.md of the decisions of your *Read* (they moved after the plan was written; these hold): D-18:299-329 · D-206:4129-4180 · D-547:10211-10235 · D-1140:10606-10618 · D-1141:10619-10635 · D-1142:10636-10652 · D-1146:10694-10706 · D-622:15398-15420 · D-482:16778-16802 · D-530:16976-16990 · D-810:17015-17056 · D-1190:17090-17107 · D-1191:17108-17127 · D-1192:17128-17143 · . Rows 1-3 of the plan's *Foundation entries* are D-1190, D-1191 and D-1192.
- Slice 5 (6a4c2a337) made the view pass over a kind of hint it does not know and moved the panel's reports into src/browser/view/program-advice-report.ts. Your data add the new kind; the view's tests you run must stay green.
- READ WHOLE every file your *Read* names, the guideline files included, before you change code; a report that names one of them unread comes back to you. Read a long file in several parts where one read is truncated.
- Where your change alters what a user sees (the trees of a map, if you move them), walk through it in the running product as .the-way/task-cycle/change/walkthrough.md gives. A screenshot stays in the record's reports/ directory; push none anywhere. Remove your working copies before you return; make none outside your directory under .runs/.
- Every check of your report carries its command and exit code.

## Your slice, copied from the plan

### Slice 6 — the readings and the data of the two hints, and the trees of a map

- **Goal:** The game can read from a program which groups the two new hints speak of, and its data hold the hints with their exact texts; nothing raises them yet. P-6: The readings of the program stand in one new pure file `src/browser/sim/program-advice.ts`; the new hints are `sameRules` and `longGroup`, of a new kind of hint `programAdvice`, with moments of the same names and the elements `sameRulesHeader` and `longGroupHeader`. A long group holds at least eight rules, a use of a function counted as one. The same rules are at least three rules that fill a whole group of the program shown and stand in a row, in the same order, with the same conditions and actions, compared by `sameData` without their numbers, anywhere in a group of another program given to the reading, else of another group of the same program, whatever the conditions of the groups; the reading names the first program of the list that fits, else the first group. A group for which `makeRefusal` gives a reason gets none. Each reading goes through the groups from the top. P-10: The other programs compared are the saved programs of the same kind in the order of their list, without the program shown and, where the copy is shown, without the program the copy came from. The caller gives the reading that list. The words of points 7, 8 and 9 of *To do* stand in the data with the forms of the numbers and the places of the program's name, the group's name and its number. Slice 5 left the view ready for a kind of hint it does not draw. The names shown stay in the saved game as names, so neither its shape nor its version changes. A test of the simulation plays a program, the same program split as the text of point 8 says, and one with a function put in as the text of point 9 says, and gets the same course each time. Slices 7 and 8 draw and raise the hints; the walk of points 2-9 of *To do* and of the third acceptance criterion is left to slice 8. Apart from that, the map „Las — rozstaje” is looked at in the game in light snow and in clear weather, at both sizes of the scene: if the far trees of `FOREST_AT_CROSSROADS` vanish in the fog, they move nearer as those of „Las — młodnik” do, and D-622 stays kept; if they are seen, the data stay and the report says so.
- **Change:** `src/browser/sim/program-advice.ts` · `src/browser/sim/data/hints.ts` · `src/browser/sim/data/scene-landscape.ts` · `tests/sim/program-advice.test.mjs` · `tests/sim/hints.test.mjs`
- **Read:** `.runs/task-cycles/podpowiedzi-grupy-funkcje/task.md:34-55` To do, points 2-9 · `.runs/task-cycles/podpowiedzi-grupy-funkcje/task.md:57-61` Acceptance criteria · `.runs/task-cycles/podpowiedzi-grupy-funkcje/task.md:116-136` Context · Foundation entries, rows 1-3 · `foundations/part_map.md:37-57` simulation · `foundations/decisions.md:4129-4180` D-206 · `foundations/decisions.md:16778-16799` D-482 · `foundations/decisions.md:16973-16987` D-530 · `foundations/decisions.md:10211-10235` D-547 · `foundations/decisions.md:15398-15420` D-622 · `foundations/decisions.md:17010-17055` D-810 · `foundations/decisions.md:10606-10618` D-1140 · `foundations/decisions.md:10619-10635` D-1141 · `foundations/decisions.md:10636-10652` D-1142 · `foundations/decisions.md:10694-10706` D-1146 · `foundations/decisions.md:299-329` D-18 · `foundations/invariants.md:215-226` simulation-isolation · `foundations/invariants.md:1398-1407` simulation-type-check · `foundations/invariants.md:237-247` content-identifiers · `foundations/invariants.md:1088-1097` save-version · `foundations/invariants.md:1438-1447` saved-game-reader · `foundations/invariants.md:364-373` terrain-drawing-numbers · `foundations/invariants.md:1368-1377` scene-picture-coverage · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/sim/shared-condition.ts` · `src/browser/sim/program-lookup.ts` · `tests/sim/shared-condition.test.mjs` · `src/browser/sim/function-acts.ts:60-215` makeRefusal and makeFunction · `.claude/skills/loop2-scene-art/SKILL.md:111-194` The three checks · `.claude/skills/loop2-scene-art/SKILL.md:546-666` Landscapes, light and weather, and The still pictures of the kinds of place · `.claude/skills/loop2-play/SKILL.md:31-69` Start the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:481-645` Check the look of the scene
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests written first in `npm test -- tests/sim/program-advice.test.mjs`; `npm test -- tests/sim/hints.test.mjs`; `npm test -- tests/sim/shared-condition.test.mjs`; `npm test -- tests/sim/saved-game.test.mjs`; `npm test -- tests/view/tutorial-moments.test.mjs`; `npm test -- tests/view/tutorial-tracker.test.mjs`; `npm test -- tests/view/tutorial-layer.test.mjs`; where trees move, `npm test -- tests/view/scene-landscape.test.mjs`; `npm test -- tests/sim/map-landscapes.test.mjs`; `npm test -- tests/scene-stills.test.mjs`; `npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`; the look at the map in a browser
- **Depends on:** Slice 5 · Foundation entries, rows 1-3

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


