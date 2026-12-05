# Handoff: executor of slice 8, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the executor of slice 8 of the plan: you make that slice and nothing else, and commit it on the branch by path.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the slice's base is `a04ff6e0e9e5fbde14ddfae2859e54ba76dc8c76` (the head now).
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "a slice, or the retry of a slice". Read a file it names only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` — the passages your slice needs are copied below; read more of it only where you need it, and name the reach.
- Plan: `.runs/task-cycles/samouczek/plan.md` — your section is copied below. Spec: none.
- Report: `.runs/task-cycles/samouczek/reports/executor-8-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-8/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- Run only the focused checks your section names and others you need as focused test files. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The worktree has its `node_modules` and its `.the-way`.

## Your section of the plan, word for word

### Slice 8 — The moments of the hints and the tracker in the state store

- **Goal:** `src/browser/view/hint-moments.ts` (new) and `src/browser/view/hint-tracker.ts` (new) do what Slice 7's tests ask, reading the places, moments and actions from `HINTS` of `src/browser/sim/data/hints.ts` and naming no content of the game themselves. The state store of `src/browser/view/state-store.ts` makes one tracker with its own `get`, `act` and `halted`, gives it as `hints` among its members, calls its `observe()` after each result it takes and its `sent()` when its `send` sends a character into a manual map run; a mark goes through `act`, so it is a moment of saving and is refused after `halt()`. The tracker keeps in the page's memory alone which hints stood and which moments began, and tells the end of a moment from the player leaving its screen as Choice C21 gives word for word: „A moment ends only by the event the task names for it, never by the player leaving the screen of its place, which only stops its frame being drawn; the frame stands again on return while the moment lasts. The moments of 2, 4, 6, 7 at the band and 8 are states of the game state, read by `observe()` after each result. The moments of 3 and 5 begin at a state of the game state and, once begun in a map run, last in the tracker's page memory until their end — 3 until the copy's first rule or the run's end, 5 until the run's end. The moment of 1 begins when a card of an open map with a character is drawn, which the screen Mapy tells by `standing({ mapCard: true })`, and lasts until the next „Wejdź” of any character on any map, which the store's `send` tells the tracker by `sent()` — also after the hints are brought back, when characters entered maps before. The second place of 7 begins at the window's pick (`began(id)`) and ends at the window's close (`ended(id)`). A reload empties the page memory: a hint not yet counted as shown stands again at the next start of its moment.” The second place of 7 begins and ends as Choice C19 gives word for word: „Hint 7's second place begins when the player picks crafting, lighting or feeding the campfire — whatever its target — among the actions of an open window of a rule, on the screen of a map run or on Programy, while the hints have been brought back and hint 7 is not shown; a window opened on a rule that already holds one of them is no pick. Once begun, hint 7 stands in that window until the window closes — by „✕”, by Escape, by a deletion of its rule or by the question of D-173 — whatever action the player picks after; the window moving to another rule, and the player leaving the screen while the window stays open, end nothing.” Hint 3's moment as Choice C20 gives word for word: „Hint 3's moment begins in a manual map run that has not ended while the character waits as „Teraz” writes it, „Czeka — żadna reguła nie pasuje” (`WAIT_TEXT` of `src/browser/view/now-lines.ts`, read from the pick of the simulation), and the copy holds no rule; once begun it lasts until the copy gets its first rule — from the player or from the game at the first chill (D-123) — or the run ends, also through minutes in which the character fights and does not wait.” The screens draw nothing yet; Slice 10 walks what To do 3 asks.
- **Change:** `src/browser/view/hint-moments.ts` · `src/browser/view/hint-tracker.ts` · `src/browser/view/state-store.ts`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task.md:27-31` To do · `.runs/task-cycles/samouczek/task.md:35-39` To do · Foundation entries, rows 1 and 9 · `foundations/decisions.md:9056-9075` D-171 · `foundations/decisions.md:8280-8318` D-123 · `foundations/invariants.md:236-246` content-identifiers · `foundations/invariants.md:1238-1246` uncaught-failure-game-state · `foundations/part_map.md:3-32` browser-view · `src/browser/sim/programs.ts:715-745` · `src/browser/sim/types.ts:640-707` · `src/browser/view/now-lines.ts:1-133`
- **Model:** same — a tracker of page memory between the store and every screen, where a mark at the wrong time loses a hint for good
- **Risk:** none
- **Checks:** `npm test -- tests/view/hint-moments.test.mjs` · `npm test -- tests/view/hint-tracker.test.mjs` · `npm test -- tests/view/state-store.test.mjs` · `npm test -- tests/view/uncaught-failure.test.mjs` · `npm test -- tests/view/game-saver.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/invariants/test_cross_part_imports.py`
- **Depends on:** Slice 7

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Podpowiedź mówi, co widać na ekranie i jak działa tam gra — co grzeje, co zużywa ognisko, który przycisk co robi — a nie mówi, co postać ma robić ani jaką regułę napisać.
- row 9 — Podpowiedź leży w ramce nad ekranem, przy elemencie, którego dotyczy, i niczego nie przesuwa; zakrywa część tego, co pod nią, aż jej chwila minie albo gracz ją zamknie.

## What the section's *Read* names

Guideline files, each whole, and other files and ranges (where an earlier slice changed a file, find the range again by what stands in it):

- `guidelines/styleguide-browser-view.md`
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `src/browser/AGENTS.md`
- `src/browser/sim/programs.ts:715-745`
- `src/browser/sim/types.ts:640-707`
- `src/browser/view/now-lines.ts:1-133`

Foundation entries, each whole, by identifier, with their ranges in the worktree as it stands now:

- `foundations/decisions.md:9110-9130` D-171
- `foundations/decisions.md:8322-8361` D-123
- `foundations/invariants.md:236-247` content-identifiers
- `foundations/invariants.md:1238-1247` uncaught-failure-game-state
- `foundations/part_map.md:3-33` browser-view
- `foundations/decisions.md:13974-14055` D-482
- `foundations/decisions.md:59-230` D-04
- `foundations/decisions.md:3981-4068` D-207

#### Plan, section *Foundation entries*, the rows the *Read* names

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. (new) How does the game teach a new player? — with its *Relations* and *Verification*, its *Scope* `browser-view · simulation` (Choice C1), and the sentences of Settlements rows 1, 2, 7, 8, 9 and 11 | decision | projected entry of the definition carried in *Decisions in play*; To do 9; Settlements rows 1, 2, 7, 8, 9, 11 | Slices 1, 2, 4, 5–15 |
| 9. Settlements row 6 — the eight hints in their places, moments and words, hint 5 with the words of question 11 | data or code | Settlements row 6 | Slices 2, 4, 7–14 |

The foundation entries are written (commits f698edb4, 8cec8673): row 1 is D-482, with D-04 and D-207 changed beside it; rows 2 to 8 are the changes of the entries they name, D-42 beside D-40.

#### Plan, section *Choices*, the choices the section names

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| C21. „A moment ends only by the event the task names for it, never by the player leaving the screen of its place, which only stops its frame being drawn; the frame stands again on return while the moment lasts. The moments of 2, 4, 6, 7 at the band and 8 are states of the game state, read by `observe()` after each result. The moments of 3 and 5 begin at a state of the game state and, once begun in a map run, last in the tracker's page memory until their end — 3 until the copy's first rule or the run's end, 5 until the run's end. The moment of 1 begins when a card of an open map with a character is drawn, which the screen Mapy tells by `standing({ mapCard: true })`, and lasts until the next „Wejdź” of any character on any map, which the store's `send` tells the tracker by `sent()` — also after the hints are brought back, when characters entered maps before. The second place of 7 begins at the window's pick (`began(id)`) and ends at the window's close (`ended(id)`). A reload empties the page memory: a hint not yet counted as shown stands again at the next start of its moment.” | the end of a moment read from the frame no longer drawn — leaving the screen would count the hint as shown, against To do 3 („gracz, który zszedł z ekranu jej miejsca i wrócił, widzi ją znowu”); hint 1 ended by the game state holding a map run — after the hints come back the run of an earlier „Wejdź” would end it before the next one | the store's `send` calls the tracker; a reload restarts a moment held in page memory |
| C19. „Hint 7's second place begins when the player picks crafting, lighting or feeding the campfire — whatever its target — among the actions of an open window of a rule, on the screen of a map run or on Programy, while the hints have been brought back and hint 7 is not shown; a window opened on a rule that already holds one of them is no pick. Once begun, hint 7 stands in that window until the window closes — by „✕”, by Escape, by a deletion of its rule or by the question of D-173 — whatever action the player picks after; the window moving to another rule, and the player leaving the screen while the window stays open, end nothing.” | standing only while the action chosen is one of the three — To do 4 runs the moment „od chwili, gdy gracz wybierze … aż okno zamknie”; a window opened on such a rule counted as a pick — the passage names the pick | the tracker keeps the start of one moment in page memory |
| C20. „Hint 3's moment begins in a manual map run that has not ended while the character waits as „Teraz” writes it, „Czeka — żadna reguła nie pasuje” (`WAIT_TEXT` of `src/browser/view/now-lines.ts`, read from the pick of the simulation), and the copy holds no rule; once begun it lasts until the copy gets its first rule — from the player or from the game at the first chill (D-123) — or the run ends, also through minutes in which the character fights and does not wait.” | the moment as the copy holding no rule alone — the table of question 1 starts it where the character waits, and the hint's words say it waits; the moment ending when the character stops waiting — the table ends it at the copy's first rule | the tracker keeps the start of one more moment |

#### Task, To do (`.runs/task-cycles/samouczek/task.md:27-31`)

1. Gra pokazuje osiem podpowiedzi samouczka z tabeli w odpowiedzi na pytanie 1, każdą w jej miejscu, od początku do końca jej chwili i z jej treścią; podpowiedź 5 ma treść z odpowiedzi na pytanie 11: „Postać bierze pierwszą od góry regułę, której warunek jest spełniony i którą może teraz wykonać; grupę reguł pomija, gdy nie jest spełniony warunek grupy.” Podpowiedź mówi, co widać na ekranie i jak działa tam gra, a nie mówi, co postać ma robić ani jaką regułę napisać (pytanie 7). Kolumny chwil tabeli czyta się tak:
   - Koniec przejścia to minuta śmierci postaci albo ukończenia mapy albo zatrzymanie przejścia przez gracza (słownik, „map run”: „until a completion, the character's death or the player stopping it”; `mapRunEnded` w `src/browser/sim/run.ts`). Każda podpowiedź przejścia, także 3, 4, 6 i 7, kończy się najpóźniej wtedy, więc żadna nie stoi na odsłoniętym ekranie zakończonego przejścia — po śmierci z zimna ciało zostaje poniżej progu, a „Teraz” mówi „Mag zamarzł” (D-334).
   - Podpowiedź 1: dopóki drużyna jest pusta, sekcja „Kto idzie” nie ma listy „Program:”, tylko zdanie „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.” (D-51, D-329), więc podpowiedź nie stoi, a jej chwila zaczyna się przy pierwszym otwarciu karty mapy z postacią. Stoi jedna, przy liście „Program:” pierwszej postaci w kolejności D-54, na karcie dowolnej otwartej mapy, a kończy ją „Wejdź” dowolnej postaci na dowolnej mapie; „Puść w pętlę” stoi tylko przy mapie rozwiązanej (`src/browser/view/maps-screen.tsx`), więc przed pierwszym „Wejdź” nie wchodzi w grę.
   - Podpowiedź 5: dwie reguły liczy się w całej kopii, we wszystkich grupach, razem z regułą dopisaną przez grę (D-123). Stoi przy jedynej liście reguł pod „sprawdzane od góry” (`src/browser/view/rule-list.tsx`). Jej początek jest stanem, nie zdarzeniem: zaczyna ją także start przejścia, którego kopia ma już dwie reguły.
   - Podpowiedź 8: zmiana kopii to każda zmiana, po której kopia różni się od swojego programu — ta sama miara co linia „Niezapisane zmiany w kopii.” (D-171, `copyHasUnsavedChanges` w `src/browser/sim/programs.ts`); reguła dopisana przez grę zmianą nie jest (D-123). Koniec „Zapisz w programie” obejmuje każdy krok, po którym kopia znów nie różni się od programu: także „Porzuć zmiany”, „Zapisz jako nowy program” i przełączenie postaci na inny program. Podpowiedź nie stoi, gdy program kopii zniknął z listy, bo „Zapisz w programie” wtedy nie ma (D-168).

#### Task, To do (`.runs/task-cycles/samouczek/task.md:35-39`)

3. Podpowiedź stoi od początku swojej chwili do jej końca, a gracz może zamknąć ją wcześniej przyciskiem „✕”. Pokazana raz nie wraca w tej grze, na żadnym urządzeniu, bo pokazane podpowiedzi zapisuje stan gry; raz na grę, nie na postać, tak jak Zrozumienie jest jedno dla gracza (D-119). Zmiana kształtu zapisanego stanu gry podnosi wersję zapisu, więc gra odrzuca każdy zapis wcześniejszej wersji i zaczyna od nowa (D-206, niezmiennik `save-version`) (pytanie 4). Podpowiedź liczy się jako pokazana, gdy kończy się jej chwila albo gracz ją zamknie, i tylko wtedy, gdy choć raz stała na ekranie; do tego czasu gracz, który zszedł z ekranu jej miejsca i wrócił, widzi ją znowu. Chwila, która minęła, zanim podpowiedź stanęła na ekranie — przy szybkim tempie albo gdy w minucie odkrycia przejście się kończy i okno końca stoi zamiast paska odkrycia (D-122) — podpowiedzi nie zużywa; tak samo chwila, przez którą miejsce podpowiedzi było cały czas zakryte, na przykład przez okno końca przejścia.
4. Menu „Konto” ma pozycję „Pokaż podpowiedzi od nowa”, która przywraca wszystkie podpowiedzi, także te, które gra już pokazała albo które gracz zamknął (pytanie 5; zmienia D-280). Pozycja jest zwykłym wspólnym przyciskiem, jak „Wyloguj” (styleguide, reguła paska menu i menu „Konto”), u każdego konta, i stoi po „Wyślij ponownie”, tuż nad „Wyloguj”, które zostaje ostatnie; odnośnik „Panel właściciela” zostaje po adresie (D-280). Menu rysuje osobny korzeń (`createMenuBar` w `src/browser/view/menu-bar.tsx`), więc przywrócenie dochodzi do niego od strony gry jako nowe wywołanie.
   - Po kliknięciu menu zostaje otwarte, a pod pozycją staje zdanie „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” w roli `text-secondary`, aż gracz menu zamknie; pozycja jest zawsze aktywna (pytanie 10; D-285 dostaje to zdanie).
   - Przywrócona podpowiedź wraca przy następnej swojej chwili, czytanej bez słowa „pierwszy” w kolumnie początku: 1 przy następnym otwarciu karty mapy, aż do następnego „Wejdź”; 2 w następnym przejściu; 4 przy następnym pasku odkrycia; 3, 5, 6 i 8 przy swoim stanie (kopia bez reguły, dwie reguły, marznięcie, zmiana kopii); podpowiedź, której chwila trwa w chwili przywrócenia, staje od razu (pytanie 8). Gdy na otwartych mapach nie zostało nic do odkrycia, podpowiedź 4 nie wraca — słaby punkt przyjęty z tą drogą.
   - Pasek odkrycia, który nazywa ognisko, gra pokazuje raz na grę (D-121), więc podpowiedź 7 po przywróceniu staje też w drugim miejscu: w oknie reguły, od chwili, gdy gracz wybierze w nim czynność wytwarzania, zapalania albo zasilania ogniska — jakkolwiek nazywa się jej cel — aż okno zamknie; tam panel reguły podaje ceny, do których podpowiedź odsyła (D-363). Okno reguły stoi przy programie kopii w przejściu i przy programie na ekranie Programy (D-288, `program-panel.tsx` na obu ekranach), a odpowiedź nie zawęża miejsca, więc drugie miejsce działa na obu. Przed przywróceniem drugie miejsce nie działa. Po przywróceniu podpowiedź 7 staje tam, gdzie jej chwila przyjdzie pierwsza — przy pasku odkrycia ogniska albo w oknie reguły — i pokazana w jednym miejscu liczy się jako pokazana (punkt 3), więc w drugim już nie staje.

## Notes of the orchestrator

- The tests of slice 7 (`tests/view/hint-moments.test.mjs`, `tests/view/hint-tracker.test.mjs`) fix the shapes the plan left open: the tracker's `act` is the store's `act(body)`; `standing(facts)` gives a list of `{ id, place }`; `momentHolds("whoGoes", …)` holds in no state and `momentHolds("campfire", …)` is the band alone.
- Edges no case holds, answered by the orchestrator: a „Restart” of a run that has not ended stops that run, so it ends the run's moments, and the new run begins its own; hint 1 begins at a card also in a game never brought back in which a character has entered a map, where it never stood; `standing({ mapCard: false })` does not list hint 1; hint 7 stands in one place at a time, the one whose moment began first, and is counted shown at that moment's end or at „✕”; a moment of hint 3 or 5 that began in a run lasts to its end also where the hint was closed or counted, so after „Pokaż podpowiedzi od nowa” it stands again at once; hint 8 that stood and whose copy's program is deleted is counted shown, since its moment ends. The end of a map run for the second place of hint 7 open on the screen of that run is Slice 12's.
- A reading of the executor of slice 7, verified by no run: `observe()` after a result of a reading of the clock would run inside the clock's `flush` and `apply`, and a mark through the store's `act` flushes the clock again from inside it. Check it before you wire `observe()`.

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
