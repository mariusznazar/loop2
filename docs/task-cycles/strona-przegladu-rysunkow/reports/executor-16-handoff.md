# Handoff — executor of slice 16 (`make-change`, "a slice, or the retry of a slice")

Method: `.the-way/task-cycle/change/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 16 — the styleguide has the rule of the page

- **Goal:** `guidelines/styleguide-browser-view.md` holds a rule beside "The kitchen-sink page", in the language and form of that file: what the drawings page shows, what is not on it (icons of the interface, frost, glow, specks, the full gold of a solved map), that the scene's own code draws it, and that a change which brings a new kind of drawing of the scene adds it to the page. The rule that nothing scrolls to the side names the row that scrolls within itself as an exception for this page alone, and the rule of stylesheets names the page's own one. `guidelines/coding-browser-module.md` names `src/browser/drawings/` where it names the directory of the kitchen-sink page, with the rule that the page imports from outside only modules the game uses. The sources stand in `src/browser/drawings/`, which the agent looks into for what the page does.
- **Change:** `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md`
- **Read:** `guidelines/coding.md` · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:89-98` 7. The page · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:184-184` Foundation entries, the texts that go with them · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:59-62` To do, item 13 · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:97-98` Q5 · `foundations/decisions.md:5476-5489` D-45 · `foundations/decisions.md:13688-13777` D-317 · Foundation entries, rows 1 and 2
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · a reading of the new rule against the page as it stands
- **Depends on:** Slice 13 · Slice 14 · Foundation entries, rows 1 and 2

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- D-45: `foundations/decisions.md:5498-5512`
- D-317: `foundations/decisions.md:13728-13818`
- Foundation entries, row 1, D-600: `foundations/decisions.md:6083-6101`
- Foundation entries, row 2, D-601: `foundations/decisions.md:6102-6118`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/decisions.md`

Your working directory: `.runs/executor-16/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-16-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Strona przeglądu rysunków powstaje i otwiera się jednym poleceniem na komputerze, na którym powstaje gra, jej kopia trafia na lab Mariusza dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi, a nic z niej ani z wariantów nie wchodzi do tego, co buduje `npm run build`. — D-600
- Settlements to record, row 2 — Strona pokazuje wszystko, co dane gry wskazują scenie, a zmiana, która wprowadza nowy rodzaj rysunku sceny, dokłada go na stronę. — D-600
- Settlements to record, row 3 — Warianty stoją poza `assets/sprites/`, dopóki Mariusz nie wybierze; niewybrane znikają z repozytorium w tej samej zmianie, która wprowadza wybrany, a gdy żaden go nie przekona, zostaje dzisiejszy rysunek i warianty znikają, gdy powie, że żadnego nie chce. — D-601
- Settlements to record, row 4 — Strona rysuje tym samym kodem, którym rysuje scena, więc wariant wygląda na niej tak jak w grze. — D-600

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-600 — what the drawings page is, how it opens, what it shows, what draws it, and that nothing of it is in what `npm run build` writes — D-600
- Foundation entries, row 2 — D-601 — where variants of a drawing wait and when they go — D-601

## Passages of the spec and the task

### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 89-98

### 7. The page

- At the top: the choice of the map, all rows but the backgrounds following it, and the switch of the streak, "0" or the one the map asks for. The second is the tint `SCENE_TINT.requiredShare`; the first is the tint 0 and stands at the start. Frost, glow and specks are never drawn. The controls are the game's shared ones.
- Every cell shows its label and both sizes at once, one under the other. A background shows two times only in the computer layout (from 1280 px, D-396) and one time alone below it, as the scene does.
- A row wider than the page scrolls sideways within itself and can be reached and scrolled by keyboard; the page never does. Rows with one cell may stand beside each other.
- A gap is a cell of the same size with the variant's label, the name of what is missing and the word that it is missing, and no picture.
- A background's row does not follow the map, but it follows the streak.
- At the foot: the credits of `PACK_CREDITS`, in the form the game gives them, and a link to the text of the licence of three.js. Credits of icons are not there, since no icon is.
- Where no context can be had, a stage cannot open, fails or loses its context, or a picture does not load, all drawings go and one Polish sentence says that the drawings cannot be shown now. After a regained context they come back. The still picture of the forest is not used.
- Page code stands in `src/browser/drawings/`. Outside it, it imports only modules the game uses. It is written in React as the kitchen-sink page.
### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 184-184

Texts that go with them: the rule of the page in `guidelines/styleguide-browser-view.md` beside "The kitchen-sink page", with the row that scrolls within itself as an exception for this page alone; the four places of `guidelines/testing.md` the task names, with ten departures instead of eleven, and rows for the new boundaries; the tables of files in the coding guidelines; `README.md`; the skill `loop2-scene-art` as position 13 of the task lists. The comment of `static-files.mjs` that sprites have one recipient changes with it, and so does the comment in `tests/view/scene-picture.test.mjs` that cites D-273 for what does not change the boundary.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 59-62

13. Teksty dla agentów i mapa części mówią o stronie:
    - przewodnik wyglądu (`guidelines/styleguide-browser-view.md`) dostaje regułę obok „The kitchen-sink page”: co strona pokazuje, czego na niej nie ma i że zmiana, która wprowadza nowy rodzaj rysunku sceny, dokłada go na stronę;
    - skill `loop2-scene-art` mówi, jak dodać warianty, jak otworzyć stronę, co strona pokazuje, gdy wariantowi brakuje ruchu, co zrobić z wariantami po wyborze (odpowiedź na Q2) i że kopia trafia na lab dopiero wtedy, gdy Mariusz o nią poprosi albo się na nią zgodzi;
    - `README.md` podaje polecenie, a `foundations/part_map.md` stronę, jej pliki i miejsce na warianty.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 97-98

- Q5. Czy strona pokazuje ikony interfejsu, które scena wyświetla: ikonę lecącą po zbieraniu, plakietkę odkrycia i plakietkę nad głową?
  - Answer: Nie. To ikony interfejsu o własnych wielkościach, nie rysunki sceny. Mariusz nie zobaczy więc na stronie, jak lecąca ikona wygląda przy nowym rekwizycie.

## Common to every agent of this cycle

The person who requested the cycle has delegated intermediate choices to the orchestrator. Send your questions to the orchestrator by returning them; never to the human.

**The first argument of every Read, Edit and Write and every `cd` begins with ``. A session of yours may open in the main checkout `the main checkout`, where the same files exist: executors of this cycle have twice edited them there by mistake.**

Worktree (work from its root, never from the main checkout): `the task's worktree`, branch `task/strona-przegladu-rysunkow`, base `80866e7c`. Target branch: `main`. The pinned the-way is `.the-way` of the worktree.

The files of `.runs/task-cycles/strona-przegladu-rysunkow/` that this handoff does not name, `cycle.md` among them, are not yours to read.

Working copies, word for word from the cycle's method:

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

Rules of this computer and of the product:

- Memory is short on this computer today. Before every opening of a browser, check that at least 6 GB of memory is free (`powershell -NoProfile -Command "[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB,1)"`); open one browser at a time and close it right after the check.
- Node tests may run in the background without asking, one run at a time. Do not run the full gate (`npm test`); CI on the pull request runs it. Run long commands with `run_in_background`.
- The strongest model allowed in this session is opus.
- Numbers of new decisions start at D-600: another cycle, running at the same time, numbers from D-560.
- Commit by explicit paths (`git add <file>`), never `git add -A` or `.`; commit messages in English in the style of the history. After your first commit check `git log -1 --format=%ae` ends with `users.noreply.github.com` or is the address the history of the branch uses.
- Code is in English; what the game or the page shows the user is in Polish.
- Every command, Read and Edit works on paths under the worktree. A path of the main checkout (`<file>` without `.runs/worktrees/strona-przegladu-rysunkow`) is never edited; before your first edit check that your shell stands in the worktree.
- Another cycle (`krajobrazy-map`) works from commit `62c32fa5` of this branch: never rebase, amend or reset commits up to it. A change of `stage-landscape.ts`, `scene-host.ts`, `stage-light.ts` or `scene-landscape.ts` is named in your report with its commit.
- Other cycles stand on commits of this branch: never rebase, amend or reset any commit already made; a fix is a new commit.
- Memory rule of the day's advisor (binding from now): run Node tests with at most 3 processes (`--test-concurrency=3`) and Stryker with `--concurrency 3` — the same tests, fewer side by side; before a full set of tests, mutations or a browser check free memory and, under 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no failed test, run it again later.
- Stop a process only by its number (`taskkill //F //PID <pid>`); never a kill by a filter, a window title or a name — other sessions run on this computer.
