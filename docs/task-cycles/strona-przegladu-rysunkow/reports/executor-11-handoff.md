# Handoff — executor of slice 11 (`make-change`, "a slice, or the retry of a slice")

Method: `.the-way/task-cycle/change/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 11 — the game's build stops at anything of the page

- **Goal:** `scripts/build.mjs` stops, naming the file, in the two cases of decision 11 of the spec: after the compiler, anything lies in `dist/browser/drawings/`; and the inputs of the bundle, by the paths the bundler gives them, hold a file of `assets/sprite-variants/`. A build stopped so removes `dist/browser/` and `dist/public/`. `--check` writes nothing and has neither case, and the build works where `assets/sprite-variants/` is absent, as in the image of the server. `tests/invariants/test_application_build_drawings.py`, made in Slice 9 for the page's command, gets the cases of the invariant application-build-drawings and its line `invariant:`.
- **Change:** `scripts/build.mjs` · `tests/invariants/test_application_build_drawings.py`
- **Read:** `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md` · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:136-145` 11. Nothing of the page in the game · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:167-167` What tests and what is looked at, the commands · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:51-51` To do, item 9 · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:122-122` Context, the two ways of pictures into the build · `tests/invariants/test_application_build_kitchen_sink.py` · `tests/invariants/loop2_invariant_support.py:252-332` TreeCopy and its commands · `tsconfig.browser.json` · `Dockerfile` · `foundations/decisions.md:5476-5489` D-45 · `foundations/decisions.md:403-437` D-266 · Foundation entries, rows 1, 2 and 7
- **Model:** cheaper
- **Risk:** none
- **Checks:** first failing cases in `npm test -- tests/invariants/test_application_build_drawings.py`: a made-up game module that imports a module of the page, one that imports only a type of it and one that imports a variant's picture, each refused by name with nothing left in `dist/`; a variant nobody imports absent from the output · `npm test -- tests/invariants/test_application_build_output.py` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` · `npx eslint scripts/build.mjs`
- **Depends on:** Slice 1 · Slice 5 · Slice 9 · Foundation entries, rows 1, 2 and 7

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- D-45: `foundations/decisions.md:5476-5490`
- D-266: `foundations/decisions.md:403-438`
- Foundation entries, row 1, D-600: `foundations/decisions.md:6061-6079`
- Foundation entries, row 2, D-601: `foundations/decisions.md:6080-6096`
- Foundation entries, row 7, application-build-drawings: `foundations/invariants.md:527-536`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/decisions.md`

Your working directory: `.runs/executor-11/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-11-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Strona przeglądu rysunków powstaje i otwiera się jednym poleceniem na komputerze, na którym powstaje gra, jej kopia trafia na lab Mariusza dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi, a nic z niej ani z wariantów nie wchodzi do tego, co buduje `npm run build`. — D-600
- Settlements to record, row 2 — Strona pokazuje wszystko, co dane gry wskazują scenie, a zmiana, która wprowadza nowy rodzaj rysunku sceny, dokłada go na stronę. — D-600
- Settlements to record, row 3 — Warianty stoją poza `assets/sprites/`, dopóki Mariusz nie wybierze; niewybrane znikają z repozytorium w tej samej zmianie, która wprowadza wybrany, a gdy żaden go nie przekona, zostaje dzisiejszy rysunek i warianty znikają, gdy powie, że żadnego nie chce. — D-601
- Settlements to record, row 4 — Strona rysuje tym samym kodem, którym rysuje scena, więc wariant wygląda na niej tak jak w grze. — D-600

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-600 — what the drawings page is, how it opens, what it shows, what draws it, and that nothing of it is in what `npm run build` writes — D-600
- Foundation entries, row 2 — D-601 — where variants of a drawing wait and when they go — D-601
- Foundation entries, row 7 — application-build-drawings — application-build-drawings

## Passages of the spec and the task

### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 136-145

### 11. Nothing of the page in the game

`scripts/build.mjs` copies nothing from the new places. It also stops, naming the file, in two cases:

- After the compiler has run, anything lies in `dist/browser/drawings/`. The exclusion in `tsconfig.browser.json` does not keep out a module that game code imports, not even by an import of types alone, and the server image takes the whole of `dist/`. `dist/browser/` is emptied before the compiler, so what lies there is of this build.
- The inputs of the bundle, by the paths the bundler gives them, hold a file of `assets/sprite-variants/`. Page code needs no search there: the bundler starts from `dist/browser/`, so the first case has met it already.

A build stopped so removes `dist/browser/` and `dist/public/`, so nothing of the page or of a variant is left from it. `--check` writes nothing and has neither case.

Rejected: only a test that searches the output, which says nothing while no variant stands in the repository; the bundle's inputs alone, which miss a module that is compiled and not bundled.
### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 167-167

- Tests of the commands: relative addresses, no fonts, credits and licence in the page's output; a picture named in the data with no file stops `npm run drawings` with its name; and the invariants below. The test of `application-build-drawings` runs the game's build with a probe that imports a page module, one that imports only a type of it and one that imports a variant's picture, and sees each refused with nothing left in `dist/`; it also sees a variant that nobody imports stay out of the output.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 51-51

9. Nic ze strony ani z wariantów nie trafia do tego, co pisze `npm run build`, więc wariant nie dociera do graczy, zanim Mariusz go wybierze. Warianty nie stoją w `assets/sprites/`, bo stamtąd budowanie gry kopiuje każdy plik PNG, ani w `assets/sprite-sources/`, bo tego katalogu nie czyta żadne budowanie (D-539).
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 122-122

- `npm run build` bierze obrazki dwiema drogami. Kopiuje każdy plik PNG z `assets/sprites/` (`copySpriteFiles` w `scripts/static-files.mjs`), a PNG, który importuje kod gry, wpisuje do `main.js` jako dane (`scripts/build.mjs:52`). Drugą drogą idzie dziś tylko nieruchomy obraz lasu, `assets/sprites/forest-scene.png` (`src/browser/main.ts:1`), który jest też kopiowany, więc sprawdzenie całego katalogu z pozycji 10 *To do* obejmuje i jego. Drugą drogą trafiłby do gry także wariant, który zaimportowałby jej kod, więc pozycja 9 *To do* dotyczy obu.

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
