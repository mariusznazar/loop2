# Handoff — executor of slice 17 (`make-change`, "a slice, or the retry of a slice")

Method: `.the-way/task-cycle/change/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 17 — the testing guideline knows the ended deferral and the new boundaries

- **Goal:** `guidelines/testing.md` says what now holds in the four places the task names: ten departures and no D-273 in "When to read"; the line of `assets/sprites/` in the table of "Trust boundaries", which names a test of both builds; the paragraph „Dla fontów i serwera podglądu (D-76)”, without the pictures; and the last sentence of "Not tested on purpose". The table gets lines for `assets/sprite-variants/`, held by sprite-file-content, and for the server in `scripts/drawings.mjs`, held by drawings-server-access; the lists of decisions, invariants and code follow. The recipe of the integration test names the new files that run processes or a server: `tests/drawing-variants.test.mjs`, `tests/drawings-server.test.mjs` and the files `tests/view/drawings-*.test.mjs`, which compile the page's modules. The comment in `tests/view/scene-picture.test.mjs` that cites D-273 for what does not change the boundary says what holds now; no case changes.
- **Change:** `guidelines/testing.md` · `tests/view/scene-picture.test.mjs`
- **Read:** `guidelines/coding.md` · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:52-57` To do, items 10 and 11 · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:171-184` Foundation entries · `tests/view/scene-picture.test.mjs:920-935` the comment that cites D-273 · `foundations/invariants.md:1217-1225` sprite-file-content · `foundations/invariants.md:587-595` preview-server-access · `foundations/invariants.md:577-585` font-file-provenance · Foundation entries, rows 3, 4, 5, 6 and 8
- **Model:** cheaper
- **Risk:** none
- **Checks:** `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n "obrazków\s+z\s+.assets/sprites/.\s+\(D-273\)|jedenaście\s+odstępstw"` in Git Bash prints nothing · `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/view/scene-picture.test.mjs`
- **Depends on:** Slice 7 · Slice 10 · Slice 12 · Slice 15 · Foundation entries, rows 3, 4, 5, 6 and 8

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- sprite-file-content: `foundations/invariants.md:1237-1246`
- preview-server-access: `foundations/invariants.md:597-606`
- font-file-provenance: `foundations/invariants.md:587-596`
- Foundation entries, row 3, D-273: `foundations/decisions.md:5788-5802`
- Foundation entries, row 4, D-73: `foundations/decisions.md:1027-1041`
- Foundation entries, row 5, D-76: `foundations/decisions.md:1072-1086`
- Foundation entries, row 6, sprite-file-content: `foundations/invariants.md:1237-1246`
- Foundation entries, row 8, drawings-server-access: `foundations/invariants.md:607-616`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/invariants.md`

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-273 — D-273
- Foundation entries, row 4 — D-73 — D-73
- Foundation entries, row 5 — D-76 — D-76
- Foundation entries, row 6 — sprite-file-content
- Foundation entries, row 8 — drawings-server-access

## Since the plan was written

`origin/main` was merged into the branch (`6f3f5dca`): `guidelines/testing.md` changed and now holds standing browser tests (`tests/browser/`). Write your change over the file as it stands, and contradict none of it.

Your working directory: `.runs/executor-17/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-17-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

## Passages of the spec and the task

### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 52-57

10. Strona jest nowym odbiorcą plików z `assets/sprites/`, które dotąd szły tylko do gry, więc zgodnie z D-273 to zadanie daje im stały test odmowy.
    - Budowanie gry i budowanie strony odmawiają pliku z `assets/sprites/`, który ma nazwę `.png`, a nie jest obrazem PNG albo niesie coś poza pikselami, jak tekst czy profil kolorów, i podają jego nazwę. Dziś kopiowanie patrzy tylko na końcówkę nazwy (`scripts/static-files.mjs`, `name.endsWith(".png")`). Wszystkie 40 dzisiejszych plików (main 80866e7c) spełnia ten warunek.
    - Pliki wariantów przechodzą to samo sprawdzenie, choć stoją gdzie indziej, bo z kopią strony mogą trafić na lab.
    - Niezmiennik `sprite-file-content` ma metodę `test`, a jego zdanie obejmuje oba budowania.
    - Odroczenie się kończy: znika z D-273 razem ze słowami „and only into what `npm run build` writes”, z listy odstępstw w D-73 i z `guidelines/testing.md`. W tym pliku mówią o nim: akapit o jedenastu odstępstwach w „When to read”, wiersz `assets/sprites/` w tabeli i akapit „Dla fontów i serwera podglądu (D-76)” w „Trust boundaries” oraz ostatnie zdanie „Not tested on purpose”.
11. Serwer, który podaje stronę po uruchomieniu polecenia, odpowiada tylko na tym komputerze i podaje tylko zbudowaną stronę, a pilnuje tego stały test odmowy. Jeśli jest to serwer podglądu z `scripts/kitchen-sink.mjs`, test dostaje jego niezmiennik `preview-server-access`, którego zdanie obejmuje wtedy też katalog nowej strony, a odroczenie z D-76 kończy się dla tego serwera; jeśli osobny, zadanie dodaje niezmiennik dla niego.
### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 171-184

## Foundation entries

- **D-600, decision, new:** what the drawings page is — one command builds and opens it on the developer's machine, a copy reaches the lab only at Mariusz's request or consent, it shows everything the data gives the scene to draw and a change that brings a new kind of drawing adds it, the scene's own code draws it, and nothing of it is in what `npm run build` writes (settlements 1, 2 and 4).
- **D-601, decision, new:** where variants wait and when they go — in `assets/sprite-variants/`, until the change that brings the chosen one removes the others, or until Mariusz says he wants none; the present drawing stays meanwhile (settlement 3).
- **D-273, decision, changed:** the deferral ends. It says that the builds of the game and of the drawings page are the two that take files of `assets/sprites/`, that both refuse a file named `.png` that is no PNG of pixels alone, under a permanent test, and that a further build that takes these files makes the same check. Its question and verification follow. The reading of what changes the boundary goes, since it only told when the deferral would end; the words "and only into what `npm run build` writes" go too. Its relations "narrows D-73" and "derives from D-76" are replaced by "derives from D-271".
- **D-73, decision, changed:** D-273 leaves the list of departures.
- **D-76, decision, changed:** only the end of the last sentence of its *Rationale* goes, "and the departure for the sprite files (D-273) refers to this reading of what ends it". The deferral for fonts and for the preview server, and its own reading of what ends it, stay.
- **sprite-file-content, invariant, changed:** method `test`; `npm run build` and `npm run drawings` stop, naming the file, at a file of `assets/sprites/` named `.png` that is no PNG image or carries anything but pixels; `npm run drawings` also stops, naming the file, at a picture under `assets/sprite-variants/` that is no PNG image or carries anything but pixels.
- **application-build-drawings, invariant, new, `test`:** nothing `npm run build` writes holds the drawings page, code of `src/browser/drawings/` or a file of `assets/sprite-variants/`. Derives from D-600 and D-601.
- **drawings-server-access, invariant, new, `test`:** the server of the drawings page listens on 127.0.0.1 alone and serves only files of `dist/drawings/`. Derives from D-600.
- **Part map, changed:** `browser-view` gets the page and `assets/sprite-variants/**`, `build-tools` the scripts, the configuration and the tests; the new directory of pictures and the new server join the trust boundaries.
- Unchanged: D-45, `preview-server-access`, D-271, D-539, D-550.

Texts that go with them: the rule of the page in `guidelines/styleguide-browser-view.md` beside "The kitchen-sink page", with the row that scrolls within itself as an exception for this page alone; the four places of `guidelines/testing.md` the task names, with ten departures instead of eleven, and rows for the new boundaries; the tables of files in the coding guidelines; `README.md`; the skill `loop2-scene-art` as position 13 of the task lists. The comment of `static-files.mjs` that sprites have one recipient changes with it, and so does the comment in `tests/view/scene-picture.test.mjs` that cites D-273 for what does not change the boundary.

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
