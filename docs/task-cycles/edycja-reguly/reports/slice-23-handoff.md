# Handoff — executor of slice 23, task "edycja-reguly"

The person who requested the cycle delegated intermediate choices to the cycle's orchestrator; nothing here is that person's approval.

- Worktree (work only from its root): `the worktree's root`, branch `task/edycja-reguly`. `node_modules` is installed there. Process pin `33adedc82603015eea7cce7fbf9cb005dfd78bf4` in `.the-way`.
- Your stage and variant: slice 23 of the plan, with `make-change`: "a slice, or the retry of a slice". Read WHOLE `.the-way/task-cycle/change/SKILL.md` and follow it; read `.the-way/task-cycle/change/slice.md` for how a slice is read, and the other files of that directory (`walkthrough.md`, `ui_check.md`) when your slice's section or the method sends you to them. You are not a skill: you read the method as a file.
- Boundary: make the slice's *Goal* within its *Change*, commit by path (`git add <file> ...`, never `-A`), return. You make no other slice, you do not write foundation entries (the foundation step has written them), and you do not start a review.
- Report path (input of the cycle's scripts; the name starts with your stage): `.runs/task-cycles/edycja-reguly/reports/executor-23-report.md`. Its mandatory sections include **Unread material**, **Searches not found or unclear**, **Other places that state what changed** and your own-work check (as the method gives); `none` is an answer.
- Directory for your working copies: `.runs/executor-23/` under the worktree.
- Task, plan and other files of the record directory are not yours to read unless a line below or your *Read* names them. The frozen task is `.runs/task-cycles/edycja-reguly/task-frozen.md`; the plan is `.runs/task-cycles/edycja-reguly/plan.md`.
- Checks you run: the focused checks of your *Checks* (each with command and exit code in your report). The full gate (`npm test` with no file, the whole suite) is NOT yours: the cycle holds it back until a start signal and runs it itself. Where a *Checks* line runs `npm test -- <file>` it runs that file alone. A test that fails on the slice's base too is none of your slice's unless its *Goal* names it (see `slice.md`); measure it on the base.
- Citations: the final gate runs `python -B .the-way/elements/common/foundation_check.py`, which checks every line `decision:` and `invariant:` of the tests against the foundation. Whether or not your *Checks* list it, run it and make it list no failure in any file you change or create: each quotation must begin a sentence of a binding sentence of the entry it names (as the foundation now holds it). Failures in files you do not change are later slices'.
- Risk of the slice: none.
- Walk: this slice has none.

Copied word for word from the cycle's rules ("Working copies"):

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## The slice, copied word for word from the plan

### Slice 23 — Tests first: rows and drag in the tests of the program panel

- **Goal:** The cases of `tests/view/program-panel.test.mjs` that drag a rule by its handle, press „↑”, „↓” or „Usuń” in a row or „✕” in a header, read „sprawdzane od góry” or press „+ dodaj grupę” read what Slices 26 and 27 make: the drag of the whole line on pointer events, no arrow and no deletion in rows and headers, „sprawdzany od góry — wygrywa pierwsza grupa i pierwsza reguła w niej, których warunek jest spełniony” and „+ grupa”. The plaques „teraz” and „potem” in `tests/view/rule-plaques.test.mjs` and `tests/view/rule-plaques-look.test.mjs` stand on the right of the row over its time and „Wykonano {n}×”. `tests/view/program-panel.test.mjs`, `tests/view/rule-plaques.test.mjs` and `tests/view/rule-plaques-look.test.mjs` fail until Slice 27. The `decision:` lines quote Foundation entries, rows 1, 5, 12 and 15.
- **Change:** `tests/view/program-panel.test.mjs` · `tests/view/rule-plaques.test.mjs` · `tests/view/rule-plaques-look.test.mjs`
- **Read:** `tests/view/program-panel.test.mjs:1-140` · `.runs/task-cycles/edycja-reguly/task-frozen.md:75-88` To do · Foundation entries, row 1 · Foundation entries, row 5 · Foundation entries, row 12 · Foundation entries, row 15 · `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md`
- **Model:** same — tests that fix the behaviour later slices make, written against no code yet
- **Risk:** none
- **Checks:** `npm test -- tests/view/program-panel.test.mjs`, `npm test -- tests/view/rule-plaques.test.mjs` and `npm test -- tests/view/rule-plaques-look.test.mjs` run and fail only in the cases of the rows, the line over the list, „+ grupa” and the drag · `python -B .the-way/elements/common/foundation_check.py` — no failure of a citation in a file of this slice's *Change* · `npx prettier --check tests/view/program-panel.test.mjs tests/view/rule-plaques.test.mjs tests/view/rule-plaques-look.test.mjs`
- **Depends on:** Slice 22 · Foundation entries, rows 1, 5, 12 and 15

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Przełącznik „wszystkie / którykolwiek” listy warunku to wspólny przełącznik złączonych przycisków, a „⋯” wiersza warunku to wspólny przycisk „⋯” z menu (D-501), i D-288 mówi, że edycja używa tych kontrolek (D-508).
- row 3 — W czasie edycji podpowiedzi samouczka z kolumny programu — o odkryciu, o kolejności reguł, o ognisku i o zmianie kopii — nie stoją i nie liczą się jako pokazane; stają, gdy wraca lista, jeśli ich chwila jeszcze trwa; drugie miejsce podpowiedzi o ognisku w edycji zostaje jak w D-482. Obowiązuje do scalenia zadania 6, które przepina podpowiedzi samouczka i, pisząc D-482, to zdanie zachowuje, zmienia albo zdejmuje.
- row 4 — „W nawias” listy z co najmniej dwiema częściami stoi w górnej linii ramki tej listy, za przełącznikiem i jego linią, tam, gdzie w ramce nawiasu stoi „Usuń nawias”.

## Foundation entries named in your section (read each whole, by its range at the current head)

- Foundation entries row 1: D-288 — How does the player write a program rule? — written; now at `foundations/decisions.md:10582-10645`
- Foundation entries row 5: D-93 — What does a program rule show the player? — written; now at `foundations/decisions.md:9171-9230`
- Foundation entries row 12: D-297 — What moves a program rule across the edge of its rule group? — written; now at `foundations/decisions.md:10758-10772`
- Foundation entries row 15: D-304 — Where does the player add a rule group? — written; now at `foundations/decisions.md:10836-10853`
- D-516 (new, written by the foundation step as `the cycle's`; D-516 holds the controls of a list of a condition — rows 1 and 4 of the task's settlements — and D-517 the hints while the editing stands — row 3): `foundations/decisions.md:10907-10923`
- D-517 (new, written by the foundation step as `the cycle's`; D-516 holds the controls of a list of a condition — rows 1 and 4 of the task's settlements — and D-517 the hints while the editing stands — row 3): `foundations/decisions.md:10924-10938`

## Choices of the plan your Goal names (copied)

(none)

## Reading

Read what your *Read* names: the passages of the frozen task by their line ranges, the ranges of code and tests, and the guideline files each WHOLE. A range of code or tests is as it stands at your base; if an earlier slice moved it, find it again by its name. Every file you change you read whole before changing it (the method says so).

## Return

Status (`done`, `done with concerns`, `questions`, `returned`, `blocked`), commits, a one-line check result naming what failed or did not run, the report path, questions and concerns, **Unread material**, **Searches not found or unclear**.
