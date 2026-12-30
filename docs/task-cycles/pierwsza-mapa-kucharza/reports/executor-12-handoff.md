# Handoff — executor of slice 12

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 4847643df5e5877f9c99ec835f0ca2c6a2c121c1
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-12-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- browser-view: `foundations/part_map.md:3-36`
- D-187: `foundations/decisions.md:10731-10752`
- Foundation entries, row 5 -> D-1006: `foundations/decisions.md:9694-9710`
- Foundation entries, row 16 -> D-133: `foundations/decisions.md:6543-6584`
- Foundation entries, row 17 -> D-135: `foundations/decisions.md:6598-6618`
- Foundation entries, row 18 -> D-1094: `foundations/decisions.md:12999-13013`
- Foundation entries, row 19 -> D-368: `foundations/decisions.md:13693-13717`
- Foundation entries, row 20 -> D-369: `foundations/decisions.md:13718-13734`

## Your section of the plan

### Slice 12 — the page of a map, the catalogue and the end window tell the goal and the reward

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. On the page of a map the section „Cel” has the bar of the new requirement right after the streak, with its minutes; the row of the map in the catalogue has a text of its own for it beside that of the streak, in the form „{n} min najedzeni wędrowcy”; the page says how many there are to feed, „Do nakarmienia: 2 wędrowców”, from the data of the map, and the plan of the trip says on the send card nothing about a cook, since every character may feed. Test written first, failing, in the new file `tests/view/fed-map-lines.test.mjs`, on a map with both requirements given to the functions as the tests of the furnace's lines do. The product shows it from slice 19 on, so slice 26 walks it. The page of a map that gives a recipe says it from the start: „Nagroda: przepis na grzyby z jagodami”, and once the Understanding holds the dish it adds „poznany”. It is shown for a map open to be sent to, solved or not. The section „Teren” names those fed as it names a furnace, „wędrowcy — widać od wejścia”. The sentence „Na tę mapę nie wniesiesz: …” is the present one and needs no code. Test written first, failing, in the same new file `tests/view/fed-map-lines.test.mjs`. Slice 26 walks it. The end window of a map run played by hand shows, under the bar of the longest streak, a second bar of the longest stretch of minutes in which those fed stayed fed, `longestFedStreak`, against the number the map asks, on a map that asks for it alone and whether the map was solved or not, in the form of the first bar. A completion that brought a recipe says „Poznano przepis: grzyby z jagodami.” in a sentence of its own, and „Odkryto: …” of that window and of the band of discoveries does not repeat the dish; a second completion does not say it. The minutes of `walkToWanderers` count under „W drodze”, those of `feed` under the time of its own like „Zjedz”. Test written first, failing, in the new file `tests/view/fed-end-window.test.mjs`. Slice 26 walks it. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`. The words of the requirement in the row of a map stand in D-133, not in D-368: read D-133. `ON_THE_WAY` in `src/browser/view/end-window-lines.ts` counts „Idź — wędrowcy” (`walkToWanderers`) in „W drodze”. The comment near `src/browser/view/map-lines.ts:105` gives the order of the header's requirements without the count of those fed: correct it.
- **Change:** `src/browser/view/map-lines.ts` · `src/browser/view/catalog-lines.ts` · `tests/view/fed-map-lines.test.mjs` · `src/browser/view/map-page.tsx` · `src/browser/view/end-window-lines.ts` · `src/browser/view/end-window.tsx` · `src/browser/view/status-row.ts` · `src/browser/view/discovery-band-text.ts` · `tests/view/fed-end-window.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:42-47` To do, item 8 · `tests/view/map-lines.test.mjs:1-80` the pattern of the maps of a test · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:30-33` To do, item 2 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:49-49` To do, item 10 · `tests/view/map-page-setup.mjs` · `tests/view/furnace-terrain.test.mjs:1-70` the pattern · `foundations/decisions.md:10618-10638` D-187 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:34-34` To do, item 3 · `tests/view/end-window.test.mjs:1-90` the pattern · Foundation entries, rows 5, 16, 17, 18, 19 and 20
- **Model:** same — the discoveries are read in three places
- **Risk:** none
- **Checks:** `npm run build` · written first, failing: `node --test --test-concurrency=2 tests/view/fed-map-lines.test.mjs tests/view/fed-end-window.test.mjs` · `node --test --test-concurrency=2 tests/view/map-lines.test.mjs tests/view/catalog-lines.test.mjs tests/view/map-page.test.mjs tests/view/send-lines.test.mjs tests/view/furnace-terrain.test.mjs tests/view/end-window.test.mjs tests/view/end-window-lines.test.mjs tests/view/end-window-game.test.mjs tests/view/discovery-band.test.mjs tests/view/status-row.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 8 · Slice 9 · Slice 11 · Foundation entries, rows 5, 16, 17, 18, 19 and 20

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — Przepis, który daje mapa, widać na jej stronie, zanim gracz ją rozwiąże. — D-1006

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — D-1006 — a map of the cook gives a recipe at its completion by hand, and its page shows the recipe before the map is solved — D-1006
- Foundation entries, row 16 — D-133 — the bar of the new requirement right after the streak — D-133
- Foundation entries, row 17 — D-135 — the second bar and the sentence of the recipe in the end window — D-135
- Foundation entries, row 18 — D-327 — the page of a map names the reward, how many there are to feed and their tile — D-1094
- Foundation entries, row 19 — D-368 — the text of the new requirement in the row of a map — D-368
- Foundation entries, row 20 — D-369 — the longest stretch of the fed in the end window — D-369

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:42-47 (To do, item 8)

8. **Cel mapy.** Nowy rodzaj celu, zapisany w danych mapy: liczba minut z rzędu, przez które żaden wędrowiec nie jest głodny. Na tej mapie to 240 minut, obok passy postaci też 240 minut.
   - Licznik rośnie o 1 w każdej minucie, po której każdy wędrowiec ma co najmniej 30 sytości, także w walce, a w minucie, po której ktoś ma mniej, spada do zera.
   - Zeruje go też każda zmiana programu, która zeruje passę postaci. Utrata zdrowia przez postać zeruje tylko passę, a głód wędrowca tylko ten licznik.
   - Cel ma pasek w nagłówku przejścia i w sekcji „Cel” na stronie mapy, zaraz po passie, oraz własny napis w wierszu mapy w katalogu; strona mapy mówi, ilu wędrowców jest do nakarmienia.
   - Okno końca ręcznego przejścia pokazuje pod paskiem najdłuższej passy drugi pasek: najdłuższy ciąg minut, przez które wędrowcy byli najedzeni.
   - Zdania mapy w danych wymieniają oba wymagania, passę i najedzonych wędrowców.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:30-33 (To do, item 2)

2. **Wędrowcy.** Dwoje, na jednym stałym polu, środkowym, tym samym w każdym przejściu. Gracz widzi ich od wejścia, zanim odsłoni ich pole; samo pole i jego zasoby odsłania się jak każde inne.
   - Każdy ma własną sytość: zaczyna od 100 i traci tyle, co postać, w tym samym kroku minuty co ona. Głodny jest poniżej 30, jak postać. Zimno na nich nie działa.
   - To starszy mężczyzna z kosturem i dziewczynka w za dużym płaszczu; każde ma rysunek „najedzony” i „głodny”, a rysunek zmienia się z sytością każdego z osobna. Siedzą na pniu: on łysy, z długą białą brodą, w oliwkowym płaszczu, ona z warkoczem, w rdzawym płaszczu wyraźnie za dużym, z rękawami dłuższymi niż ręce. Głodne kuli się na pniu, a twarz mu blednie. Wzorem jest szkic `<main checkout>/.runs\project-refinement\pierwsza-mapa-kucharza\wedrowcy-wybrani.png`; siatki pikseli stoją obok w `wedrowcy.py` i `wedrowcy_wybrani.py`.
   - Gdy któreś zgłodnieje, nie traci zdrowia ani nie odchodzi: zeruje się tylko licznik celu z punktu 8, a po nakarmieniu liczy się od nowa.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:49-49 (To do, item 10)

10. **Przepis.** Dane mapy nazywają potrawę, której przepis daje. Pierwsze ręczne rozwiązanie wnosi ją do wiedzy całego konta, a okno końca mówi, że gracz poznał przepis, osobnym zdaniem „Poznano przepis: grzyby z jagodami.”; „Odkryto: …” tej potrawy wtedy nie powtarza. Razem z przepisem wchodzi sama potrawa: gotowanie i kucharza poznaje się jak dotąd. Pętla ani praca w obozie przepisu nie dają. Strona mapy pokazuje nagrodę od początku, np. „Nagroda: przepis na …”, a po poznaniu przepisu dopisuje „poznany”.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:34-34 (To do, item 3)

3. **„Idź — wędrowcy”** w grupie „Ruch”, zaraz po „Idź — piec”. Prowadzi na ich pole od pierwszej minuty, także przez pola nieodsłonięte, i rządzi się tymi samymi zasadami co „Idź — piec”; w oknie końca liczy się do „W drodze”. Gdy się nie da, reguła mówi „nie ma tu wędrowców” albo „już przy wędrowcach”.

## Working copies

Your directory for working copies is `.runs/executor-12/`.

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

## Rules of this computer and this task (from the human)

- Before every run of tests or of a build, check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result in a loop that looks at it, never with a fixed sleep.
- `tests/quality`, `npm ci` and every larger batch of tests run in the background through the shared queue: `python <the shared queue's script> -- <command>`. This holds for your own subagents too.
- Break code on trial (to see a test fail) only while running the test that is to catch it, not a whole batch.
- Never run the full gate (`npm test`) on this computer; CI on the request is the gate.
- One browser at a time, headless, and only with at least 6 GB of memory free.
- New decisions of this task are numbered from D-1090.
- Do not use bare `git stash`. Commit by explicit paths, never `git add -A` or `git add .`. Commit messages are in English, in the form of the existing ones.
- Scripts that rewrite a file keep its line endings.
- Every file you read or edit lies under the worktree . Never edit anything under <main checkout>/src, /tests or /foundations: that is the main checkout.
- A Python test of tests/invariants run by itself needs `PYTHONPATH=tests/invariants` before the command.
- Do not run all of `tests/sim/*` or of `tests/view/*` locally: run only the test files your work changes and those the plan names in its Checks. The whole suite is counted on GitHub.
- That limit holds also when a search finds many test files naming what you changed: run the ones that test the changed behaviour, a dozen or so, not every file that mentions a word.
- main is merged into this branch (commit b242e9e3f): the plan was written before it, so line numbers and some facts have moved. The lantern is a tool of 20 uses with no minutes of burning and `burning-pieces.ts` is gone; `revealedBy` of an item may be a list; the saved game is at version 42; find code by identifier.
- Your report and every file of the record go under the worktree: docs/task-cycles/pierwsza-mapa-kucharza/ — never <main checkout>/.runs/.
