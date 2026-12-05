# Handoff: executor of slice 11, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the executor of slice 11 of the plan: you make that slice and nothing else, and commit it on the branch by path.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the slice's base is `d8f981fff28dc6a28cc51fcbb6a5b886713b4dd6` (the head now).
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "a slice, or the retry of a slice". Read a file it names only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` — the passages your slice needs are copied below; read more of it only where you need it, and name the reach.
- Plan: `.runs/task-cycles/samouczek/plan.md` — your section is copied below. Spec: none.
- Report: `.runs/task-cycles/samouczek/reports/executor-11-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-11/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- Run only the focused checks your section names and others you need as focused test files. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The worktree has its `node_modules` and its `.the-way`.

## Your section of the plan, word for word

### Slice 11 — Tests of the hints of the column of the program and of the window of a rule

- **Goal:** `tests/view/hints-program-panel.test.mjs` (new), failing until Slice 12, builds the program panel as `tests/view/program-panel.test.mjs` builds it, with `hints`, a tracker of Slice 8, among its controls (Choice C6), and holds: hints 4, 7 (at the band), 8 and 5 standing in one stack right under the heading of the copy and its line „Niezapisane zmiany w kopii.” with its buttons, before „sprawdzane od góry”, in that order, each with its words from the data; 8 standing while the copy differs from its program and gone after „Zapisz w programie”, „Porzuć zmiany” and an edit that undoes the change; 5 from the copy's second rule, counted in all groups, the rule the game wrote included, to the end of the run; 7 in its second place, the window of a rule, right under its header and the sentence of D-302, as Choice C19 gives word for word: „Hint 7's second place begins when the player picks crafting, lighting or feeding the campfire — whatever its target — among the actions of an open window of a rule, on the screen of a map run or on Programy, while the hints have been brought back and hint 7 is not shown; a window opened on a rule that already holds one of them is no pick. Once begun, hint 7 stands in that window until the window closes — by „✕”, by Escape, by a deletion of its rule or by the question of D-173 — whatever action the player picks after; the window moving to another rule, and the player leaving the screen while the window stays open, end nothing.” — so the tracker told `began` at the pick of one of the three, hint 7 still standing after another action is picked in the same window, the tracker told `ended` at „✕”, Escape and the deletion of the rule and not when the window moves to another rule, on the screen of a map run and on Programy; 7 not there before the hints were brought back, nor in a window opened on a rule already holding one of the three. And the stack under an open window of a rule, as Choice C18 gives word for word: „While a window of a rule stands in the column of the program, it lies over the stack of hints of that column: the parts of the frames under the window are hidden by it; the controls of a frame whose boxes lie under the window's box are out of the reach of the keyboard and the mouse while the window stands, and a frame takes nothing inside the window out of reach; a frame counts as having stood only while some part of its box lies outside the window's box, so a frame the window covered whole through its moment spends nothing; when the window closes the stack stands whole again.” — so: after „+ reguła” opens the window under a new first rule while hint 8 begins, the program panel gives `ReactHints` the window as `over`, the window's controls stay in reach and the frames' „✕” under it do not. Each case names its fault; `decision:` lines quote the new decision of row 1. On the screen of a map run, hint 7 begun in the window of a rule ends also when the map run ends, as every hint of a map run does at the latest (To do 1); hold it.
- **Change:** `tests/view/hints-program-panel.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task.md:27-31` To do · `.runs/task-cycles/samouczek/task.md:36-39` To do · `.runs/task-cycles/samouczek/task.md:57-66` Questions to settle · Foundation entries, row 1 · `foundations/part_map.md:3-32` browser-view · `tests/view/program-panel.test.mjs:1-150`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/hints-program-panel.test.mjs`, failing until Slice 12 · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 8

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Podpowiedź mówi, co widać na ekranie i jak działa tam gra — co grzeje, co zużywa ognisko, który przycisk co robi — a nie mówi, co postać ma robić ani jaką regułę napisać.

## What the section's *Read* names

Guideline files, each whole, and other files and ranges (where an earlier slice changed a file, find the range again by what stands in it):

- `guidelines/styleguide-browser-view.md`
- `guidelines/coding.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `tests/view/program-panel.test.mjs:1-150`

Foundation entries, each whole, by identifier, with their ranges in the worktree as it stands now:

- `foundations/part_map.md:3-33` browser-view
- `foundations/decisions.md:13974-14055` D-482
- `foundations/decisions.md:59-230` D-04
- `foundations/decisions.md:3981-4068` D-207

#### Plan, section *Foundation entries*, the rows the *Read* names

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. (new) How does the game teach a new player? — with its *Relations* and *Verification*, its *Scope* `browser-view · simulation` (Choice C1), and the sentences of Settlements rows 1, 2, 7, 8, 9 and 11 | decision | projected entry of the definition carried in *Decisions in play*; To do 9; Settlements rows 1, 2, 7, 8, 9, 11 | Slices 1, 2, 4, 5–15 |

The foundation entries are written (commits f698edb4, 8cec8673): row 1 is D-482, with D-04 and D-207 changed beside it; rows 2 to 8 are the changes of the entries they name, D-42 beside D-40.

#### Plan, section *Choices*, the choices the section names

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| C6. A screen draws hints only through the tracker its controls carry as `hints`; the entries give it in the game, and the existing tests that build controls without one keep their screens without hints | hints drawn by every screen from the game state alone — every existing test of the run screen, the program panel and Mapy on a new game meets frames and „✕” it never asked for | a screen built without a tracker shows no hint; the walks and the tests of the entries guard it |
| C19. „Hint 7's second place begins when the player picks crafting, lighting or feeding the campfire — whatever its target — among the actions of an open window of a rule, on the screen of a map run or on Programy, while the hints have been brought back and hint 7 is not shown; a window opened on a rule that already holds one of them is no pick. Once begun, hint 7 stands in that window until the window closes — by „✕”, by Escape, by a deletion of its rule or by the question of D-173 — whatever action the player picks after; the window moving to another rule, and the player leaving the screen while the window stays open, end nothing.” | standing only while the action chosen is one of the three — To do 4 runs the moment „od chwili, gdy gracz wybierze … aż okno zamknie”; a window opened on such a rule counted as a pick — the passage names the pick | the tracker keeps the start of one moment in page memory |
| C18. „While a window of a rule stands in the column of the program, it lies over the stack of hints of that column: the parts of the frames under the window are hidden by it; the controls of a frame whose boxes lie under the window's box are out of the reach of the keyboard and the mouse while the window stands, and a frame takes nothing inside the window out of reach; a frame counts as having stood only while some part of its box lies outside the window's box, so a frame the window covered whole through its moment spends nothing; when the window closes the stack stands whole again.” | the stack over the window — „+ reguła” opens the window under the new first rule, right under the stack's place, at the very moment hint 8 begins (and hint 5 at the second rule), so the frames would cover the window's header with its „✕” and the cells the player is about to pick, and take them out of reach | while a rule is written, the lower part of a hint is hidden and its „✕” may be out of reach until the window closes; the stack is drawn under one more layer |

#### Task, To do (`.runs/task-cycles/samouczek/task.md:27-31`)

1. Gra pokazuje osiem podpowiedzi samouczka z tabeli w odpowiedzi na pytanie 1, każdą w jej miejscu, od początku do końca jej chwili i z jej treścią; podpowiedź 5 ma treść z odpowiedzi na pytanie 11: „Postać bierze pierwszą od góry regułę, której warunek jest spełniony i którą może teraz wykonać; grupę reguł pomija, gdy nie jest spełniony warunek grupy.” Podpowiedź mówi, co widać na ekranie i jak działa tam gra, a nie mówi, co postać ma robić ani jaką regułę napisać (pytanie 7). Kolumny chwil tabeli czyta się tak:
   - Koniec przejścia to minuta śmierci postaci albo ukończenia mapy albo zatrzymanie przejścia przez gracza (słownik, „map run”: „until a completion, the character's death or the player stopping it”; `mapRunEnded` w `src/browser/sim/run.ts`). Każda podpowiedź przejścia, także 3, 4, 6 i 7, kończy się najpóźniej wtedy, więc żadna nie stoi na odsłoniętym ekranie zakończonego przejścia — po śmierci z zimna ciało zostaje poniżej progu, a „Teraz” mówi „Mag zamarzł” (D-334).
   - Podpowiedź 1: dopóki drużyna jest pusta, sekcja „Kto idzie” nie ma listy „Program:”, tylko zdanie „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.” (D-51, D-329), więc podpowiedź nie stoi, a jej chwila zaczyna się przy pierwszym otwarciu karty mapy z postacią. Stoi jedna, przy liście „Program:” pierwszej postaci w kolejności D-54, na karcie dowolnej otwartej mapy, a kończy ją „Wejdź” dowolnej postaci na dowolnej mapie; „Puść w pętlę” stoi tylko przy mapie rozwiązanej (`src/browser/view/maps-screen.tsx`), więc przed pierwszym „Wejdź” nie wchodzi w grę.
   - Podpowiedź 5: dwie reguły liczy się w całej kopii, we wszystkich grupach, razem z regułą dopisaną przez grę (D-123). Stoi przy jedynej liście reguł pod „sprawdzane od góry” (`src/browser/view/rule-list.tsx`). Jej początek jest stanem, nie zdarzeniem: zaczyna ją także start przejścia, którego kopia ma już dwie reguły.
   - Podpowiedź 8: zmiana kopii to każda zmiana, po której kopia różni się od swojego programu — ta sama miara co linia „Niezapisane zmiany w kopii.” (D-171, `copyHasUnsavedChanges` w `src/browser/sim/programs.ts`); reguła dopisana przez grę zmianą nie jest (D-123). Koniec „Zapisz w programie” obejmuje każdy krok, po którym kopia znów nie różni się od programu: także „Porzuć zmiany”, „Zapisz jako nowy program” i przełączenie postaci na inny program. Podpowiedź nie stoi, gdy program kopii zniknął z listy, bo „Zapisz w programie” wtedy nie ma (D-168).

#### Task, To do (`.runs/task-cycles/samouczek/task.md:36-39`)

4. Menu „Konto” ma pozycję „Pokaż podpowiedzi od nowa”, która przywraca wszystkie podpowiedzi, także te, które gra już pokazała albo które gracz zamknął (pytanie 5; zmienia D-280). Pozycja jest zwykłym wspólnym przyciskiem, jak „Wyloguj” (styleguide, reguła paska menu i menu „Konto”), u każdego konta, i stoi po „Wyślij ponownie”, tuż nad „Wyloguj”, które zostaje ostatnie; odnośnik „Panel właściciela” zostaje po adresie (D-280). Menu rysuje osobny korzeń (`createMenuBar` w `src/browser/view/menu-bar.tsx`), więc przywrócenie dochodzi do niego od strony gry jako nowe wywołanie.
   - Po kliknięciu menu zostaje otwarte, a pod pozycją staje zdanie „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” w roli `text-secondary`, aż gracz menu zamknie; pozycja jest zawsze aktywna (pytanie 10; D-285 dostaje to zdanie).
   - Przywrócona podpowiedź wraca przy następnej swojej chwili, czytanej bez słowa „pierwszy” w kolumnie początku: 1 przy następnym otwarciu karty mapy, aż do następnego „Wejdź”; 2 w następnym przejściu; 4 przy następnym pasku odkrycia; 3, 5, 6 i 8 przy swoim stanie (kopia bez reguły, dwie reguły, marznięcie, zmiana kopii); podpowiedź, której chwila trwa w chwili przywrócenia, staje od razu (pytanie 8). Gdy na otwartych mapach nie zostało nic do odkrycia, podpowiedź 4 nie wraca — słaby punkt przyjęty z tą drogą.
   - Pasek odkrycia, który nazywa ognisko, gra pokazuje raz na grę (D-121), więc podpowiedź 7 po przywróceniu staje też w drugim miejscu: w oknie reguły, od chwili, gdy gracz wybierze w nim czynność wytwarzania, zapalania albo zasilania ogniska — jakkolwiek nazywa się jej cel — aż okno zamknie; tam panel reguły podaje ceny, do których podpowiedź odsyła (D-363). Okno reguły stoi przy programie kopii w przejściu i przy programie na ekranie Programy (D-288, `program-panel.tsx` na obu ekranach), a odpowiedź nie zawęża miejsca, więc drugie miejsce działa na obu. Przed przywróceniem drugie miejsce nie działa. Po przywróceniu podpowiedź 7 staje tam, gdzie jej chwila przyjdzie pierwsza — przy pasku odkrycia ogniska albo w oknie reguły — i pokazana w jednym miejscu liczy się jako pokazana (punkt 3), więc w drugim już nie staje.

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

## Notes of the orchestrator

- The tracker of slice 8 is `createHintTracker` of `src/browser/view/hint-tracker.ts`; read it for its members. `standing(facts)` gives `{ id, place }`; a screen calls `closed`, `ended`, `began` and `sent` from event handlers, never while it draws. It holds one moment of a window for each hint, not one for each window.
- The shared control `src/browser/view/controls/react-hint.tsx` was changed by slice 10; read it for what it does with `over`, with the reach and with the focus.
- Slice 10's tests of the screen of a map run (`tests/view/hints-run-screen.test.mjs`) show how a screen takes the tracker among its controls.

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
