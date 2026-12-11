# Handoff — the agent of the plan's *Foundation entries*

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** The foundation entries of the plan, under `make-change`. Read `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/skill/foundation_step.md` whole and follow them. You take no row of the method's table of variants: your stage is the plan's *Foundation entries*. When you write an entry of an element, read that element's `SKILL.md` at the path `foundation_step.md` gives.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`. Base of your range: a2d43a64288b79db883d339a860719c4d3988796. Commit by explicit paths, commit messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3); never use another copy.

**Your range.** Write rows 1-23 of the table below. Rows 24-31 are text of the styleguide, written by slices 1 and 2; you write nothing for them. Change no file outside `foundations/`, save as your method gives.

**Frozen task.** `docs/task-cycles/wyglad-wspolny/task.md` — read its sections *To do*, *Questions to settle*, *Questions carried to cycle*, *Decisions in play* and *Settlements to record*.

**Plan.** `docs/task-cycles/wyglad-wspolny/plan.md` — your section is copied below word for word.

**Source of the projected wording** (each projected entry, with *Verification*, *Rationale* and *Rejected*), outside the repository: `a note in the author's private notes` (sha256 f907e34173fe, fingerprint 1893ae08). *Decisions in play* of the task gives the line of each entry.

**Answers of step 4.** Trust boundary: no. Irreversible operation: no. Open design choice: none. Never settle a reserved choice.

**Choices that bind you.**
- Quoted passages: keep word for word every passage a test under `tests/` quotes today whose meaning does not change, and add a new meaning as a sentence of its own beside it. `reports/planner-quotes.txt` lists candidate quotations that no longer stand in the projected wording.
- The text of an unchosen tab stands in `text-secondary`, as the *Rationale* of the projected D-276 says; do not word D-276 otherwise.
- „Wybierz mapę →” on Postać stays a link to `#/mapy` with the look of the main button (D-280, D-447). The header card of Postać does not exist yet; write only what the code of this task makes true.
- The look of the main button under the pointer is: its text underlined, its fill unchanged; pressed it also draws a frame inside the fill in `on-accent`. It needs no entry unless a projected entry speaks of it.

**Guidelines.** `foundations/` holds no code: no guideline file is named. `guidelines/coding.md` applies to any test you touch (you should touch none).

**Limits on checks.** Do not run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. `python -B .the-way/elements/common/foundation_check.py` is your check; broken quotations in test files that later slices change are expected — name them.

**Working copies.** Your directory is `.runs/foundation/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

**Report.** `docs/task-cycles/wyglad-wspolny/reports/foundation-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, save those named here.

---

## Foundation entries

The number before each entry is its place in this table, by which the slices name it. The writer of
the foundation step keeps word for word every passage a test under `tests/` quotes today whose
meaning does not change, and adds a new meaning as a sentence of its own beside it (Choice „quoted
passages”). In rows 1–7, 9 and 16–23 only the part the code of this task makes true is written
(WAY-126), as the task's *Decisions in play* gives it.

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. new: What does the accent of the browser view mean? (part) | decision | projected entry (task, *Decisions in play*) | Slices 1-4, 6-10, 14 |
| 2. D-39, changed in part: the backgrounds without `hint` | decision | projected entry | Slices 1, 3 |
| 3. D-40, changed in part: `selected`, the backgrounds without `hint`, the switch of a setting, a block over the screen; no `hint` and no `window-frame`; the lines of a bracket of a condition kept; the *Rationale* with no „and sections” | decision | projected entry; task, Questions carried to cycle and Q11 | Slices 1-5 |
| 4. D-42, changed in part: the thresholds of `accent` and `on-accent` and of the switch of a setting, no `hint` and no `window-frame` | decision | projected entry | Slices 1, 3, 5 |
| 5. D-44, changed in part: the kinds of the button, the frame of a destructive button, „Restart” no destructive button | decision | projected entry | Slices 4, 5, 10, 11, 17 |
| 6. D-274, changed in part: the three levels and the buttons that stand today | decision | projected entry; task, To do 7 and Q5 | Slices 1, 4, 8-11 |
| 7. D-276, changed in part: the look of a tab, its counter, the bar at the top and the bar that scrolls sideways | decision | projected entry | Slices 1, 4, 6 |
| 8. D-277, changed | decision | projected entry | Slice 4 |
| 9. D-279, changed in part: the frame of the action of a section and of a destructive button, the line of the chosen one | decision | projected entry | Slices 1, 3, 4 |
| 10. D-261, changed: its *Rationale* | decision | projected entry; task, To do 17 | none |
| 11. D-298, changed: its *Rationale* | decision | projected entry; task, To do 17 | none |
| 12. new: What folds and unfolds a part of a screen of the browser view? (worded so that a click on a group's header off the collapser opens what it opens today) | decision | projected entry; task, Questions carried to cycle | Slices 2, 5, 8, 9, 11, 12, 15 |
| 13. new: `collapser` | glossary term | projected entry; task, To do 17 | Slices 5, 8, 11, 12, 15 |
| 14. new: `action of a section` | glossary term | projected entry; task, To do 17 | Slices 4, 8, 9, 11 |
| 15. new: `switch of a setting` (with the example that stands at the merge, „Opisy”) | glossary term | projected entry; task, Questions carried to cycle | Slices 5 |
| 16. D-27, changed in part: the folded section on the login card | decision | projected entry | Slice 15 |
| 17. D-199, changed in part: the collapser of a tree's row and „Kup” as an action of a section | decision | projected entry | Slice 8 |
| 18. D-311, changed in part: the buttons of the header | decision | projected entry | Slice 10 |
| 19. D-275, in part: the actions under the form of the login card in the new palette, their look unchanged (the writer changes the entry only where a sentence of it turns false) | decision | projected entry | Slice 14 |
| 20. D-396, changed in part: the bar of tabs that scrolls sideways and the touch target of a control drawn smaller | decision | projected entry | Slices 5, 6 |
| 21. D-180, changed in part: the collapser of „Plan wyprawy” | decision | projected entry | Slice 12 |
| 22. new: Which shared controls besides the button, the fields and the pick cell do the screens build on? (part: the switch of a setting) | decision | projected entry | Slice 5 |
| 23. invariant design-token-contrast, changed in part: the pairs of `accent` and `on-accent` and of the knob of a switch that is off, no `hint` and no `window-frame`; check `tests/invariants/test_design_token_contrast.py` | invariant | projected entry | Slice 3 |
| 24. Settlements row 1: the two kinds of source of a value of the mockups | no foundation entry: styleguide text, written by Slice 1 | Settlements row 1 | Slice 1 |
| 25. Settlements row 2: the screen title 24 px in the phone layout | no foundation entry: styleguide text, written by Slice 1 | Settlements row 2 | Slice 1 |
| 26. Settlements row 3: the frame of the end-of-run window and its open item | no foundation entry: styleguide text, written by Slice 2 | Settlements row 3 | Slices 2, 10 |
| 27. Settlements row 4: the one larger main button | no foundation entry: styleguide text, written by Slice 1 | Settlements row 4 | Slices 1, 4, 8 |
| 28. Settlements row 5: the source of a value a threshold of contrast changed | no foundation entry: styleguide text, written by Slice 1 | Settlements row 5 | Slices 1, 3 |
| 29. Settlements row 6: the sizes of shared controls by place | no foundation entry: styleguide text, written by Slice 1 | Settlements row 6 | Slices 1, 4, 5, 6, 8-14 |
| 30. Settlements row 7: section headings, group headings, the credits' caption and cards | no foundation entry: styleguide text, written by Slices 1 and 2 | Settlements row 7 | Slices 2, 7-10, 12, 14, 15 |
| 31. Settlements row 8: which blocks over the screen cast a shadow | no foundation entry: styleguide text, written by Slices 1 (menu „Konto”) and 2 | Settlements row 8 | Slices 2, 3, 10 |

