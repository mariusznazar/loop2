# Handoff — executor of slice 20, task "edycja-reguly"

The person who requested the cycle delegated intermediate choices to the cycle's orchestrator; nothing here is that person's approval.

- Worktree (work only from its root): `the worktree's root`, branch `task/edycja-reguly`. `node_modules` is installed there. Process pin `33adedc82603015eea7cce7fbf9cb005dfd78bf4` in `.the-way`.
- Your stage and variant: slice 20 of the plan, with `make-change`: "a slice, or the retry of a slice". Read WHOLE `.the-way/task-cycle/change/SKILL.md` and follow it; read `.the-way/task-cycle/change/slice.md` for how a slice is read, and the other files of that directory (`walkthrough.md`, `ui_check.md`) when your slice's section or the method sends you to them. You are not a skill: you read the method as a file.
- Boundary: make the slice's *Goal* within its *Change*, commit by path (`git add <file> ...`, never `-A`), return. You make no other slice, you do not write foundation entries (the foundation step has written them), and you do not start a review.
- Report path (input of the cycle's scripts; the name starts with your stage): `.runs/task-cycles/edycja-reguly/reports/executor-20-report.md`. Its mandatory sections include **Unread material**, **Searches not found or unclear**, **Other places that state what changed** and your own-work check (as the method gives); `none` is an answer.
- Directory for your working copies: `.runs/executor-20/` under the worktree.
- Task, plan and other files of the record directory are not yours to read unless a line below or your *Read* names them. The frozen task is `.runs/task-cycles/edycja-reguly/task-frozen.md`; the plan is `.runs/task-cycles/edycja-reguly/plan.md`.
- Checks you run: the focused checks of your *Checks* (each with command and exit code in your report). The full gate (`npm test` with no file, the whole suite) is NOT yours: the cycle holds it back until a start signal and runs it itself. Where a *Checks* line runs `npm test -- <file>` it runs that file alone. A test that fails on the slice's base too is none of your slice's unless its *Goal* names it (see `slice.md`); measure it on the base.
- Citations: the final gate runs `python -B .the-way/elements/common/foundation_check.py`, which checks every line `decision:` and `invariant:` of the tests against the foundation. Whether or not your *Checks* list it, run it and make it list no failure in any file you change or create: each quotation must begin a sentence of a binding sentence of the entry it names (as the foundation now holds it). Failures in files you do not change are later slices'.
- Risk of the slice: none.
- Walk: this slice has none.

Copied word for word from the cycle's rules ("Working copies"):

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## The slice, copied word for word from the plan

### Slice 20 — Tests first: the editing in place of the list, in the tests of the editor

- **Goal:** The cases of `tests/view/rule-editor.test.mjs` that open the window of a rule or a group under its row, that read it lying over the rows below, that read „+ reguła” opening it, the folding of a group with a window open and the scroll after closing read what Slice 21 makes: the editing in place of the list, „+ reguła” opening the editing of the new rule with its pick of the condition open and „Zawsze → Eksploruj” standing there, folding changing nothing of an open editing, the list after closing folded as at opening and scrolled to the row or the header of its folded group. The state of the open rule stands in `src/browser/view/open-rule.ts`, which Slice 5 made. The cases of the drag, the arrows and the rows in this file stay for Slice 22. The cases of `tests/view/hint-frame.test.mjs` that read a window of a rule over a frame of a hint read that the editing, standing in place of the list, never lies over one, and its comment that names `tests/view/rule-window.test.mjs`, which Slice 15 deleted, names the file that took its cases. `tests/view/rule-editor.test.mjs` and `tests/view/hint-frame.test.mjs` fail until Slice 21. The `decision:` lines quote Foundation entries, rows 1, 4 and 6. Slice 12 (the pick in the editing) left 18 cases of `tests/view/rule-editor.test.mjs` failing — they read the old pick (the editing opening on the condition pick, cells in unnamed sections, a pick moving to the next field, the number field focused by the editing, a window reaching past the end of the list); the list of the failing cases of the view tests after slice 12 stands in `.runs/task-cycles/edycja-reguly/reports/executor-12-walk/after-failing-view-tests.txt` (and that before it in `base-failing-view-tests.txt`, one test of which, in `body-row-cells.test.mjs`, fails on the base and is none of the slices'). This slice rewrites each of those cases of this file to read the behaviour of the editing as the task gives it, or deletes a case that reads what no longer exists, and leaves no case of the file failing for that reason. Slice 16 left the case of `tests/view/rule-editor.test.mjs` at line 2269 failing (it clicks „✕”); this slice rewrites it to close by „Gotowe” or „← Program”.
- **Change:** `tests/view/rule-editor.test.mjs` · `tests/view/hint-frame.test.mjs`
- **Read:** `tests/view/rule-editor.test.mjs:1-160` · `.runs/task-cycles/edycja-reguly/task-frozen.md:31-44` To do · `.runs/task-cycles/edycja-reguly/task-frozen.md:256-261` Decisions in play · Foundation entries, row 1 · Foundation entries, row 4 · Foundation entries, row 6 · `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md`
- **Model:** same — tests that fix the behaviour a later slice makes, written against no code yet
- **Risk:** none
- **Checks:** `npm test -- tests/view/rule-editor.test.mjs` and `npm test -- tests/view/hint-frame.test.mjs` run and fail only in the cases of the editing in place of the list · `python -B .the-way/elements/common/foundation_check.py` — no failure of a citation in a file of this slice's *Change* · `npx prettier --check tests/view/rule-editor.test.mjs tests/view/hint-frame.test.mjs`
- **Depends on:** Slice 17 · Foundation entries, rows 1, 4 and 6

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Przełącznik „wszystkie / którykolwiek” listy warunku to wspólny przełącznik złączonych przycisków, a „⋯” wiersza warunku to wspólny przycisk „⋯” z menu (D-501), i D-288 mówi, że edycja używa tych kontrolek (D-508).
- row 3 — W czasie edycji podpowiedzi samouczka z kolumny programu — o odkryciu, o kolejności reguł, o ognisku i o zmianie kopii — nie stoją i nie liczą się jako pokazane; stają, gdy wraca lista, jeśli ich chwila jeszcze trwa; drugie miejsce podpowiedzi o ognisku w edycji zostaje jak w D-482. Obowiązuje do scalenia zadania 6, które przepina podpowiedzi samouczka i, pisząc D-482, to zdanie zachowuje, zmienia albo zdejmuje.
- row 4 — „W nawias” listy z co najmniej dwiema częściami stoi w górnej linii ramki tej listy, za przełącznikiem i jego linią, tam, gdzie w ramce nawiasu stoi „Usuń nawias”.

## Foundation entries named in your section (read each whole, by its range at the current head)

- Foundation entries row 1: D-288 — How does the player write a program rule? — written; now at `foundations/decisions.md:10582-10645`
- Foundation entries row 4: D-124 — What does „+ reguła” do? — written; now at `foundations/decisions.md:8800-8822`
- Foundation entries row 6: D-350 — How does the editing of a rule meet the folding of the rule group of its rule? — written; now at `foundations/decisions.md:11308-11322`
- D-516 (new, written by the foundation step as `the cycle's`; D-516 holds the controls of a list of a condition — rows 1 and 4 of the task's settlements — and D-517 the hints while the editing stands — row 3): `foundations/decisions.md:10907-10923`
- D-517 (new, written by the foundation step as `the cycle's`; D-516 holds the controls of a list of a condition — rows 1 and 4 of the task's settlements — and D-517 the hints while the editing stands — row 3): `foundations/decisions.md:10924-10938`

## Choices of the plan your Goal names (copied)

(none)

## Reading

Read what your *Read* names: the passages of the frozen task by their line ranges, the ranges of code and tests, and the guideline files each WHOLE. A range of code or tests is as it stands at your base; if an earlier slice moved it, find it again by its name. Every file you change you read whole before changing it (the method says so).

## Return

Status (`done`, `done with concerns`, `questions`, `returned`, `blocked`), commits, a one-line check result naming what failed or did not run, the report path, questions and concerns, **Unread material**, **Searches not found or unclear**.
