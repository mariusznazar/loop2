# Handoff — executor of slice 19, task "edycja-reguly"

The person who requested the cycle delegated intermediate choices to the cycle's orchestrator; nothing here is that person's approval.

- Worktree (work only from its root): `the worktree's root`, branch `task/edycja-reguly`. `node_modules` is installed there. Process pin `33adedc82603015eea7cce7fbf9cb005dfd78bf4` in `.the-way`.
- Your stage and variant: slice 19 of the plan, with `make-change`: "a slice, or the retry of a slice". Read WHOLE `.the-way/task-cycle/change/SKILL.md` and follow it; read `.the-way/task-cycle/change/slice.md` for how a slice is read, and the other files of that directory (`walkthrough.md`, `ui_check.md`) when your slice's section or the method sends you to them. You are not a skill: you read the method as a file.
- Boundary: make the slice's *Goal* within its *Change*, commit by path (`git add <file> ...`, never `-A`), return. You make no other slice, you do not write foundation entries (the foundation step has written them), and you do not start a review.
- Report path (input of the cycle's scripts; the name starts with your stage): `.runs/task-cycles/edycja-reguly/reports/executor-19-report.md`. Its mandatory sections include **Unread material**, **Searches not found or unclear**, **Other places that state what changed** and your own-work check (as the method gives); `none` is an answer.
- Directory for your working copies: `.runs/executor-19/` under the worktree.
- Task, plan and other files of the record directory are not yours to read unless a line below or your *Read* names them. The frozen task is `.runs/task-cycles/edycja-reguly/task-frozen.md`; the plan is `.runs/task-cycles/edycja-reguly/plan.md`.
- Checks you run: the focused checks of your *Checks* (each with command and exit code in your report). The full gate (`npm test` with no file, the whole suite) is NOT yours: the cycle holds it back until a start signal and runs it itself. Where a *Checks* line runs `npm test -- <file>` it runs that file alone. A test that fails on the slice's base too is none of your slice's unless its *Goal* names it (see `slice.md`); measure it on the base.
- Citations: the final gate runs `python -B .the-way/elements/common/foundation_check.py`, which checks every line `decision:` and `invariant:` of the tests against the foundation. Whether or not your *Checks* list it, run it and make it list no failure in any file you change or create: each quotation must begin a sentence of a binding sentence of the entry it names (as the foundation now holds it). Failures in files you do not change are later slices'.
- Risk of the slice: none.
- Walk: this slice has none.

Copied word for word from the cycle's rules ("Working copies"):

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## The slice, copied word for word from the plan

### Slice 19 — Tests first: the hints of the column and the phone layout while the editing stands

- **Goal:** The tests of `tests/view/hints-program-panel.test.mjs` say what Slice 21 makes, and fail until it: while the editing stands in place of the list, the hints of the tutorial whose place is the column of the program — on the discovery, on the order of the rules, on the campfire and on the change of the copy — do not stand and do not count as shown; they stand again as the list comes back, where their moment still lasts, the hint on the change of the copy at the bar „Niezapisane zmiany”; the second place of the hint on the campfire stays as Slice 16 left it (row 3), as D-482 and the task's answer to Q2 give it; a window over a frame of a hint no longer happens. In the phone layout the editing stands in the tab „Program”, and a change of tab and back leaves it open with its pick open and its typed text; the band of a discovery stands over the column and the editing under it stays open; the editing is not seen while the window of the end of the map run stands and stands again as it was once it closes. The cases that read „sprawdzane od góry” stay for Slice 24. `tests/view/hints-program-panel.test.mjs` fails until Slice 21. The `decision:` lines quote Foundation entries, row 1 and the sentences of D-311 and D-515 the task quotes.
- **Change:** `tests/view/hints-program-panel.test.mjs`
- **Read:** `.runs/task-cycles/edycja-reguly/task-frozen.md:33-34` To do · `.runs/task-cycles/edycja-reguly/task-frozen.md:44-44` To do · `.runs/task-cycles/edycja-reguly/task-frozen.md:93-93` To do · `.runs/task-cycles/edycja-reguly/task-frozen.md:149-156` Questions to settle · `.runs/task-cycles/edycja-reguly/task-frozen.md:280-285` Decisions in play · `.runs/task-cycles/edycja-reguly/task-frozen.md:347-347` Settlements to record · Foundation entries, row 1 · `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md`
- **Model:** same — tests that fix the behaviour a later slice makes, written against no code yet
- **Risk:** none
- **Checks:** `npm test -- tests/view/hints-program-panel.test.mjs` runs and fails only in the cases of the editing in place of the list · `python -B .the-way/elements/common/foundation_check.py` — no failure of a citation in a file of this slice's *Change* · `npx prettier --check tests/view/hints-program-panel.test.mjs`
- **Depends on:** Slice 17 · Foundation entries, rows 1, 18 and 19

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Przełącznik „wszystkie / którykolwiek” listy warunku to wspólny przełącznik złączonych przycisków, a „⋯” wiersza warunku to wspólny przycisk „⋯” z menu (D-501), i D-288 mówi, że edycja używa tych kontrolek (D-508).
- row 3 — W czasie edycji podpowiedzi samouczka z kolumny programu — o odkryciu, o kolejności reguł, o ognisku i o zmianie kopii — nie stoją i nie liczą się jako pokazane; stają, gdy wraca lista, jeśli ich chwila jeszcze trwa; drugie miejsce podpowiedzi o ognisku w edycji zostaje jak w D-482. Obowiązuje do scalenia zadania 6, które przepina podpowiedzi samouczka i, pisząc D-482, to zdanie zachowuje, zmienia albo zdejmuje.
- row 4 — „W nawias” listy z co najmniej dwiema częściami stoi w górnej linii ramki tej listy, za przełącznikiem i jego linią, tam, gdzie w ramce nawiasu stoi „Usuń nawias”.

## Foundation entries named in your section (read each whole, by its range at the current head)

- Foundation entries row 1: D-288 — How does the player write a program rule? — written; now at `foundations/decisions.md:10582-10645`
- Foundation entries row 18: D-311 — How is the screen of a map run laid out? — written; now at `foundations/decisions.md:11929-12073`
- Foundation entries row 19: D-515 — How is the screen of a map run laid out in the phone layout? — written; now at `foundations/decisions.md:12718-12738`
- D-516 (new, written by the foundation step as `the cycle's`; D-516 holds the controls of a list of a condition — rows 1 and 4 of the task's settlements — and D-517 the hints while the editing stands — row 3): `foundations/decisions.md:10907-10923`
- D-517 (new, written by the foundation step as `the cycle's`; D-516 holds the controls of a list of a condition — rows 1 and 4 of the task's settlements — and D-517 the hints while the editing stands — row 3): `foundations/decisions.md:10924-10938`

## Choices of the plan your Goal names (copied)

(none)

## Reading

Read what your *Read* names: the passages of the frozen task by their line ranges, the ranges of code and tests, and the guideline files each WHOLE. A range of code or tests is as it stands at your base; if an earlier slice moved it, find it again by its name. Every file you change you read whole before changing it (the method says so).

## Return

Status (`done`, `done with concerns`, `questions`, `returned`, `blocked`), commits, a one-line check result naming what failed or did not run, the report path, questions and concerns, **Unread material**, **Searches not found or unclear**.
