# Handoff — designer of the spec

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`, base `4303960a`.
- Your method: `.the-way/task-cycle/spec/SKILL.md` — you **write** the spec (read `design.md` beside it).
- Boundary: the reviewed spec. No plan, no code.
- Frozen task, read whole: `docs/task-cycles/walka-cios-po-ciosie/task.md`. It is in Polish.
- Spec path: `docs/task-cycles/walka-cios-po-ciosie/spec.md`.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/designer-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file.
- Your directory for working copies: `.runs/designer/`.
- `cycle.md` and the other files of the record directory are not yours to read.

## The open choices to settle

The task's *Questions carried to cycle*:

- Jak zapisać w danych ruchy zwierząt: tym samym opisem co ruchy postaci, z klatkami zamiast części, czy osobno.
- Jak tura dzieli swój czas między obie strony, od jakiej długości jest za krótka, żeby ją pokazać (najkrótsza, przy której czynność da się jeszcze poznać w przeglądarce, z uwzględnieniem odczytu gry co 200 ms), i jak szybko podchodzi i wraca kamera, także gdy gracz wciśnie „Wznów” przed końcem powrotu.
- Czy kamera zbliża się naprawdę, czy scena powiększa wycinek kadru.
- Jaki odstęp dzieli postać i zwierzę poza ciosem, skoro ma usunąć oba nachodzenia z *To do* 5, a przy krzaku jagód nie ma na niego miejsca z prawej.
- Jak ikona lecąca po zebraniu trafia do postaci, a plakietka stoi nad głową, gdy kamera rusza albo wraca.
- Gdzie ograniczyć liczenie tur przy zepsutym zapisie i jak nie liczyć ich na nowo przy każdej klatce.
- Jak podzielić pliki, żeby trzymały granice długości (D-425).

A length of time you cannot settle without seeing it in a browser may stand in the spec as a starting value with the way it is judged later.

## Passages of sources

- The task itself carries the passages of the project definition and the plan (*Decisions in play*, *Settlements to record*, *Context*). Other movements run in parallel: task 7 (gathering movements) and soon task 8 (other activities); the fight's movements have their own data file `src/browser/sim/data/movements-fight.ts`, joined to `MOVEMENTS` and `PLAYS` by one line each (task, *Context*). New decisions of this task take numbers D-830 to D-849.
- The trial of the camera in `a trial worktree outside the repository` is read-only, as is every other worktree (for example the gathering task's `.runs/worktrees/zbieranie-kazdego-zasobu`).

## Foundation

Read each whole, in `foundations/decisions.md` by its heading: D-04, D-18, D-140, D-141, D-146, D-147, D-271, D-316, D-317, D-318, D-320, D-322, D-349, D-415, D-425, D-532, D-540, D-554, D-582, D-600, D-622, D-710, D-711, D-720. In `foundations/invariants.md`: `scene-picture-coverage`, `saved-game-reader`, `function-and-file-size`, `simulation-isolation`, `simulation-inputs`.

## Guidelines, each whole

`guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md`, `guidelines/styleguide-browser-view.md`. Also `src/browser/AGENTS.md`.

## Working copies (copied from the cycle's rules)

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

## Limits of this computer

Memory is nearly full. You run no test and no build. A browser, if you need one to judge a length of time: only one at a time, headless, and only with at least 6 GB of memory free; skip it otherwise and say so.
