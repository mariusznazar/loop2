# Handoff — executor of slice 19

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 5cb5896e3cec12a4a1dc51397085b9ad998b357b
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-19-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- simulation: `foundations/part_map.md:37-56`
- D-314: `foundations/decisions.md:14393-14407`
- D-621: `foundations/decisions.md:15000-15012`
- D-448: `foundations/decisions.md:6815-6835`
- D-187: `foundations/decisions.md:10731-10752`
- map-run-repeatability: `foundations/invariants.md:165-175`
- catch-up-state: `foundations/invariants.md:1177-1186`
- Foundation entries, row 1 -> D-1090: `foundations/decisions.md:6971-6987`
- Foundation entries, row 3 -> D-1092: `foundations/decisions.md:10859-10873`
- Foundation entries, row 12 -> D-24: `foundations/decisions.md:6315-6356`
- Foundation entries, row 30 -> D-466: `foundations/decisions.md:6885-6905`
- Foundation entries, row 35 -> D-622: `foundations/decisions.md:15013-15035`

## Your section of the plan

### Slice 19 — the map „Las — rozstaje” with its landscape `forest4`

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. The forest gets its fourth layout, `forest4`, of the pictures the kind has: a crossroads in the wood in the afternoon with light snow, a pair of the time of day and the weather no other map of the kind has (D-621). It stands in `src/browser/sim/data/scene-landscape.ts` beside the other three, keeps the room of the eight props and of the campfire, and the place of `SCENE_FED` with the character beside it clear, and shares no whole strip of elements with another layout of its kind. The rules of slice 18 in `tests/view/layout-rules.mjs` check it. The skill `loop2-scene-art` names `SCENE_FED` beside `SCENE_FURNACE` in what a layout keeps clear. Look at it with `node scripts/scene-stills.mjs --layout forest4 .runs/slice-19/forest4`, a directory removed at the end. The map `forestCrossroads` stands in the data right after `slope3` and before the rows of the order maps, in the new file `src/browser/sim/data/map-rows-cook.ts`, written literals alone, which `maps.ts` alone reads, since the fingerprint of the balance instrument relies on that. Region Las, kind `forest`, layout `forest4`, the time of day `afternoon` with light snow, 5 x 5, −5 °C, step 5, a drawn entrance, no attackers, opened by „Las — głębiej” (`forestDeep`), opening nothing, no rungs. Resources: berry on 0,7 of the tiles by 8, one back each 40 minutes; stick 0,5 by 8, 40; moss 0,4 by 6, 60. Those fed, „Starzec” and „Dziewczynka”, stand on the middle tile, column 2, row 2. It asks for a streak of 240 and a `fedStreak` of 240. It keeps out every item that can be eaten: `berry`, `driedBerry`, `mushroom`, `berrySoup`, `mossBrew` and `mushroomsWithBerries`; sticks, moss and the lantern enter. `teaches` names `mushroomsWithBerries`. It is measured by the cook. Its sentences in the data, in the form of the neighbours, name both the streak and the wanderers who stay fed. Test written first, failing, in `tests/sim/fed-map.test.mjs`: the row with its place and opener; that `keepsOut` holds every item of the data with `food`, also one added later; that the first completion by hand brings the recipe; that a map run and a loop caught up end the same; and that a map run on every other map starts from the same seed as before, with the same tiles. The full Understanding that the balance instrument and the tests build gets what a map with those fed reveals. The tables of `guidelines/coding-content-data.md` get the rows of the new file and of `fed-people.ts`. Tests left failing: where they list every map: `tests/sim/data.test.mjs`, `tests/sim/content-identifiers.test.mjs`, `tests/sim/former-names.test.mjs`, `tests/sim/map-run-tiles.test.mjs`, `tests/sim/map-landscapes.test.mjs`, `tests/sim/order-data.test.mjs`, `tests/sim/kept-out-items.test.mjs`, `tests/sim/catalog-maps.test.mjs` until slice 21; `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs`, `tests/view/map-lines.test.mjs`, `tests/view/region-strips.test.mjs` until slice 22; `tests/view/strip-lines.test.mjs`, `tests/view/end-window-lines.test.mjs`, `tests/view/maps-who.test.mjs`, `tests/view/drawings-list.test.mjs`, `tests/view/scene-frost-contrast.test.mjs` until slice 23; `tests/balance/craftwork.test.mjs`, `tests/balance/craftsman-start.test.mjs`, `tests/balance/measured-archetype.test.mjs` until slice 20; `tests/balance/extraction-stock.test.mjs` and `tests/sim/rule-faults-reference.test.mjs`, where it asks a program for each map, until slice 25. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`. The skill `loop2-scene-art` states near line 302 which walks go in the ordinary step and near line 593 what a layout keeps clear: add „Idź — wędrowcy” and the place of those fed, in `.claude/skills/loop2-scene-art/SKILL.md` and in the same words in its copy `.agents/skills/loop2-scene-art/SKILL.md`. The pictures of the wanderers (slice 16) take columns 192–241 up to line 136 of the scene, over the places of herbs and mushrooms: the layout `forest4` keeps them clear.
- **Change:** `src/browser/sim/data/landscape-words.ts` · `src/browser/sim/data/scene-landscape.ts` · `.claude/skills/loop2-scene-art/SKILL.md` · `guidelines/coding-content-data.md` · `src/browser/sim/data/map-rows-cook.ts` · `src/browser/sim/data/maps.ts` · `tests/sim/fed-map.test.mjs` · `balance/engine.mjs` · `tests/sim/understanding-fixture.mjs` · `tests/invariants/program_fixture.py`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-55` simulation · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:27-29` To do, item 1 · `foundations/decisions.md:14189-14202` D-314 · `foundations/decisions.md:14794-14805` D-621 · `src/browser/sim/data/landscape-clearcut.ts` · `.claude/skills/loop2-scene-art/SKILL.md:575-636` What a layout keeps clear, A new layout or a new kind · `src/browser/sim/data/scene.ts:270-330` SCENE_FURNACE and the place beside it · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:30-33` To do, item 2 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:42-47` To do, item 8 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:48-48` To do, item 9 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:49-49` To do, item 10 · `src/browser/sim/data/map-rows-furnace.ts` · `tests/sim/furnace-map.test.mjs` · `tests/sim/completed-understanding.test.mjs` · `foundations/decisions.md:6799-6818` D-448 · `foundations/decisions.md:10618-10638` D-187 · `foundations/invariants.md:165-174` map-run-repeatability · `foundations/invariants.md:1177-1185` catch-up-state · Foundation entries, rows 1, 3, 12, 30 and 35
- **Model:** same — a landscape judged by eye
- **Risk:** none
- **Checks:** `npm run build` · written first, failing: `node --test --test-concurrency=2 tests/sim/fed-map.test.mjs` · `node --test --test-concurrency=2 tests/view/map-landscape.test.mjs tests/view/scene-look.test.mjs tests/view/forest-variants.test.mjs tests/view/scene-landscape.test.mjs tests/sim/map-run-repeatability.test.mjs tests/sim/map-run-layout.test.mjs tests/sim/completed-understanding.test.mjs tests/balance/fingerprint.test.mjs` · `python -B -m unittest tests.quality.test_guideline_tables` · `python -B -m unittest tests.quality.test_function_and_file_size` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Slice 5 · Slice 9 · Slice 11 · Slice 18 · Foundation entries, rows 1, 3, 12, 30 and 35

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Karmić może każda postać, a każda podana porcja rozwija „Jedzenie”. — D-479
- Settlements to record, row 3 — Karmieni stoją na jednym stałym polu mapy, widocznym od wejścia, i karmi się ich na tym polu. — D-1090
- Settlements to record, row 5 — Na mapę, która prosi o karmienie, nie wchodzi ze skrzynki żadne jedzenie. — D-1092

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new, D-1090: those fed on a map stand on one fixed tile of it, seen from the entry without revealing the tile; each has a satiety of its own that starts full and falls as the character's
- Foundation entries, row 3 — new, D-1092: no food from the chest enters a map that asks for feeding
- Foundation entries, row 12 — D-24 — a map's data may hold those fed with their tile, and the dish whose recipe it gives — D-24
- Foundation entries, row 30 — D-466 — the place of „Las — rozstaje” in the sentence that lists the maps of Las — D-466
- Foundation entries, row 35 — D-622 — the place of the fed, which the layout of a map with them keeps clear — D-622

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:27-29 (To do, item 1)

1. **Mapa „Las — rozstaje”.** Region „Las”, rodzaj miejsca „las” (`forest`), własny układ krajobrazu, 5 na 5 pól, −5 °C, 5 minut na przejście na sąsiednie pole, wejście losowane, bez napaści. Otwiera ją „Las — głębiej”, a ona sama niczego nie otwiera. Szczebli nie dostaje.
   - Zasoby: jagody (gęstość 0,7, po 8 na polu, odnowienie 40 minut), patyki (0,5, 8, 40), mech (0,4, 6, 60).
   - Popołudnie, lekki śnieg; żadna mapa rodzaju „las” nie ma dziś tej pary.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:30-33 (To do, item 2)

2. **Wędrowcy.** Dwoje, na jednym stałym polu, środkowym, tym samym w każdym przejściu. Gracz widzi ich od wejścia, zanim odsłoni ich pole; samo pole i jego zasoby odsłania się jak każde inne.
   - Każdy ma własną sytość: zaczyna od 100 i traci tyle, co postać, w tym samym kroku minuty co ona. Głodny jest poniżej 30, jak postać. Zimno na nich nie działa.
   - To starszy mężczyzna z kosturem i dziewczynka w za dużym płaszczu; każde ma rysunek „najedzony” i „głodny”, a rysunek zmienia się z sytością każdego z osobna. Siedzą na pniu: on łysy, z długą białą brodą, w oliwkowym płaszczu, ona z warkoczem, w rdzawym płaszczu wyraźnie za dużym, z rękawami dłuższymi niż ręce. Głodne kuli się na pniu, a twarz mu blednie. Wzorem jest szkic `<main checkout>/.runs\project-refinement\pierwsza-mapa-kucharza\wedrowcy-wybrani.png`; siatki pikseli stoją obok w `wedrowcy.py` i `wedrowcy_wybrani.py`.
   - Gdy któreś zgłodnieje, nie traci zdrowia ani nie odchodzi: zeruje się tylko licznik celu z punktu 8, a po nakarmieniu liczy się od nowa.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:42-47 (To do, item 8)

8. **Cel mapy.** Nowy rodzaj celu, zapisany w danych mapy: liczba minut z rzędu, przez które żaden wędrowiec nie jest głodny. Na tej mapie to 240 minut, obok passy postaci też 240 minut.
   - Licznik rośnie o 1 w każdej minucie, po której każdy wędrowiec ma co najmniej 30 sytości, także w walce, a w minucie, po której ktoś ma mniej, spada do zera.
   - Zeruje go też każda zmiana programu, która zeruje passę postaci. Utrata zdrowia przez postać zeruje tylko passę, a głód wędrowca tylko ten licznik.
   - Cel ma pasek w nagłówku przejścia i w sekcji „Cel” na stronie mapy, zaraz po passie, oraz własny napis w wierszu mapy w katalogu; strona mapy mówi, ilu wędrowców jest do nakarmienia.
   - Okno końca ręcznego przejścia pokazuje pod paskiem najdłuższej passy drugi pasek: najdłuższy ciąg minut, przez które wędrowcy byli najedzeni.
   - Zdania mapy w danych wymieniają oba wymagania, passę i najedzonych wędrowców.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:48-48 (To do, item 9)

9. **Tylko jedzenie z mapy.** Na tę mapę nie wchodzi ze skrzynki żadne jedzenie: jagoda, suszona jagoda, grzyb, zupa jagodowa, gorący wywar z mchu ani nowa potrawa. Służy do tego istniejąca lista rzeczy, które nie wchodzą na mapę. Patyki, mech i latarenka wchodzą. Test pilnuje, że na liście stoi każda rzecz z danych gry, którą da się zjeść. Listę o tusze i mięso, razem z testem, który pilnuje także tusz, uzupełnia zadanie 6. Strona mapy wymienia te rzeczy istniejącym zdaniem „Na tę mapę nie wniesiesz: …”.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:49-49 (To do, item 10)

10. **Przepis.** Dane mapy nazywają potrawę, której przepis daje. Pierwsze ręczne rozwiązanie wnosi ją do wiedzy całego konta, a okno końca mówi, że gracz poznał przepis, osobnym zdaniem „Poznano przepis: grzyby z jagodami.”; „Odkryto: …” tej potrawy wtedy nie powtarza. Razem z przepisem wchodzi sama potrawa: gotowanie i kucharza poznaje się jak dotąd. Pętla ani praca w obozie przepisu nie dają. Strona mapy pokazuje nagrodę od początku, np. „Nagroda: przepis na …”, a po poznaniu przepisu dopisuje „poznany”.

## Working copies

Your directory for working copies is `.runs/executor-19/`.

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
