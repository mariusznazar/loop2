# Handoff: executor of slice 4, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the executor of slice 4 of the plan: you make that slice and nothing else, and commit it on the branch by path.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the slice's base is `785639ae98e09e6f001084b781b4eac9ae179c12` (the head now).
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "a slice, or the retry of a slice". Read a file it names only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` — the passages your slice needs are copied below; read more of it only where you need it, and name the reach.
- Plan: `.runs/task-cycles/samouczek/plan.md` — your section is copied below. Spec: none.
- Report: `.runs/task-cycles/samouczek/reports/executor-4-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-4/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- Run only the focused checks your section names and others you need as focused test files. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The worktree has its `node_modules` and its `.the-way`.

## Your section of the plan, word for word

### Slice 4 — The simulation counts a hint shown and brings the hints back, and a test holds every hint's words

- **Goal:** `src/browser/sim/hints.ts` (new) exports `markHintShown(state, id)`, which returns a new state whose `hints.shown` holds `id` once, after those already there, and leaves a state holding it as it was, and `restoreHints(state)`, which returns a new state with `hints.shown` empty and `hints.restored` true; neither changes its argument. `tests/sim/hints.test.mjs` (new), written first, holds both and holds the data of Slice 2 (`src/browser/sim/data/hints.ts`, exporting `HINTS` keyed `whoGoes`, `streak`, `noRule`, `discovery`, `ruleOrder`, `chill`, `campfire`, `copyChange`, and `ADD_RULE_REASON`): each hint's words as Choice C4 gives them, written out in the test (the words are listed in Slice 2's section of the plan and in the data file), hint 7 naming the campfire of the data and the three actions `craftCampfire`, `lightCampfire`, `feedCampfire`, the two reasons, and every place and moment a kind of the file's closed lists; a `decision:` line quotes the new decision of row 1 as the foundation step wrote it. `stryker.config.json` lists the new test file, as `tests/quality/test_mutation_test_selection.py` asks. `src/browser/sim/data/hints.ts` stands in *Change* so that its agent reads it, and changes it only where the test finds a word off Choice C4.
- **Change:** `src/browser/sim/hints.ts` · `tests/sim/hints.test.mjs` · `stryker.config.json` · `src/browser/sim/data/hints.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.runs/task-cycles/samouczek/task.md:27-36` To do · `.runs/task-cycles/samouczek/task.md:57-66` Questions to settle · `.runs/task-cycles/samouczek/task.md:202-214` Settlements to record · Foundation entries, rows 1 and 9 · `foundations/invariants.md:226-234` simulation-inputs · `foundations/invariants.md:214-224` simulation-isolation · `foundations/part_map.md:34-65` simulation · `foundations/part_map.md:91-126` build-tools · `tests/sim/traits.test.mjs:1-40`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/hints.test.mjs` (written first, failing) · `npm test -- tests/invariants/test_simulation_inputs.py` · `npm test -- tests/quality/test_mutation_test_selection.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Podpowiedź mówi, co widać na ekranie i jak działa tam gra — co grzeje, co zużywa ognisko, który przycisk co robi — a nie mówi, co postać ma robić ani jaką regułę napisać.
- row 9 — Podpowiedź leży w ramce nad ekranem, przy elemencie, którego dotyczy, i niczego nie przesuwa; zakrywa część tego, co pod nią, aż jej chwila minie albo gracz ją zamknie.

## What the section's *Read* names

Guideline files, each whole, and other files and ranges (where an earlier slice changed a file, find the range again by what stands in it):

- `guidelines/coding.md`
- `guidelines/coding-simulation-module.md`
- `guidelines/coding-content-data.md`
- `guidelines/testing.md`
- `tests/sim/traits.test.mjs:1-40`

Foundation entries, each whole, by identifier, with their ranges in the worktree as it stands now:

- `foundations/invariants.md:226-235` simulation-inputs
- `foundations/invariants.md:214-225` simulation-isolation
- `foundations/part_map.md:34-66` simulation
- `foundations/part_map.md:91-127` build-tools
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
| C4. The words of the hints are those of question 1 and question 11 but hint 2, which the game at the base makes untrue on the maps whose solving condition asks besides the streak for beaten attacks or for pieces in the backpack (Zbocze among them; eight rows of `src/browser/sim/data/maps.ts` ask for beaten attacks): old „Passa liczy minuty bez utraty zdrowia od zimna i głodu. Pełna passa rozwiązuje mapę, a zimno, głód i zmiana programu ją zerują.”, new „Passa liczy minuty bez utraty zdrowia od zimna i głodu, a zimno, głód i zmiana programu ją zerują. Mapa jest rozwiązana, gdy pełne są naraz wszystkie paski jej warunku w nagłówku.” — after the hints come back hint 2 stands on any map, and a map is solved when every requirement is met (`meetsSolving` in `src/browser/sim/solving.ts`), each a bar of the header (D-133, `requirementText` in `src/browser/view/status-row.ts`); the new words say what the screen shows and give no advice. Checked and kept, true at the base: 1, 3, 4, 5 (D-23), 6 (D-121: the first gathered stick still brings the campfire; Otulina of task 12 and clothing of task 11 stand under „na przykład”), 7 (crafting uses 6 sticks, lighting 2 sticks and nature energy, feeding a piece of fuel while the campfire burns, the price at the target for „Zasil”, D-363), 8 (D-171), the reason of To do 5 (only a missing rule group disables the button, `addRule` of `src/browser/view/program-editor.ts`), the explanation of health (D-387, `src/browser/sim/body.ts`, `src/browser/sim/run.ts`) | hint 2 as question 1 gave it — untrue on those maps once the hints come back | one text of the data; the human reads the new words in the request |

#### Task, To do (`.runs/task-cycles/samouczek/task.md:27-36`)

1. Gra pokazuje osiem podpowiedzi samouczka z tabeli w odpowiedzi na pytanie 1, każdą w jej miejscu, od początku do końca jej chwili i z jej treścią; podpowiedź 5 ma treść z odpowiedzi na pytanie 11: „Postać bierze pierwszą od góry regułę, której warunek jest spełniony i którą może teraz wykonać; grupę reguł pomija, gdy nie jest spełniony warunek grupy.” Podpowiedź mówi, co widać na ekranie i jak działa tam gra, a nie mówi, co postać ma robić ani jaką regułę napisać (pytanie 7). Kolumny chwil tabeli czyta się tak:
   - Koniec przejścia to minuta śmierci postaci albo ukończenia mapy albo zatrzymanie przejścia przez gracza (słownik, „map run”: „until a completion, the character's death or the player stopping it”; `mapRunEnded` w `src/browser/sim/run.ts`). Każda podpowiedź przejścia, także 3, 4, 6 i 7, kończy się najpóźniej wtedy, więc żadna nie stoi na odsłoniętym ekranie zakończonego przejścia — po śmierci z zimna ciało zostaje poniżej progu, a „Teraz” mówi „Mag zamarzł” (D-334).
   - Podpowiedź 1: dopóki drużyna jest pusta, sekcja „Kto idzie” nie ma listy „Program:”, tylko zdanie „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.” (D-51, D-329), więc podpowiedź nie stoi, a jej chwila zaczyna się przy pierwszym otwarciu karty mapy z postacią. Stoi jedna, przy liście „Program:” pierwszej postaci w kolejności D-54, na karcie dowolnej otwartej mapy, a kończy ją „Wejdź” dowolnej postaci na dowolnej mapie; „Puść w pętlę” stoi tylko przy mapie rozwiązanej (`src/browser/view/maps-screen.tsx`), więc przed pierwszym „Wejdź” nie wchodzi w grę.
   - Podpowiedź 5: dwie reguły liczy się w całej kopii, we wszystkich grupach, razem z regułą dopisaną przez grę (D-123). Stoi przy jedynej liście reguł pod „sprawdzane od góry” (`src/browser/view/rule-list.tsx`). Jej początek jest stanem, nie zdarzeniem: zaczyna ją także start przejścia, którego kopia ma już dwie reguły.
   - Podpowiedź 8: zmiana kopii to każda zmiana, po której kopia różni się od swojego programu — ta sama miara co linia „Niezapisane zmiany w kopii.” (D-171, `copyHasUnsavedChanges` w `src/browser/sim/programs.ts`); reguła dopisana przez grę zmianą nie jest (D-123). Koniec „Zapisz w programie” obejmuje każdy krok, po którym kopia znów nie różni się od programu: także „Porzuć zmiany”, „Zapisz jako nowy program” i przełączenie postaci na inny program. Podpowiedź nie stoi, gdy program kopii zniknął z listy, bo „Zapisz w programie” wtedy nie ma (D-168).

   Każda podpowiedź leży w ramce nad ekranem, przy elemencie, którego dotyczy, nad tym, co stoi obok, i niczego nie przesuwa; zakrywa część tego, co pod nią, aż jej chwila minie albo gracz ją zamknie „✕” (pytanie 9). Ramka nie jest obszarem ekranu przejścia, więc zdanie D-311 o tym, co obszar świata trzyma od góry, się nie zmienia. To, nad czym ramka leży, jest poza zasięgiem klawiatury i myszy, dopóki ona stoi, tak jak D-288 daje to wierszom, nad którymi leży okno reguły („the rows it lies over are out of the reach of the keyboard and the mouse while it stands”), a „✕” ramki jest w zasięgu klawiatury, myszy i dotyku.
2. Treść każdej podpowiedzi stoi w danych gry, nie w kodzie ekranów (wpis „How does the game teach a new player?”, D-18); tak samo w danych stoi każda rzecz treści gry, od której zależy chwila podpowiedzi, na przykład ognisko w podpowiedzi 7 i czynności ogniska, przy których podpowiedź 7 staje w oknie reguły po przywróceniu (punkt 4), bo kod ekranów nie nazywa treści gry jej identyfikatorem (niezmiennik `content-identifiers`).
3. Podpowiedź stoi od początku swojej chwili do jej końca, a gracz może zamknąć ją wcześniej przyciskiem „✕”. Pokazana raz nie wraca w tej grze, na żadnym urządzeniu, bo pokazane podpowiedzi zapisuje stan gry; raz na grę, nie na postać, tak jak Zrozumienie jest jedno dla gracza (D-119). Zmiana kształtu zapisanego stanu gry podnosi wersję zapisu, więc gra odrzuca każdy zapis wcześniejszej wersji i zaczyna od nowa (D-206, niezmiennik `save-version`) (pytanie 4). Podpowiedź liczy się jako pokazana, gdy kończy się jej chwila albo gracz ją zamknie, i tylko wtedy, gdy choć raz stała na ekranie; do tego czasu gracz, który zszedł z ekranu jej miejsca i wrócił, widzi ją znowu. Chwila, która minęła, zanim podpowiedź stanęła na ekranie — przy szybkim tempie albo gdy w minucie odkrycia przejście się kończy i okno końca stoi zamiast paska odkrycia (D-122) — podpowiedzi nie zużywa; tak samo chwila, przez którą miejsce podpowiedzi było cały czas zakryte, na przykład przez okno końca przejścia.
4. Menu „Konto” ma pozycję „Pokaż podpowiedzi od nowa”, która przywraca wszystkie podpowiedzi, także te, które gra już pokazała albo które gracz zamknął (pytanie 5; zmienia D-280). Pozycja jest zwykłym wspólnym przyciskiem, jak „Wyloguj” (styleguide, reguła paska menu i menu „Konto”), u każdego konta, i stoi po „Wyślij ponownie”, tuż nad „Wyloguj”, które zostaje ostatnie; odnośnik „Panel właściciela” zostaje po adresie (D-280). Menu rysuje osobny korzeń (`createMenuBar` w `src/browser/view/menu-bar.tsx`), więc przywrócenie dochodzi do niego od strony gry jako nowe wywołanie.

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

#### Task, Settlements to record (`.runs/task-cycles/samouczek/task.md:202-214`)

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Podpowiedź mówi, co widać na ekranie i jak działa tam gra — co grzeje, co zużywa ognisko, który przycisk co robi — a nie mówi, co postać ma robić ani jaką regułę napisać. | decision — zdanie wpisu „How does the game teach a new player?”, który zapisuje To do 9 | *Questions to settle*, pytanie 7 (Not chosen tam) | czy wiązać tylko zdanie uzasadnienia „leaves the program to the player”, przez co późniejsza podpowiedź mogłaby radzić „Dodaj pierwszą: Zawsze → Eksploruj” |
| 2 | Podpowiedź stoi od początku swojej chwili do jej końca, gracz może zamknąć ją wcześniej („✕”), a pokazana raz nie wraca w tej grze na żadnym urządzeniu, bo pokazane podpowiedzi zapisuje stan gry — raz na grę, nie na postać. | decision — zdanie wpisu „How does the game teach a new player?”, który zapisuje To do 9 | *Questions to settle*, pytanie 4 (Not chosen tam) | czy pamiętać pokazane podpowiedzi w przeglądarce czy w zapisie gry, dla gracza czy dla postaci, i czy podpowiedź stoi po końcu swojej chwili |
| 3 | Pozycja „Pokaż podpowiedzi od nowa” w menu „Konto” przywraca wszystkie podpowiedzi. | sentence of D-280 | *Questions to settle*, pytanie 5 (Not chosen tam) | czy menu „Konto” ma pozycję przywracającą podpowiedzi, a późniejsza zmiana menu, która wylicza jego pozycje z D-280, by ją pominęła |
| 4 | Przy wyłączonym „Dodaj regułę z tym”, w pasku odkrycia i w oknie końca przejścia, zawsze stoi powód. | sentence of D-313 | *Questions to settle*, pytanie 3 (Not chosen tam) | przycisk wyłączony bez powodu, tak jak dziś mówi D-313 |
| 5 | Kliknięcie komórki zdrowia otwiera objaśnienie, co obniża zdrowie i jak szybko, z liczbami z danych gry, tak jak D-450 daje je temperaturze, sytości i energii natury. | sentence of D-450 | *Questions to settle*, pytanie 2 (Not chosen tam) | komórka zdrowia bez objaśnienia, tak jak dziś mówi *Verification* D-450 („the health cell opening none”) |
| 6 | Osiem podpowiedzi samouczka stoi w miejscach, w chwilach i z treścią z tabeli odpowiedzi na pytanie 1, a podpowiedź 5 — z treścią z odpowiedzi na pytanie 11. | data or code: dane gry — teksty i chwile podpowiedzi, z testem, który trzyma każdą | *Questions to settle*, pytania 1 i 11 (Not chosen tam) | treść, miejsce oraz początek i koniec chwili każdej podpowiedzi, a podpowiedź 5 bez zdania o warunku grupy reguł |
| 7 | Zmiana, która czyni zdanie podpowiedzi nieprawdą albo niecałą prawdą o grze, poprawia to zdanie w tej samej zmianie. | decision — zdanie wpisu „How does the game teach a new player?”, który zapisuje To do 9 | wyprowadzony przez refinera z To do 10 tego dokumentu i z pozycji *To do* zadań 11 i 12, które poprawiają podpowiedzi zadania 22 (the task note of the catalog of items in the author's backlog, the task note of the spells of the mage in the author's backlog); przyjęty: Mariusz przez doradcę dnia, 2026-11-29, drugi pakiet rundy, pozycja 17 (samouczek.md, wiersz S-C7): „17 a”. Nie wybrano: b) odrzucić — zasada żyje tylko w zadaniach 11, 12 i 22 — „Koszt: nic dziś; za miesiąc zadanie, które zmieni ognisko albo zimno, może zostawić na ekranie podpowiedź, która mówi nieprawdę, i nic w fundamencie jej nie wskaże. Cofnięcie: tanie.” | zadanie po tym projekcie, które dokłada nowe źródło ciepła albo zmienia ognisko, zostawia podpowiedź 6 albo 7 nieprawdziwą, bo tylko zadania 11 i 12 mają taką pozycję |
| 8 | Przywrócona podpowiedź wraca przy następnej swojej chwili, czytanej bez słowa „pierwszy”, a podpowiedź 7, której pasek odkrycia ogniska drugi raz nie przychodzi, po przywróceniu staje też w oknie reguły przy czynności wytwarzania, zapalania albo zasilania ogniska. | decision — zdanie wpisu „How does the game teach a new player?”, który zapisuje To do 9 | *Questions to settle*, pytanie 8 (Not chosen tam) | przywrócenie, po którym podpowiedzi o chwili „pierwszej” nie wracają, albo podpowiedź 7, która po przywróceniu przepada na dobre |
| 9 | Podpowiedź leży w ramce nad ekranem, przy elemencie, którego dotyczy, i niczego nie przesuwa; zakrywa część tego, co pod nią, aż jej chwila minie albo gracz ją zamknie. | decision — zdanie wpisu „How does the game teach a new player?”, który zapisuje To do 9 | *Questions to settle*, pytanie 9 (Not chosen tam) | podpowiedź w układzie strony, która przesuwa w dół wiersz ciała, plecak i rysunek mapy, jak objaśnienie z D-450, albo stała linia na podpowiedzi |
| 10 | Po kliknięciu „Pokaż podpowiedzi od nowa” menu „Konto” zostaje otwarte, a pod pozycją stoi zdanie „Podpowiedzi wrócą, gdy przyjdzie ich chwila.”, aż gracz menu zamknie. | sentence of D-285 | *Questions to settle*, pytanie 10 (Not chosen tam) | menu zamknięte od razu po kliknięciu, jak po „Panel właściciela”, bez znaku, że kliknięcie coś zrobiło |
| 11 | Podpowiedź liczy się jako pokazana dopiero, gdy choć raz stała na ekranie. | decision — zdanie wpisu „How does the game teach a new player?”, który zapisuje To do 9 | To do 3 tego dokumentu, z werdyktu L1 / C1 listy decyzji (`.runs\decisions-list\samouczek.md`); przyjęty: Mariusz przez doradcę dnia, 2026-11-29, wiadomość o dokumentach zadań 10, 11, 12, 13 i 22: „(3) Dodaj wiersz Settlements: podpowiedź liczy się jako pokazana dopiero, gdy choć raz stała na ekranie.” | podpowiedź liczona jako pokazana od początku swojej chwili, także gdy chwila minęła przy szybkim tempie albo za zakrytym miejscem, zanim gracz ją zobaczył |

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
