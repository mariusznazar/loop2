# Handoff — the plan's Foundation entries

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku, HEAD ec7115de is your base.
- Your stage: the plan's *Foundation entries* (not a slice). Method: .the-way/task-cycle/change/SKILL.md, and .the-way/task-cycle/skill/foundation_step.md, read whole; for each entry the SKILL.md of its element, as foundation_step.md gives.
- Frozen task: .runs/task-cycles/ruch-osobno-od-rysunku/task.md (Decisions in play, Settlements to record). Spec: spec.md beside it (its Foundation entries section and the decisions it rests on). Plan: plan.md beside it, section "Foundation entries" and the text under its table. Do not read cycle.md or other files of the record directory.
- Write rows 1-6 of the plan's table now (six decisions, D-710 and D-711 new), and the quotation of D-271 in tests/craftsman-sprites.test.mjs as the plan says. Rows 7 and 8 (the two invariants) belong to slice 10: do not write them.
- New decisions take numbers D-710 and D-711 (range D-710..D-719 is reserved for this task).
- Run the check of the foundation with --skip-test-citations (two invariants of task 2 have no test yet).
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/foundation-report.md
- Your directory for working copies: .runs/foundation/
- Memory is scarce on this machine: tests at most 3 processes at once, never the full gate, no browser.

## Rows of Settlements to record (word for word)

## Settlements to record

Candidates: 7 shown, 4 accepted — 2026-12-23

Wiersze 1–3 to propozycje agenta, które przyjął doradca dnia za Mariusza, 2026-12-23: „S1, S2 i S3 przyjęte.” Wiersz 4 przyjął wcześniej, przy zadaniach 4 i 6. Mariusz nie potwierdził jeszcze żadnego.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Ruch postaci jest opisany w danych gry osobno od rysunku, więc jeden opis porusza każdą postacią, a nowa postać przejmuje go bez pisania ruchu od nowa. | decision | To do 1; cel zadania w planie | Zapisałby ruch osobno dla maga i dla rzemieślnika, a każda następna postać wymagałaby wszystkich ruchów od nowa. |
| 2 | Nowy ruch postaci dochodzi samą zmianą danych, bez wyjątku dla jednej czynności w kodzie sceny. | sentence of D-18 | To do 3 | Dopisałby w kodzie warunek dla każdej czynności, a zadania 6, 7 i 8 zderzałyby się w tym samym miejscu. |
| 3 | Opis każdego ruchu wskazuje obraz, na którym ruch stoi, gdy system ogranicza ruch. | sentence of D-317 | To do 1 | Brałby zawsze pierwszą klatkę, na której postać często dopiero stoi i nie widać, co robi. |
| 4 | Dopóki w grze stoi obecny rzemieślnik, jego ręcznie dorysowany strój jest jedynym wyjątkiem od reguły, że do postaci z paczki dorysowuje się tylko brakujący ruch. | sentence of D-271 | *Decisions in play*, D-271; propozycja R2, doradca dnia za Mariusza, 2026-12-23: „Propozycje W1–W6, M1–M5 i R1–R5 oraz cytat z dokumentu zadania 2 przyjęte.” | Zostawiłby w jednej decyzji dwa zdania, które sobie przeczą. |


## Working copies (word for word from the cycle rules)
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
