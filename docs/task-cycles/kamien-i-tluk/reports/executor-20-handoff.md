# Handoff - executor of Slice 20 (stage `make-change`)

**Your stage and variant.** The executor of a slice: under `.the-way/task-cycle/change/SKILL.md` (`make-change`), the variant row “a slice, or the retry of a slice”. Read that `SKILL.md` whole; a file it names (`task-cycle/change/slice.md` among them) when the step that names it comes. Your boundary: Slice 20 of the plan, nothing else; the slices before it are committed on the branch, the slices after it are not yours.

**Your slice's base:** `93aa6a0c9a73b5e55e0cd9b4d8b6e70f0518b2ef` (the head of the branch when you were dispatched; your range starts there). Commit on the branch `task/kamien-i-tluk`, each commit by path (`git add <path>...`, never `git add -A`, `git add .` or `git commit -a`), English messages of the form the repository's log uses (`type: :emoji: what and why`, as `git log --oneline -10` shows). Never push.

**Model class asked:** same as the orchestrator (sonnet)

**Your directory for working copies:** `.runs/executor-20/`. **Your report path:** `.runs/task-cycles/kamien-i-tluk/reports/executor-20-report.md`.

**Where the foundation stands.** The foundation entries of this task were written before Slice 1 (commits `3b95cc34`, `14b879ea`, `dea58c3d`); a decision named below is read as it stands now. Line ranges of the plan's *Read* into `foundations/decisions.md` are given again below as they stand now; ranges into test files and code may have moved by a few lines (the foundation step and earlier slices edited them): find a passage by its content where the numbers differ, and the current numbers hold. The tests a slice leaves failing and the foundation step's note on the `decision:` lines of tests are in the slice's *Goal*; the handoff lists no failing test of its own - the executor measures each test that fails for its slice on the slice's base, as `slice.md` gives.

## The slice, word for word from `plan.md`

### Slice 20 — Zbocze and Las — jar in the game's maps

- **Goal:** `REGIONS` gains „Zbocze”, after „Las” (row 17, written here); the row of Zbocze stands right after Las — głębiej IV and before Las — matecznik, opened by Las — głębiej, and the row of Las — jar right after Las — matecznik, opened by Las — wataha, in the region Las (D-466); both rows carry the numbers of To do 2 and 10 and Q8 (Zbocze: 5 × 5, entrance drawn, 7 °C, a step of 8 minutes, a streak of 480 with 10 stones in the backpack, stone 0.3 · 15 with no renewal, sticks 0.5 · 8 · 40, berries 0.4 · 6 · 50, a wolf of 0.004 after 240; the jar: 5 × 5, entrance drawn, 7 °C, a step of 5, the resources of Las, a streak of 540 with five beaten attacks, a fox of 0.015 after 90) and the three sentences of Q9, point 1. Identifiers: `slope` and `forestRavine`. Tests: the order of the maps' data and the opener of each in `tests/sim/data.test.mjs` (the case of D-466), the region of Zbocze; no test expects the other numbers of the two maps, which D-449 does not hold and Slice 28 may change. `first-exploration-discovery` and `map-run-tiles` run on every map, the two new ones included. Left failing, where they fail: `tests/view/map-lines.test.mjs` until Slice 21, `tests/view/catalog-lines.test.mjs` and `tests/view/map-catalog.test.mjs` until Slice 22; any other test the new maps make fail goes into the report.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:6289-6302` D-466 · `foundations/decisions.md:5714-5758` D-24 · `foundations/decisions.md:6225-6240` D-448 · `foundations/decisions.md:6242-6255` D-449 · `foundations/decisions.md:6257-6272` D-464 · `foundations/decisions.md:10501-10531` D-325 · `foundations/decisions.md:6062-6077` D-149 · `foundations/decisions.md:7041-7063` D-142 ·
  Foundation entries: D-136 ·
  `foundations/invariants.md:1388-1396` first-exploration-discovery · `foundations/invariants.md:297-307` map-run-tiles · `foundations/glossary.md:302-306` wall ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:30-30` To do 2 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:38-38` To do 10 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:44-44` To do 16 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:53-60` S2, S3 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:124-131` Q8, Q9 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:270-270` Settlements to record, row 17 ·
  `tests/sim/data.test.mjs:100-150` the order of the maps
- **Model:** same — the two maps carry the numbers the instrument later measures (raised from `cheaper` by the orchestrator in the plan review)
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` (the order's case first) · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/sim/held-items.test.mjs` · `npm test -- tests/sim/completion.test.mjs` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the two files
- **Depends on:** Slice 19 · Slice 6 · Foundation entries D-466, D-136

## Passages of the task the *Read* names (word for word from `task-frozen.md`)

### task-frozen.md lines 30-30

2. Do gry wchodzi Zbocze, mapa z nową regułą w warunku rozwiązania, a nie ściana (tabela szkieletu, wiersz 6; pytanie S2): otwiera je rozwiązany Las — głębiej; siatka 5 × 5, wejście losowe, 7 °C, krok 8 minut („drożej niż zwykle” na karcie, D-327); rozwiązuje je passa 480 minut razem z 10 kamieniami w plecaku w chwili domknięcia; kamień leży tylko na Zboczu — gęstość 0,3, 15 na kafelku, nie odnawia się; patyki 0,5 · 8 · 40 minut, jagody 0,4 · 6 · 50 minut, bez mchu i włókna; wilk z szansą 0,004 na minutę po 240 minutach spokoju; region „Zbocze”, nowa grupa w katalogu map (D-325) (pytanie Q8). W kolejności danych map Zbocze stoi zaraz za Lasem — głębiej IV (pytanie S3).

### task-frozen.md lines 38-38

10. Do gry wchodzi Las — jar, ściana, która pyta o broń mocniejszą niż patyk (tabela szkieletu, wiersz 7; pytanie S2): otwiera go rozwiązana wataha; region Las; siatka 5 × 5, wejście losowe, 7 °C, krok 5 minut; zasoby Lasu (patyki 0,7 · 12 · 30, jagody 0,5 · 8 · 40, mech 0,4 · 6 · 60, włókno 0,4 · 6 · 60); rozwiązuje go passa 540 minut razem z pięcioma pokonanymi napaściami lisa; lis napada z szansą 0,015 na minutę po 90 minutach spokoju (pytanie Q8). Jar nie odmawia ani wejścia, ani rozwiązania z braku tłuka (D-448: „A wall never refuses to be entered or solved for the lack of the thing it asks for.”). Zdanie warunku: „540 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz pięć pokonanych napaści lisa”; zdanie celu: „Dziewięć godzin bez zmiany programu i pięć pokonanych lisów.”; tekst rozwiązania „Las — jar rozwiązany” (pytanie Q9, punkt 1). W kolejności danych map jar stoi zaraz za Lasem — matecznikiem (pytanie S3).

### task-frozen.md lines 44-44

16. Na Zboczu i na jarze postać nowej gry z programem „Zawsze → Eksploruj” robi pierwsze odkrycie do dwudziestej minuty gry (niezmiennik `first-exploration-discovery`: „on every map of the game”).

### task-frozen.md lines 53-60

- S2. Która mapa otwiera Zbocze i jar i czym jest każda z nich?
  - Answer: Las — głębiej otwiera Zbocze, a Zbocze jest mapą z nową regułą w warunku rozwiązania, nie ścianą; wataha otwiera jar, a jar jest ścianą zadania 9, która pyta o broń mocniejszą niż patyk (pięć lisów); odpowiada na nią tłuk z kamienia, patyka i sznura (sznur z włókna), naprawiany sznurem; kamień ze Zbocza, włókno i patyk z Lasu (tabela szkieletu, wiersze 6 i 7). Z doprecyzowania zadania 1: „Ścianą zadania 9 jest jar. Zbocze jest mapą z nową regułą w warunku rozwiązania (liczba sztuk kamienia w plecaku w chwili domknięcia); […]”.
  - Not chosen:
    - Jar i Zbocze: Zbocze jako ściana, która pyta o opatrunki wniesione, bo mchu na nim nie ma — drugi pomiar ściany w zadaniu 9 i być może zmiana liczb Zbocza, a Zbocze pytałoby o ten sam przedmiot co wataha, tylko na innej odnodze drabiny.
  - Source: `szkielet_progresji_loop2.md` (przyjęta, zaktualizowana 2026-11-25), wiersze 6 i 7; `_zadania/zadanie_szkielet_progresji_loop2.md`, pytanie 8 — human, 2026-11-20, „2. ok” na listę ustawień domyślnych, w której stało: „Ścianą zadania 9 jest jar. Zbocze sprawdzamy tylko pod kątem tego, czy da się je rozwiązać.” Część odpowiedzi zadania 1 o pomiarze „w paśmie 20–30%” i o pomiarze Zbocza „zaraz po zbudowaniu jego warunku” przestała wiązać: definicja zatwierdzona 2026-11-25 skreśliła pasmo ściany, a plan wyjął z celu zadania 9 pomiar Zbocza zaraz po zbudowaniu warunku (dziennik planu, 2026-11-25, wpis o celach zadań 3, 4, 6, 9, 13, 14 i 16).
- S3. Gdzie Zbocze i jar stają w kolejności map w danych gry?
  - Answer: Zbocze zaraz za Lasem — głębiej IV, przed Lasem — matecznikiem, a jar zaraz za Lasem — matecznikiem: „A new map stands in the order of the game maps' data right after the last map that the map opening it already opens and after the line of rungs (D-465) that grows from that last map, and, where the map opening it opens no map yet, right after the map opening it.” Las — głębiej otwiera dziś watahę i Las — głębiej II, za którym rośnie linia stopni do IV; wataha otwiera Las — matecznik. Dokument zadania 4 podał ten przykład wprost: „Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV, Zbocze”.
  - Source: `foundations/decisions.md`, D-466, 71cb1f1c; `src/browser/sim/data/maps.ts`, `ROWS`, 71cb1f1c (fakt z kodu: kolejność i mapy otwierające dziś); `_zadania/mechanizm_drabiny_loop2.md`, pytanie Q6.

### task-frozen.md lines 124-131

- Q8. Jakie liczby mają patyk i tłuk jako broń, przepisy sznura i tłuka, Zbocze, jar i lis?
  - Answer: Ustawienie domyślne bez weta — liczby starej gry jako wstępne (`the old game's repository`, gałąź `feat/archetypes`; same opisują się jako „liczby wstępne”); poza kolejnością trudności i rozwiązywalnością nie są wymaganiem (D-449), a cykl może je zmienić tak, jak dają pytania Q6 i Q7. Patyk: 6 obrażeń (D-144, bez zmiany), pęka po 8 ciosach. Tłuk: 12 obrażeń, pęka po 20 ciosach, z 1 kamienia, 1 patyka i 1 sznura w 15 minut gry. Sznur: z 3 włókien w 10 minut gry. Zbocze: siatka 5 × 5, wejście losowe, 7 °C, krok 8 minut („drożej niż zwykle” na karcie, D-327); passa 480 minut razem z 10 kamieniami w plecaku w chwili domknięcia; kamień — gęstość 0,3, 15 na kafelku, nie odnawia się; patyki 0,5 · 8 · 40 minut; jagody 0,4 · 6 · 50 minut; bez mchu i włókna; wilk z szansą 0,004 na minutę po 240 minutach spokoju; region „Zbocze”, nowa grupa w katalogu map (D-325). Las — jar: region Las; siatka 5 × 5, wejście losowe, 7 °C, krok 5 minut; zasoby Lasu (patyki 0,7 · 12 · 30, jagody 0,5 · 8 · 40, mech 0,4 · 6 · 60, włókno 0,4 · 6 · 60); passa 540 minut razem z pięcioma pokonanymi napaściami lisa; lis z szansą 0,015 na minutę po 90 minutach spokoju. Lis: 36 zdrowia, cios 8, jedna reguła „Zawsze → cios”, jak niedźwiedź. Słaby punkt podany przy ustawieniu: przy 8 ciosach patyk pęka mniej więcej co drugi wilk (wyliczone z D-144, nie zmierzone), więc zużycie patyka może przestawić mapy w grze — co wtedy, mówi pytanie Q7.
  - Not chosen:
    - inne liczby, które Mariusz poda — koszt żaden poza wpisaniem.
    - Zbocze w regionie Las — bez nowej grupy w katalogu; Zbocze stoi wtedy w Lesie, choć nie jest lasem.
  - Source: human — Mariusz, przez doradcę dnia w jego imieniu, 2026-11-29, pakiet rundy, pozycja 7 = pytanie Q8 rozmowy `.runs/project-refinement/kamien-i-tluk.md` repozytorium loop2 (tura 17): „7 bez weta”.
- Q9. Czy zostają ustawienia domyślne słów i drobnych wyborów: pasek i karta Zbocza, odkrycia, ikony, miejsce naprawy sznurem w wyborze czynności, miejsca wyposażenia, lis w scenie, wpisy kroniki, miejsce nowego drzewa?
  - Answer: Wszystkie ustawienia domyślne bez weta: 1. pasek wymagań w nagłówku przejścia (D-133): trzeci wymóg „Kamień w plecaku {n}/{wymagane}”, za passą i napaściami; na karcie mapy, w „Żąda” (D-327): wiersz z ikoną kamienia „10 × kamień w plecaku” i pod nim zdanie starej karty „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz” (`the old game's repository`, `src/components/probe/MapPage.tsx`); zdanie warunku Zbocza: „480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 10 kamieni w plecaku w chwili rozwiązania”; zdanie celu: „Osiem godzin bez jednej zmiany programu, z dziesięcioma kamieniami w plecaku.”; jaru: zdanie warunku „540 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz pięć pokonanych napaści lisa”, zdanie celu „Dziewięć godzin bez zmiany programu i pięć pokonanych lisów.”; teksty rozwiązania „Zbocze rozwiązane” i „Las — jar rozwiązany”. 2. Odkrycia (D-121): kamień — jak każdy zasób, gdy leży na odsłoniętym kafelku; sznur — pierwsze zebrane włókno (jak w starej grze); tłuk — pierwszy zebrany kamień (jak w starej grze); lis — pierwsza napaść lisa; drzewo prostych narzędzi — z pierwszą parą, którą rozwija, czyli gdy gracz zna „Wytwórz” i sznur (D-195); naprawa sznurem — razem z drzewem, jak Ucisk. 3. Ikony z game-icons.net (D-27), jak w starej grze: kamień `rock`, sznur `rope-coil`, tłuk `wood-club`, lis `fox-head`, każda z wpisem w „Autorzy grafiki”; ikonę naprawy sznurem daje pytanie Q10. 4. Naprawa sznurem stoi w wyborze czynności w grupie „Wytwarzanie”, za „Wytwórz” (D-290), poza walką. 5. Tłuk pasuje do ręki głównej; kamień i sznur nie pasują do żadnego miejsca wyposażenia (D-456). 6. Lis w scenie: obrazki z paczki, jak wilk i niedźwiedź; gdy żadna z paczek, które nazywa D-271, nie ma lisa, cykl bierze go z innej paczki o wolnej licencji i rozszerza D-271; kamienia scena nie rysuje (D-316). 7. Kronika: pęknięcie broni daje wpis „{Przedmiot} pękł” — „Patyk pękł”, „Tłuk pękł” — w minucie ciosu; uzupełnienie ręki tłukiem daje „Bierze tłuk z plecaka do ręki” (D-340), słowa uzupełnienia biorą więc przedmiot, a nie stoją przy miejscu jak dziś (`src/browser/sim/data/gear.ts`, „bierze patyk z plecaka do ręki”). 8. Nowe drzewo stoi na końcu listy drzew — w danych umiejętności, w predyspozycjach maga i na ekranie Postać — za „Opatrywanie małych ran”, jak drzewo zadania 6.

### task-frozen.md lines 270-270

| 17 | Zbocze należy do nowego regionu „Zbocze”, osobnej grupy katalogu map. | data or code: dane map w `src/browser/sim/data/maps.ts` | Pytanie Q8 (Not chosen: Zbocze w regionie Las) — ustawienie domyślne bez weta | czy Zbocze staje w regionie Las |

## The decisions the *Read* names, with their ranges in `foundations/decisions.md` now

- D-466: `foundations/decisions.md:6309-6323` (the plan gave 6289-6302)
- D-24: `foundations/decisions.md:5716-5761` (the plan gave 5714-5758)
- D-448: `foundations/decisions.md:6245-6261` (the plan gave 6225-6240)
- D-449: `foundations/decisions.md:6262-6276` (the plan gave 6242-6255)
- D-464: `foundations/decisions.md:6277-6293` (the plan gave 6257-6272)
- D-325: `foundations/decisions.md:10570-10601` (the plan gave 10501-10531)
- D-149: `foundations/decisions.md:6082-6098` (the plan gave 6062-6077)
- D-142: `foundations/decisions.md:7061-7084` (the plan gave 7041-7063)

Also read, whole, each file and entry the *Read* names that is not a decision of the list above (guidelines, invariants by the lines the plan gives, the part map, the glossary, the code files). Where the work reaches something the *Read* does not name, read it and name the reach in the report.

## Common part of every handoff of this cycle

**Delegation.** The person who requested this cycle has delegated intermediate choices to the orchestrator (me). Nothing I answer is that person's approval. The human's only contact in this cycle is the pull request, so you ask the human nothing; a question goes to me in your report with status `questions`.

**Worktree.** Work from the root of the task's worktree, `the task's worktree`, branch `task/kamien-i-tluk`, base `71cb1f1c` on `main`. The pinned the-way is its `.the-way` (commit `6ed3cb364adedacea214d2a0df690cea32f2e72f`; verified). Read your stage's method by its path under `.the-way/task-cycle/`, whole; read a file it names, one beside it included, only when the step or variant that names it comes. Run the-way's scripts from the worktree's root as `.the-way/<path>`. Dependencies are installed (`npm ci` done). Read the product's `AGENTS.md` (it names the guidelines and skills for each kind of work).

**The task.** The frozen task is `.runs/task-cycles/kamien-i-tluk/task-frozen.md` (a copy of the task document, Polish; its `Status: ready for cycle`, approved 2026-11-29). Its sections *To do*, *Questions to settle* (S1–S4, Q1–Q13, the joint question), *Decisions in play*, *Settlements to record* and *Out of scope* bind. Reports, code comments and commit messages are in English; strings the game shows stay in Polish as the task gives them.

**The two answers at start.** (1) Trust boundary: yes — `assets/icons/**` and `assets/sprites/**` (the change adds game-icons.net icons and the pictures of the fox from a pack of free licence) and `src/browser/sim/previous-programs.ts`, `src/browser/sim/saved-game.ts` (programs and saved game from the server). Crafted input at these boundaries is to be considered. (2) Irreversible operation: no.

**Route.** Planned slices (orchestrator's judgment). No spec exists: the task leaves no open design choice. A decision-sized choice that you meet and that the task, the foundation and its sources do not settle is returned as `returned` with no code (see your method), never made silently.

**The foundation you read.** What the slice's *Read* names (above); the index of decisions `.runs/orchestrator/decision-index.md` may be used to find a decision a wider reach needs.

**Working copies.** An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Before you return, remove each working copy by its full path (a worktree with `git worktree remove --force`, then `git worktree prune`), keep in `reports/` what the report needs, and state in the report where each copy stood and that it was removed.

**Files of the cycle.** `cycle.md` and the other files of `.runs/task-cycles/kamien-i-tluk/` — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.

**The gate.** Do not run the product's full gate (`npm test`): its run is mine or CI's. Run only the focused checks your method asks for (a single test file, the type check, the linter on the files you changed). Windows, Git Bash and PowerShell are both available; before you write any script read `a note of the author's vault`.

**Your report.** Write the full report to the path named below. The file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); its name begins with your role as required. Its last parts are **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear** (each thing you looked for and did not find or found unclear, or `none`). Return to me: your status, your commits, a one-line check result naming what failed or did not run, the report's path, your questions and concerns, each reach beyond this handoff. Never start the next stage.
