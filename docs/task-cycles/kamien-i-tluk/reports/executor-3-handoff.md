# Handoff - executor of Slice 3 (stage `make-change`)

**Your stage and variant.** The executor of a slice: under `.the-way/task-cycle/change/SKILL.md` (`make-change`), the variant row “a slice, or the retry of a slice”. Read that `SKILL.md` whole; a file it names (`task-cycle/change/slice.md` among them) when the step that names it comes. Your boundary: Slice 3 of the plan, nothing else; the slices before it are committed on the branch, the slices after it are not yours.

**Your slice's base:** `650a7ecc01f8f03c0dcd23568ca0262dd87cd1d9` (the head of the branch when you were dispatched; your range starts there). Commit on the branch `task/kamien-i-tluk`, each commit by path (`git add <path>...`, never `git add -A`, `git add .` or `git commit -a`), English messages of the form the repository's log uses (`type: :emoji: what and why`, as `git log --oneline -10` shows). Never push.

**Model class asked:** same as the orchestrator (sonnet)

**Your directory for working copies:** `.runs/executor-3/`. **Your report path:** `.runs/task-cycles/kamien-i-tluk/reports/executor-3-report.md`.

**Where the foundation stands.** The foundation entries of this task were written before Slice 1 (commits `3b95cc34`, `14b879ea`, `dea58c3d`); a decision named below is read as it stands now. Line ranges of the plan's *Read* into `foundations/decisions.md` are given again below as they stand now; ranges into test files and code may have moved by a few lines (the foundation step and earlier slices edited them): find a passage by its content where the numbers differ, and the current numbers hold. The tests a slice leaves failing and the foundation step's note on the `decision:` lines of tests are in the slice's *Goal*; the handoff lists no failing test of its own - the executor measures each test that fails for its slice on the slice's base, as `slice.md` gives.

## The slice, word for word from `plan.md`

### Slice 3 — Stone, rope and club in the game's data

- **Goal:** the resource stone (`kamień`, its plural forms, icon `rock`) stands in `src/browser/sim/data/resources.ts` after fibre; the items stone (its words from the resource row, revealed as every resource is, by a revealed tile that holds it), rope (made by „Wytwórz” from 3 fibre in 10 game minutes, revealed by the first gathered fibre, fitting no slot) and club (made from 1 stone, 1 stick and 1 rope in 15 game minutes, revealed by the first gathered stone, fitting the main hand) stand in `src/browser/sim/data/items.ts`, and the comment that fibre has no use goes. No map lays stone yet (Slice 20). The failing tests are written first: the rows of D-121 (row 13: fibre → rope, stone → club, stone by its tile), the two recipes made by „Wytwórz” with their pieces used and minutes, and the places of D-456 (row 15). Left failing: `tests/sim/saved-game.test.mjs` (the backpack of its document of the current version lacks the new items) until Slice 16, and `tests/view/icons.test.mjs` (the list of the items' icons) until Slice 19.
- **Change:** `src/browser/sim/data/resources.ts` · `src/browser/sim/data/items.ts` · `tests/sim/data.test.mjs` · `tests/sim/discovery.test.mjs` · `tests/sim/craft-and-tend.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:7789-7843` D-121 · `foundations/decisions.md:12935-12948` D-456 · `foundations/decisions.md:319-343` D-18 · `foundations/decisions.md:8484-8503` D-443 · `foundations/decisions.md:5714-5758` D-24 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:32-32` To do 4 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:124-129` Q8 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:130-131` Q9 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:266-268` Settlements to record, rows 13–15
- **Model:** same — recipes, reveals and places of items that every later slice stands on (raised from `cheaper` by the orchestrator in the plan review)
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/craft-and-tend.test.mjs` · `npm run typecheck` · `npx eslint src/browser/sim/data/resources.ts src/browser/sim/data/items.ts tests/sim/data.test.mjs tests/sim/discovery.test.mjs tests/sim/craft-and-tend.test.mjs` · `npx prettier --check` on the same files
- **Depends on:** Slice 2 · Foundation entries D-121, D-456

## Passages of the task the *Read* names (word for word from `task-frozen.md`)

### task-frozen.md lines 32-32

4. Do gry wchodzą kamień, sznur i tłuk (pytania Q8 i Q9): sznur z 3 włókien w 10 minut gry i tłuk z 1 kamienia, 1 patyka i 1 sznura w 15 minut gry, przepisy czynności „Wytwórz” (D-443). Odkrycia (D-121): kamień — jak każdy zasób, gdy leży na odsłoniętym kafelku; sznur — pierwsze zebrane włókno; tłuk — pierwszy zebrany kamień. Ikony z game-icons.net z wpisem w „Autorzy grafiki” (D-27): kamień `rock`, sznur `rope-coil`, tłuk `wood-club`. Tłuk pasuje do ręki głównej; kamień i sznur nie pasują do żadnego miejsca wyposażenia (D-456).

### task-frozen.md lines 124-129

- Q8. Jakie liczby mają patyk i tłuk jako broń, przepisy sznura i tłuka, Zbocze, jar i lis?
  - Answer: Ustawienie domyślne bez weta — liczby starej gry jako wstępne (`the old game's repository`, gałąź `feat/archetypes`; same opisują się jako „liczby wstępne”); poza kolejnością trudności i rozwiązywalnością nie są wymaganiem (D-449), a cykl może je zmienić tak, jak dają pytania Q6 i Q7. Patyk: 6 obrażeń (D-144, bez zmiany), pęka po 8 ciosach. Tłuk: 12 obrażeń, pęka po 20 ciosach, z 1 kamienia, 1 patyka i 1 sznura w 15 minut gry. Sznur: z 3 włókien w 10 minut gry. Zbocze: siatka 5 × 5, wejście losowe, 7 °C, krok 8 minut („drożej niż zwykle” na karcie, D-327); passa 480 minut razem z 10 kamieniami w plecaku w chwili domknięcia; kamień — gęstość 0,3, 15 na kafelku, nie odnawia się; patyki 0,5 · 8 · 40 minut; jagody 0,4 · 6 · 50 minut; bez mchu i włókna; wilk z szansą 0,004 na minutę po 240 minutach spokoju; region „Zbocze”, nowa grupa w katalogu map (D-325). Las — jar: region Las; siatka 5 × 5, wejście losowe, 7 °C, krok 5 minut; zasoby Lasu (patyki 0,7 · 12 · 30, jagody 0,5 · 8 · 40, mech 0,4 · 6 · 60, włókno 0,4 · 6 · 60); passa 540 minut razem z pięcioma pokonanymi napaściami lisa; lis z szansą 0,015 na minutę po 90 minutach spokoju. Lis: 36 zdrowia, cios 8, jedna reguła „Zawsze → cios”, jak niedźwiedź. Słaby punkt podany przy ustawieniu: przy 8 ciosach patyk pęka mniej więcej co drugi wilk (wyliczone z D-144, nie zmierzone), więc zużycie patyka może przestawić mapy w grze — co wtedy, mówi pytanie Q7.
  - Not chosen:
    - inne liczby, które Mariusz poda — koszt żaden poza wpisaniem.
    - Zbocze w regionie Las — bez nowej grupy w katalogu; Zbocze stoi wtedy w Lesie, choć nie jest lasem.
  - Source: human — Mariusz, przez doradcę dnia w jego imieniu, 2026-11-29, pakiet rundy, pozycja 7 = pytanie Q8 rozmowy `.runs/project-refinement/kamien-i-tluk.md` repozytorium loop2 (tura 17): „7 bez weta”.

### task-frozen.md lines 130-131

- Q9. Czy zostają ustawienia domyślne słów i drobnych wyborów: pasek i karta Zbocza, odkrycia, ikony, miejsce naprawy sznurem w wyborze czynności, miejsca wyposażenia, lis w scenie, wpisy kroniki, miejsce nowego drzewa?
  - Answer: Wszystkie ustawienia domyślne bez weta: 1. pasek wymagań w nagłówku przejścia (D-133): trzeci wymóg „Kamień w plecaku {n}/{wymagane}”, za passą i napaściami; na karcie mapy, w „Żąda” (D-327): wiersz z ikoną kamienia „10 × kamień w plecaku” i pod nim zdanie starej karty „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz” (`the old game's repository`, `src/components/probe/MapPage.tsx`); zdanie warunku Zbocza: „480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 10 kamieni w plecaku w chwili rozwiązania”; zdanie celu: „Osiem godzin bez jednej zmiany programu, z dziesięcioma kamieniami w plecaku.”; jaru: zdanie warunku „540 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz pięć pokonanych napaści lisa”, zdanie celu „Dziewięć godzin bez zmiany programu i pięć pokonanych lisów.”; teksty rozwiązania „Zbocze rozwiązane” i „Las — jar rozwiązany”. 2. Odkrycia (D-121): kamień — jak każdy zasób, gdy leży na odsłoniętym kafelku; sznur — pierwsze zebrane włókno (jak w starej grze); tłuk — pierwszy zebrany kamień (jak w starej grze); lis — pierwsza napaść lisa; drzewo prostych narzędzi — z pierwszą parą, którą rozwija, czyli gdy gracz zna „Wytwórz” i sznur (D-195); naprawa sznurem — razem z drzewem, jak Ucisk. 3. Ikony z game-icons.net (D-27), jak w starej grze: kamień `rock`, sznur `rope-coil`, tłuk `wood-club`, lis `fox-head`, każda z wpisem w „Autorzy grafiki”; ikonę naprawy sznurem daje pytanie Q10. 4. Naprawa sznurem stoi w wyborze czynności w grupie „Wytwarzanie”, za „Wytwórz” (D-290), poza walką. 5. Tłuk pasuje do ręki głównej; kamień i sznur nie pasują do żadnego miejsca wyposażenia (D-456). 6. Lis w scenie: obrazki z paczki, jak wilk i niedźwiedź; gdy żadna z paczek, które nazywa D-271, nie ma lisa, cykl bierze go z innej paczki o wolnej licencji i rozszerza D-271; kamienia scena nie rysuje (D-316). 7. Kronika: pęknięcie broni daje wpis „{Przedmiot} pękł” — „Patyk pękł”, „Tłuk pękł” — w minucie ciosu; uzupełnienie ręki tłukiem daje „Bierze tłuk z plecaka do ręki” (D-340), słowa uzupełnienia biorą więc przedmiot, a nie stoją przy miejscu jak dziś (`src/browser/sim/data/gear.ts`, „bierze patyk z plecaka do ręki”). 8. Nowe drzewo stoi na końcu listy drzew — w danych umiejętności, w predyspozycjach maga i na ekranie Postać — za „Opatrywanie małych ran”, jak drzewo zadania 6.

### task-frozen.md lines 266-268

| 13 | Pierwsze zebrane włókno odsłania sznur, pierwszy zebrany kamień — tłuk, pierwsza napaść lisa — lisa, a naprawa wchodzi do Zrozumienia razem ze swoim drzewem. | sentence of D-121 | Pytanie Q9, punkt 2 (Not chosen tam) — ustawienie domyślne bez weta | czy tłuk odsłania pierwszy wytworzony sznur, a naprawę pierwszy tłuk |
| 14 | „Napraw” stoi w wyborze czynności w grupie „Wytwarzanie”, za „Wytwórz”, a „Uderz” zastępuje „Uderz — patyk” w „Żywność i walka”. | sentence of D-290 | Pytanie Q9, punkt 4 (Not chosen tam) — ustawienie domyślne bez weta; pytanie Q4 — wybór Mariusza | czy naprawa stoi przy ciosie w „Żywność i walka” |
| 15 | Tłuk pasuje do ręki głównej, a kamień i sznur do żadnego miejsca wyposażenia. | sentence of D-456 | Pytanie Q9, punkt 5 (Not chosen tam) — ustawienie domyślne bez weta | czy sznur trafia do kieszeni pasa |

## The decisions the *Read* names, with their ranges in `foundations/decisions.md` now

- D-121: `foundations/decisions.md:7838-7905` (the plan gave 7789-7843)
- D-456: `foundations/decisions.md:13038-13054` (the plan gave 12935-12948)
- D-18: `foundations/decisions.md:319-344` (the plan gave 319-343)
- D-443: `foundations/decisions.md:8547-8568` (the plan gave 8484-8503)
- D-24: `foundations/decisions.md:5716-5761` (the plan gave 5714-5758)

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
