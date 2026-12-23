# Handoff: reviewer of slice 4 — task "Scena na three.js"

You review one slice of a the-way task cycle; you did not make it. Questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/review/SKILL.md` — read it whole; you review a planned slice. Read a file it names only when the step or variant that names it comes. You are read-only.
- Range to review: 4c46f71a..2d7ae07c (slice 4). Task base 32172129.
- Risk the slice is marked with: trust boundary — `/package-lock.json`, new packages from the npm registry. Check crafted input and what comes in at that boundary.
- The executor's report: `.runs/task-cycles/scena-na-three-js/reports/executor-4-report.md`.
- Report: `.runs/task-cycles/scena-na-three-js/reports/review-4-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/review-4/`
- You do not read `cycle.md` or other files of the record directory beyond those named here.
- The section of the plan below is what the executor got; its *Read* is your selection too.

## Limits on checks

- Run the focused checks of your section. Never run the full gate (`npm test` with no file) or the balance measurement `progression`.
- Node tests may run in the background without asking, one run at a time. Long runs go in the background.
- The trial `(the trial's worktree)` is not saved in git: read only, change and delete nothing there, run nothing that writes there.
- Another session of this computer may run its own start of the game or its tests; stop no process you did not start.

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

## Your section of the plan

### Slice 4 — three.js enters with its licence for the players

- **Goal:** `three` in the exact version 0.187.0 stands among the runtime dependencies, as React does, and `@types/three` in the exact newest version of the 0.187 line among the development ones; no other package enters but what these two need. `scripts/static-files.mjs` copies the text of the MIT licence from the installed package into the served output as a text file of its own, `three-LICENSE.txt`, beside the fonts' `OFL.txt` in `fonts/` or at the root of the output, whichever the server gives as plain text; no screen names it. The build fails where the installed package has no licence text. The failing test comes first: a case of `tests/invariants/test_application_build_output.py` that builds and compares the served file with the package's licence. The versions are read from the registry by npm, never typed from memory, and the audit of the introduced packages is run and its result reported. Nothing of the game imports the library yet.
- **Change:** `package.json` · `package-lock.json` · `scripts/static-files.mjs` · `tests/invariants/test_application_build_output.py`
- **Read:** `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md` · `package-lock.json:1-60` the root package · `.runs/task-cycles/scena-na-three-js/task.md:27-27` To do, item 1 · `.runs/task-cycles/scena-na-three-js/task.md:68-68` To do, item 18 · `.runs/task-cycles/scena-na-three-js/task.md:138-142` Context, the library and its licence · `foundations/invariants.md:35-43` browser-view-framework · `foundations/invariants.md:65-73` application-build-output · `foundations/invariants.md:467-475` introduced-npm-vulnerabilities · `foundations/invariants.md:567-575` dependency-audit-refusal · `foundations/decisions.md:4632-4659` D-270 · `scripts/audit_dependencies.py` · Foundation entries, rows 1 and 15
- **Model:** cheaper
- **Risk:** trust boundary — `/package-lock.json`, new packages from the npm registry
- **Checks:** `npm test -- tests/invariants/test_application_build_output.py` · `npm test -- tests/invariants/test_browser_view_framework.py` · `npm test -- tests/quality/test_audit_dependencies.py` · `python -B scripts/audit_dependencies.py`, with the arguments its own header gives, over the packages this slice introduces · `npm run typecheck`
- **Depends on:** Foundation entries, rows 1 and 15

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — What draws the scene of a map run? — D-550
- Foundation entries, row 15 — The MIT licence of three.js asks for its text in every copy — three-js-licence

## Current ranges, where they differ from the plan's

- `foundations/invariants.md:35-44` browser-view-framework (the plan gives 35-43)
- `foundations/invariants.md:65-74` application-build-output (the plan gives 65-73)
- `foundations/invariants.md:467-476` introduced-npm-vulnerabilities (the plan gives 467-475)
- `foundations/invariants.md:567-576` dependency-audit-refusal (the plan gives 567-575)
- `foundations/decisions.md:4667-4695` D-270 (the plan gives 4632-4659)

## Foundation entries of your *Read*

- row 1: D-550, `foundations/decisions.md:458-474`
- row 15: three-js-licence, `foundations/environment_facts.md:1303-1308`

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 27-27 — To do, item 1

1. Scenę ekranu wyprawy rysuje three.js na jednym płótnie, w obu układach i w dwóch rozmiarach z D-349 (672 × 304 i 336 × 152 px). Biblioteka wchodzi w wersji 0.187.0, tej z próby, a jej typy (`@types/three`, z tym samym numerem środkowym) tylko do budowania. Ekrany wokół sceny zostają w Reakcie, bez nakładki three.js na Reacta. Rozmiar sceny, gęstość ekranu i kolory z arkusza stylów scena odczytuje ze strony.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 68-68 — To do, item 18

18. Treść licencji MIT biblioteki three.js trafia do graczy razem z grą; sam komentarz, który zostawia budowanie, jej nie zawiera. Serwer gry podaje ją jako osobny plik tekstowy, tak jak dziś licencję kroju pisma Geist (`OFL.txt`, kopiowany w `scripts/static-files.mjs`). Na ekranach gry nic z tego powodu nie przybywa.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 138-142 — Context, the library and its licence

- Każdy nowy plik obrazka wchodzi jako PNG z samymi pikselami i do opisu obrazków w `README.md`, z którego korzysta niezmiennik `sprite-credits`; serwer musi go podawać (`loop2-container-sprites`).
- Pomiar z próby: kod gry pobierany przy każdym otwarciu rośnie z około 224 do około 380 kB po kompresji (`(the main checkout)\.runs\technology\scene-drawing.md`, 2026-12-23); definicja to przyjmuje.
- Biblioteka wymaga WebGL 2. Gdy go nie ma, jej konstruktor rzuca wyjątek, który gra musi złapać, zanim dojdzie do Reacta (ten sam plik, „Browsers without WebGL 2”).
- Przeglądarka może odebrać rysowanie w trakcie gry, na przykład żeby oszczędzać baterię; po odzyskaniu biblioteka odbudowuje się sama, sprawdzone na małej scenie na komputerze, nie na telefonie (ten sam plik, „Lost WebGL context”). Utratę i odzyskanie rysowania wywołuje na płótnie gry rozszerzenie WebGL `WEBGL_lose_context`, a brak obrazków zablokowanie ich adresów w narzędziu, które prowadzi przeglądarkę; gra nie potrzebuje do tego przełącznika.
- Licencja MIT wymaga swojej treści w każdej kopii (ten sam plik, „Licence”).

