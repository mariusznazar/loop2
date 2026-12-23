# Handoff — executor of slice 13 (`make-change`, "a slice, or the retry of a slice")

Method: `.the-way/task-cycle/change/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 13 — the page shows every drawing in motion

- **Goal:** The page that `npm run drawings` opens shows, in Polish, everything the list of drawings holds: at the top the choice of the map, whose positions are the landscapes of the data, and the switch of the streak, "0" or the one the map asks for, standing at 0 at the start, both built from the game's shared controls; then the groups and rows, each cell with its label and both sizes at once, one under the other, a gap drawn as decision 7 of the spec gives, a background at two times only from 1280 px, and a background's row that follows the streak and not the map. A row wider than the page scrolls within itself and can be reached and scrolled by keyboard; the page never scrolls sideways at 360 px. With the system's setting for less motion the drawings stand. The page uses the modules of `src/browser/drawings/` that earlier slices made, which the agent reads too: `drawings-list.ts` gives the rows, `motion.ts` the frames and `drawing-unit.ts` the drawing; it loads `variants.json` and the pictures by addresses relative to itself. It is a React root on a host element it appends to the body, takes the surroundings, the opener of the stage and the loading of pictures as arguments, so a test of jsdom can give stand-ins, and outside its directory imports only modules the game uses. The credits and the sentence for a browser that cannot draw come in Slice 14, and its tests on jsdom in Slice 15.
- **Change:** `src/browser/drawings/drawings.tsx` · `src/browser/drawings/drawings-page.tsx` · `src/browser/drawings/drawing-rows.tsx` · `src/browser/drawings/drawings.css` · `src/browser/drawings/index.html`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md:62-241` Operate the game with Playwright CLI and Check the phone layout · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:89-98` 7. The page · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:188-194` Left to the maker · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:34-48` To do, items 3 to 8 · `src/browser/kitchen-sink/kitchen-sink.tsx` · `src/browser/view/controls/react-select-list.tsx` · `src/browser/view/controls/react-joined-switch.tsx` · `foundations/decisions.md:5440-5453` D-43 · `foundations/decisions.md:12737-12815` D-349 · `foundations/invariants.md:477-485` browser-view-token-values · `foundations/invariants.md:487-495` browser-view-focus-outline · Foundation entries, row 1
- **Model:** strongest — the look and the composition of the page are left to it
- **Risk:** none
- **Checks:** `npm run drawings -- --build-only`, which also checks the types · a walk through the opened page at 1280 px and at 360 px, with 6 GB of memory free and one browser at a time: drawings loaded and moving, both sizes, the two controls, a trial variant and a gap that do not stay in the repository, less motion, no sideways scrolling of the page · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_browser_view_focus_outline.py` · `npm test -- tests/invariants/test_application_build_drawings.py` · `npx eslint src/browser` and `npx prettier --check` over the changed code files
- **Depends on:** Slice 5 · Slice 6 · Slice 8 · Slice 9 · Slice 12 · Foundation entries, row 1

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- D-43: `foundations/decisions.md:5440-5454`
- D-349: `foundations/decisions.md:12755-12834`
- browser-view-token-values: `foundations/invariants.md:477-486`
- browser-view-focus-outline: `foundations/invariants.md:487-496`
- Foundation entries, row 1, D-600: `foundations/decisions.md:6061-6079`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/decisions.md`, `foundations/invariants.md`

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Strona przeglądu rysunków powstaje i otwiera się jednym poleceniem na komputerze, na którym powstaje gra, jej kopia trafia na lab Mariusza dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi, a nic z niej ani z wariantów nie wchodzi do tego, co buduje `npm run build`. — D-600
- Settlements to record, row 2 — Strona pokazuje wszystko, co dane gry wskazują scenie, a zmiana, która wprowadza nowy rodzaj rysunku sceny, dokłada go na stronę. — D-600
- Settlements to record, row 4 — Strona rysuje tym samym kodem, którym rysuje scena, więc wariant wygląda na niej tak jak w grze. — D-600

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-600 — what the drawings page is, how it opens, what it shows, what draws it, and that nothing of it is in what `npm run build` writes — D-600

## The walk, and notes of earlier slices

Your *Change* alters what a user sees: take the walk of your *Goal* and *Checks* as `.the-way/task-cycle/change/walkthrough.md` gives, running the page with `npm run drawings`. The limit on the full gate does not hold back the walk or its browser.

From the executor of slice 8 (`src/browser/drawings/drawing-unit.ts`): the page loads the pictures itself and tells of one that does not load; the page writes the console line when the unit reports `failed`; the backgrounds take the same tint of the streak as the figures. After a loss and a return of a WebGL context it saw Chromium warnings `WebGL: INVALID_OPERATION: delete: object does not belong to this context` after `dispose` (its guess: three.js deleting objects of the lost context).

The drawing of whole frames for everything in sight has not been measured for speed: say in your report how the page behaves while it scrolls, on the computer and at the phone width.

Your working directory: `.runs/executor-13/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-13-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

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
### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 188-194

- Names of functions, types and files where none is given; the split of `src/browser/drawings/` into files.
- The exact Polish words of the labels, the gap, the sentence and the switch, by the styleguide.
- Which shared control chooses the map, provided it serves a dozen maps.
- The look of the page from existing tokens, and how rows of one cell stand beside each other.
- How far outside the window a drawing counts as in sight.
- Whether the present exports of the forest stay or are read from the list.
- How the script opens the browser, as the scripts there now do.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 34-48

3. Strona pokazuje obok siebie, podpisane i pogrupowane, wszystkie rysunki, które dane gry wskazują scenie w chwili tego zadania:
   - każdą postać i każde zwierzę w każdym jej ruchu;
   - każdą rzecz sceny, a tę, która ma kilka stanów, w każdym z nich, jak ognisko z pełnym płomieniem, z małym płomieniem i zgaszone;
   - każde tło, czyli las, a gdy zadanie 3 jest już scalone, krajobraz każdej mapy w jej układzie, świetle i pogodzie.
4. To, co w scenie się rusza, rusza się też na stronie i powtarza się bez końca, także ruch, który w grze gra raz, jak upadek po śmierci; to, co w scenie jest nieruchome, stoi. Postać i zwierzę ruszają się w miejscu: bieg nie przenosi ich przez krajobraz. Gdy system ma włączone ograniczenie ruchu, rysunki stoją, tak jak w scenie (D-317).
5. Strona bierze listę rysunków z danych gry i nie ma własnej: postać, zwierzę, rzecz, ruch, tło albo mapa dopisane do danych w istniejącym kształcie pojawiają się na niej bez zmiany kodu strony. Nazwę do podpisu strona bierze z danych gry, a gdzie dane jej nie mają, jak dziś przy ruchach, i strona nie zna własnego słowa, podpisem jest identyfikator z danych.
6. Strona rysuje tym samym kodem, którym rysuje scena, i w obu wielkościach, w jakich scena stoi na ekranie: jeden i dwa razy kadr 336 × 152 px (D-349). Rysunek na stronie wygląda więc tak, jak będzie wyglądał w grze. Postać, zwierzę i rzecz stoją na wycinku krajobrazu, nie w całym kadrze sceny, a obie wielkości widać naraz, bez przełączania. Całe tło, które w większej wielkości nie mieści się na szerokość telefonu, stoi tam tylko w mniejszej, tak jak scena w grze.
7. Na górze strony Mariusz wybiera mapę. Postacie, zwierzęta i rzeczy stoją na jej krajobrazie, w jej świetle i pogodzie, a zmiana wyboru przestawia wszystkie naraz, razem z ich wariantami. Tła wybór mapy nie zmienia: każde stoi w świetle i pogodzie swojej mapy. Dopóki zadanie 3 nie jest scalone, do wyboru jest tylko las w świetle dnia. Obok wyboru mapy stoi przełącznik passy: passa 0 albo passa, o którą prosi warunek mapy; przestawia wszystkie rysunki naraz, tła i warianty też. Po otwarciu strona pokazuje passę 0, czyli początek przejścia. Pełnego złota, które przychodzi z rozwiązaniem mapy, strona nie pokazuje.
8. Repozytorium ma jedno opisane miejsce na warianty rysunku. Wariantem jest inna wersja rzeczy, którą scena już rysuje; wariantem postaci albo zwierzęcia jest cały komplet jej ruchów, a wariantem lasu komplet jego drzew, ustawionych tak jak drzewa z paczki (dokument zadania 3, *To do*, pozycja 18).
   - Wariant ma własne wymiary i liczbę klatek, inne niż obecny rysunek, gdy tego potrzebuje. Dołożenie go w opisanym miejscu wystarcza, żeby był na stronie, bez zmiany jej kodu.
   - Strona pokazuje warianty w jednym rzędzie z rysunkiem, który gra ma dziś; ten sam ruch zaczyna się we wszystkich w tej samej chwili, także przy każdym powtórzeniu. Rząd, który nie mieści się na szerokość, przewija się w bok sam w sobie; rysunki się nie zmniejszają.
   - Wariant lasu stoi obok obecnego lasu, w świetle i pogodzie mapy „Las”, także gdy na górze strony wybrana jest inna mapa.
   - Każdy wariant i rysunek obecny mają widoczny podpis, którym Mariusz może wskazać swój wybór. Podpis wariantu się nie zmienia, gdy dochodzą kolejne, a podpisu wariantu usuniętego nie dostaje inny, dopóki wybór jest otwarty.
   - Gdy wariantowi brakuje ruchu albo stanu, który ma rysunek obecny, bo na przykład inne zadanie dołożyło ruch w trakcie wyboru, w jego miejscu stoi podpisana luka, nigdy obecny rysunek. Reszta strony działa.
   - Plik wariantu albo gry, którego nie da się odczytać, zatrzymuje polecenie, a komunikat podaje jego nazwę.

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
