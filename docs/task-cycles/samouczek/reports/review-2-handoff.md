# Handoff: reviewer of slice 2, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the review of slice 2 of the plan, by an agent that did not make it. You are read-only: change no file of the branch.

- Worktree: `the task's worktree` — work from its root. Range: `5e10126b70f2535d060f226ac8e8594db0d8affb..6a64482a39cb0394a39b5a3da37a23bb3e9c50c7` (the head now).
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole; yours is the review of a slice. Read a file it names only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` — the passages the slice needs are copied below.
- The author's reports: `.runs/task-cycles/samouczek/reports/executor-2-report.md` and `.runs/task-cycles/samouczek/reports/executor-2-report-2.md` (two guideline files changed outside the slice's *Change* because the orchestrator sent the executor back to them).
- Trust boundary: yes — `src/browser/sim/saved-game.ts`, the load of a saved game, which takes in data from the network and the browser's storage. Check crafted input at that boundary.
- Operation that cannot be undone: none.
- Report: `.runs/task-cycles/samouczek/reports/review-2-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/review-2/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings, save those named here — are not yours to read.
- Run only focused test files. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle.

## The slice's section of the plan, word for word

### Slice 2 — The saved game of version 18 holds the hints shown and their restoring, and the data hold the hints

- **Goal:** The game's data hold the hints, the game state holds which were shown and whether they were brought back, and the saved game of version 18 holds both, read strictly at the trust boundary.
  - `src/browser/sim/data/hints.ts` (new, a data file of `src/browser/sim/data/`, typed as `src/browser/sim/data/resources.ts` is) exports `HINTS`, keyed in the order of the table of question 1 by `whoGoes` (1), `streak` (2), `noRule` (3), `discovery` (4), `ruleOrder` (5), `chill` (6), `campfire` (7), `copyChange` (8), and the type `HintId` of its keys; each hint holds `text`, its `place` and its `moment`, each a kind of a closed list the file names (Choice C3): places `whoGoesProgram`, `runHeader`, `nowRow`, `bodyCells`, `programColumn`; moments `mapCard`, `mapRun`, `copyWithoutRule`, `discoveryBand`, `twoRules`, `chilled`, `discoveryNames` with the item it names, `copyChanged`; hint 7's moment is `discoveryNames` naming the campfire by `CAMPFIRE.id` of `src/browser/sim/data/campfire.ts`, and hint 7 holds also `secondPlace`, the place `ruleWindow` with the actions `craftCampfire`, `lightCampfire` and `feedCampfire`. It exports too `ADD_RULE_REASON` with `band` and `endWindow`. The words, as Choice C4 gives them, word for word: 1 „Nie sterujesz postacią bezpośrednio. Piszesz jej program z reguł, wysyłasz ją na mapę i patrzysz, jak sobie radzi.”; 2 „Passa liczy minuty bez utraty zdrowia od zimna i głodu, a zimno, głód i zmiana programu ją zerują. Mapa jest rozwiązana, gdy pełne są naraz wszystkie paski jej warunku w nagłówku.”; 3 „Postać czeka, bo jej program nie ma jeszcze żadnej reguły. Regułę dodaje przycisk „+ reguła” w programie.”; 4 „Przy każdym odkryciu gra staje, żebyś mógł dopisać regułę z tym, co postać poznała. Co leży na odkrytych polach, pokazuje zakładka „Teren”.”; 5 „Postać bierze pierwszą od góry regułę, której warunek jest spełniony i którą może teraz wykonać; grupę reguł pomija, gdy nie jest spełniony warunek grupy.”; 6 „Postać marznie i traci zdrowie. Grzeje ją na przykład ogień, a ognisko postać poznaje, gdy zbierze pierwszy patyk.”; 7 „Ognisko najpierw się wytwarza, potem zapala, a gdy się dopala — zasila. Każdy z tych kroków coś zużywa; co i ile, podaje panel reguły przy czynności.”; 8 „Zmieniasz kopię programu tego przejścia. Program na liście zmieni się dopiero po „Zapisz w programie”.”; `band` „Program nie ma grupy reguł — dodaj ją przyciskiem „+ dodaj grupę”.”; `endWindow` „Program nie ma grupy reguł — zamknij okno i dodaj ją przyciskiem „+ dodaj grupę”.”
  - `GameState` in `src/browser/sim/types.ts` gains `hints: { shown: HintId[]; restored: boolean }` — the hints counted as shown in this game, each once, in the order they were counted, and whether the player has brought the hints back at least once in this game (Choice C5); `newGame` in `src/browser/sim/game.ts` starts it at `{ shown: [], restored: false }`, and nothing else enters `src/browser/sim/game.ts`, which stands about 11 lines under the limit of a file of D-425.
  - `src/browser/sim/saved-game.ts` raises `SAVED_GAME_VERSION` to 18 and writes and reads `hints` strictly, as `guidelines/coding-saved-game.md` gives: exactly the keys `shown` and `restored`, `shown` a list with no holes of identifiers of `HINTS`, each at most once, `restored` a boolean; anything else is refused whole as `shape`, and no value a document can hold there throws.
  - `tests/sim/saved-game.test.mjs` (by search; the file is the one its ranges name) starts from failing cases and ends with: the document of version 17 kept and refused as version in a case „the document of version 17 is refused as version, whatever its game holds”; the document of the current version 18 filling `hints` (a shown list of two hints and `restored` true) loading whole into the state it describes; the crafted hints refused whole as `shape` (an identifier the data lack, one twice, `restored` no boolean, a key missing, a key more, `__proto__` beside them); the case of no value at any place throwing reaching `hints`.
  This slice leaves failing `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs` and `tests/sim/previous-programs.test.mjs`, which pin version 17; Slice 3 makes them pass.
- **Change:** `src/browser/sim/data/hints.ts` · `src/browser/sim/types.ts` · `src/browser/sim/game.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/saved-game.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `.runs/task-cycles/samouczek/task.md:27-35` To do · `.runs/task-cycles/samouczek/task.md:57-66` Questions to settle · Foundation entries, rows 1 and 9 · `foundations/decisions.md:3918-3969` D-206 · `foundations/decisions.md:4269-4286` D-386 · `foundations/decisions.md:319-343` D-18 · `foundations/invariants.md:1048-1056` save-version · `foundations/invariants.md:236-246` content-identifiers · `foundations/part_map.md:34-65` simulation · `src/browser/sim/data/campfire.ts` · `tests/sim/saved-game.test.mjs:1-120` · `tests/sim/saved-game.test.mjs:1840-1940` · `tests/sim/saved-game.test.mjs:2020-2030`
- **Model:** same — the strict load of a trust boundary, where a missed refusal is a hole
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs` (written first, failing) · `npm test -- tests/sim/saved-game-suppression.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/invariants/test_simulation_isolation.py` · `npm test -- tests/invariants/test_simulation_type_check.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries rows 1, 9

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Podpowiedź mówi, co widać na ekranie i jak działa tam gra — co grzeje, co zużywa ognisko, który przycisk co robi — a nie mówi, co postać ma robić ani jaką regułę napisać.
- row 9 — Podpowiedź leży w ramce nad ekranem, przy elemencie, którego dotyczy, i niczego nie przesuwa; zakrywa część tego, co pod nią, aż jej chwila minie albo gracz ją zamknie.

## What the section's *Read* names

Guideline files, each whole, and other files and ranges (where an earlier slice changed a file, find the range again by what stands in it):

- `guidelines/coding.md`
- `guidelines/coding-content-data.md`
- `guidelines/coding-simulation-module.md`
- `guidelines/coding-saved-game.md`
- `guidelines/testing.md`
- `src/browser/sim/data/campfire.ts`
- `tests/sim/saved-game.test.mjs:1-120`
- `tests/sim/saved-game.test.mjs:1840-1940`
- `tests/sim/saved-game.test.mjs:2020-2030`

Foundation entries, each whole, by identifier, with their ranges in the worktree as it stands now:

- `foundations/decisions.md:3928-3980` D-206
- `foundations/decisions.md:4287-4305` D-386
- `foundations/decisions.md:329-354` D-18
- `foundations/invariants.md:1048-1057` save-version
- `foundations/invariants.md:236-247` content-identifiers
- `foundations/part_map.md:34-66` simulation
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
| C3. The words, places and moments of the hints stand in a new data file `src/browser/sim/data/hints.ts`, the places and moments as kinds of closed lists the view interprets, hint 7 naming the campfire and its three actions by the data's identifiers; the reasons stand there too | the words in the code of the screens — against D-18 and the entry on teaching; the moments in the view as code alone — the campfire and its actions would be named outside the data, against `content-identifiers` | one data file and its test |
| C4. The words of the hints are those of question 1 and question 11 but hint 2, which the game at the base makes untrue on the maps whose solving condition asks besides the streak for beaten attacks or for pieces in the backpack (Zbocze among them; eight rows of `src/browser/sim/data/maps.ts` ask for beaten attacks): old „Passa liczy minuty bez utraty zdrowia od zimna i głodu. Pełna passa rozwiązuje mapę, a zimno, głód i zmiana programu ją zerują.”, new „Passa liczy minuty bez utraty zdrowia od zimna i głodu, a zimno, głód i zmiana programu ją zerują. Mapa jest rozwiązana, gdy pełne są naraz wszystkie paski jej warunku w nagłówku.” — after the hints come back hint 2 stands on any map, and a map is solved when every requirement is met (`meetsSolving` in `src/browser/sim/solving.ts`), each a bar of the header (D-133, `requirementText` in `src/browser/view/status-row.ts`); the new words say what the screen shows and give no advice. Checked and kept, true at the base: 1, 3, 4, 5 (D-23), 6 (D-121: the first gathered stick still brings the campfire; Otulina of task 12 and clothing of task 11 stand under „na przykład”), 7 (crafting uses 6 sticks, lighting 2 sticks and nature energy, feeding a piece of fuel while the campfire burns, the price at the target for „Zasil”, D-363), 8 (D-171), the reason of To do 5 (only a missing rule group disables the button, `addRule` of `src/browser/view/program-editor.ts`), the explanation of health (D-387, `src/browser/sim/body.ts`, `src/browser/sim/run.ts`) | hint 2 as question 1 gave it — untrue on those maps once the hints come back | one text of the data; the human reads the new words in the request |
| C5. The game state holds `hints: { shown, restored }`; a hint not shown stands at every moment of its own read without „pierwszy”, so a moment that passed unseen spends nothing (To do 3), and `restored` opens the second place of hint 7 | a set of moments „first” and „next” kept apart — a second state with no behaviour the task asks beyond `restored` | a raise of the version to undo |

#### Task, To do (`.runs/task-cycles/samouczek/task.md:27-35`)

1. Gra pokazuje osiem podpowiedzi samouczka z tabeli w odpowiedzi na pytanie 1, każdą w jej miejscu, od początku do końca jej chwili i z jej treścią; podpowiedź 5 ma treść z odpowiedzi na pytanie 11: „Postać bierze pierwszą od góry regułę, której warunek jest spełniony i którą może teraz wykonać; grupę reguł pomija, gdy nie jest spełniony warunek grupy.” Podpowiedź mówi, co widać na ekranie i jak działa tam gra, a nie mówi, co postać ma robić ani jaką regułę napisać (pytanie 7). Kolumny chwil tabeli czyta się tak:
   - Koniec przejścia to minuta śmierci postaci albo ukończenia mapy albo zatrzymanie przejścia przez gracza (słownik, „map run”: „until a completion, the character's death or the player stopping it”; `mapRunEnded` w `src/browser/sim/run.ts`). Każda podpowiedź przejścia, także 3, 4, 6 i 7, kończy się najpóźniej wtedy, więc żadna nie stoi na odsłoniętym ekranie zakończonego przejścia — po śmierci z zimna ciało zostaje poniżej progu, a „Teraz” mówi „Mag zamarzł” (D-334).
   - Podpowiedź 1: dopóki drużyna jest pusta, sekcja „Kto idzie” nie ma listy „Program:”, tylko zdanie „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.” (D-51, D-329), więc podpowiedź nie stoi, a jej chwila zaczyna się przy pierwszym otwarciu karty mapy z postacią. Stoi jedna, przy liście „Program:” pierwszej postaci w kolejności D-54, na karcie dowolnej otwartej mapy, a kończy ją „Wejdź” dowolnej postaci na dowolnej mapie; „Puść w pętlę” stoi tylko przy mapie rozwiązanej (`src/browser/view/maps-screen.tsx`), więc przed pierwszym „Wejdź” nie wchodzi w grę.
   - Podpowiedź 5: dwie reguły liczy się w całej kopii, we wszystkich grupach, razem z regułą dopisaną przez grę (D-123). Stoi przy jedynej liście reguł pod „sprawdzane od góry” (`src/browser/view/rule-list.tsx`). Jej początek jest stanem, nie zdarzeniem: zaczyna ją także start przejścia, którego kopia ma już dwie reguły.
   - Podpowiedź 8: zmiana kopii to każda zmiana, po której kopia różni się od swojego programu — ta sama miara co linia „Niezapisane zmiany w kopii.” (D-171, `copyHasUnsavedChanges` w `src/browser/sim/programs.ts`); reguła dopisana przez grę zmianą nie jest (D-123). Koniec „Zapisz w programie” obejmuje każdy krok, po którym kopia znów nie różni się od programu: także „Porzuć zmiany”, „Zapisz jako nowy program” i przełączenie postaci na inny program. Podpowiedź nie stoi, gdy program kopii zniknął z listy, bo „Zapisz w programie” wtedy nie ma (D-168).

   Każda podpowiedź leży w ramce nad ekranem, przy elemencie, którego dotyczy, nad tym, co stoi obok, i niczego nie przesuwa; zakrywa część tego, co pod nią, aż jej chwila minie albo gracz ją zamknie „✕” (pytanie 9). Ramka nie jest obszarem ekranu przejścia, więc zdanie D-311 o tym, co obszar świata trzyma od góry, się nie zmienia. To, nad czym ramka leży, jest poza zasięgiem klawiatury i myszy, dopóki ona stoi, tak jak D-288 daje to wierszom, nad którymi leży okno reguły („the rows it lies over are out of the reach of the keyboard and the mouse while it stands”), a „✕” ramki jest w zasięgu klawiatury, myszy i dotyku.
2. Treść każdej podpowiedzi stoi w danych gry, nie w kodzie ekranów (wpis „How does the game teach a new player?”, D-18); tak samo w danych stoi każda rzecz treści gry, od której zależy chwila podpowiedzi, na przykład ognisko w podpowiedzi 7 i czynności ogniska, przy których podpowiedź 7 staje w oknie reguły po przywróceniu (punkt 4), bo kod ekranów nie nazywa treści gry jej identyfikatorem (niezmiennik `content-identifiers`).
3. Podpowiedź stoi od początku swojej chwili do jej końca, a gracz może zamknąć ją wcześniej przyciskiem „✕”. Pokazana raz nie wraca w tej grze, na żadnym urządzeniu, bo pokazane podpowiedzi zapisuje stan gry; raz na grę, nie na postać, tak jak Zrozumienie jest jedno dla gracza (D-119). Zmiana kształtu zapisanego stanu gry podnosi wersję zapisu, więc gra odrzuca każdy zapis wcześniejszej wersji i zaczyna od nowa (D-206, niezmiennik `save-version`) (pytanie 4). Podpowiedź liczy się jako pokazana, gdy kończy się jej chwila albo gracz ją zamknie, i tylko wtedy, gdy choć raz stała na ekranie; do tego czasu gracz, który zszedł z ekranu jej miejsca i wrócił, widzi ją znowu. Chwila, która minęła, zanim podpowiedź stanęła na ekranie — przy szybkim tempie albo gdy w minucie odkrycia przejście się kończy i okno końca stoi zamiast paska odkrycia (D-122) — podpowiedzi nie zużywa; tak samo chwila, przez którą miejsce podpowiedzi było cały czas zakryte, na przykład przez okno końca przejścia.

#### Task, Questions to settle (`.runs/task-cycles/samouczek/task.md:57-66`)

    | # | Miejsce | Początek chwili | Koniec chwili | Treść |
    |---|---|---|---|---|
    | 1 | Sekcja „Kto idzie”, przy liście „Program:” | Pierwsze otwarcie karty mapy, gdy żadna postać nie weszła jeszcze na mapę | Pierwsza postać wchodzi na mapę („Wejdź”) | „Nie sterujesz postacią bezpośrednio. Piszesz jej program z reguł, wysyłasz ją na mapę i patrzysz, jak sobie radzi.” |
    | 2 | Przy pasku „Passa” w nagłówku przejścia | Pierwsza minuta pierwszego przejścia | Koniec tego przejścia | „Passa liczy minuty bez utraty zdrowia od zimna i głodu. Pełna passa rozwiązuje mapę, a zimno, głód i zmiana programu ją zerują.” |
    | 3 | Przy wierszu „Teraz” | Postać czeka, a kopia programu nie ma żadnej reguły | Kopia dostaje pierwszą regułę — od gracza albo od gry przy pierwszym wychłodzeniu (D-123) | „Postać czeka, bo jej program nie ma jeszcze żadnej reguły. Regułę dodaje przycisk „+ reguła” w programie.” |
    | 4 | Przy pasku odkrycia | Pasek pierwszego odkrycia | Pasek tego odkrycia znika („Wznów”) | „Przy każdym odkryciu gra staje, żebyś mógł dopisać regułę z tym, co postać poznała. Co leży na odkrytych polach, pokazuje zakładka „Teren”.” |
    | 5 | Przy liście reguł kopii | Kopia pierwszy raz ma dwie reguły | Koniec tego przejścia | „Postać bierze pierwszą od góry regułę, której warunek jest spełniony i którą może teraz wykonać; grupę reguł pomija, gdy nie jest spełniony warunek grupy.” — z odpowiedzi na pytanie 11. |
    | 6 | Przy komórce temperatury w wierszu ciała | Pierwsza minuta, w której postać marznie | Postać przestaje marznąć | „Postać marznie i traci zdrowie. Grzeje ją na przykład ogień, a ognisko postać poznaje, gdy zbierze pierwszy patyk.” — „na przykład”, bo zadania 11 i 12 proponują inne sposoby na zimno (pytanie 7). |
    | 7 | Przy pasku odkrycia | Pasek odkrycia, który nazywa ognisko | Pasek tego odkrycia znika („Wznów”) | „Ognisko najpierw się wytwarza, potem zapala, a gdy się dopala — zasila. Każdy z tych kroków coś zużywa; co i ile, podaje panel reguły przy czynności.” — bez cen i bez nazwy opału, bo podaje je panel reguły, a zadanie 11 proponuje nowy opał (pytanie 7). |
    | 8 | Przy panelu kopii | Pierwsza zmiana kopii w przejściu — przed końcem, a nie po nim | „Zapisz w programie” albo koniec tego przejścia | „Zmieniasz kopię programu tego przejścia. Program na liście zmieni się dopiero po „Zapisz w programie”.” |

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
