# Handoff: executor of slice 12, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the executor of slice 12 of the plan: you make that slice and nothing else, and commit it on the branch by path.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the slice's base is `ffd174d8d4ea6495b66c5e12d0e36556690f4750` (the head now).
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "a slice, or the retry of a slice". Read a file it names only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` — the passages your slice needs are copied below; read more of it only where you need it, and name the reach.
- Plan: `.runs/task-cycles/samouczek/plan.md` — your section is copied below. Spec: none.
- Report: `.runs/task-cycles/samouczek/reports/executor-12-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-12/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- Run only the focused checks your section names and others you need as focused test files. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The worktree has its `node_modules` and its `.the-way`.

## Your section of the plan, word for word

### Slice 12 — The program panel shows hints 4, 5, 7 and 8, and the window of a rule hint 7 after the hints come back

- **Goal:** `src/browser/view/program-panel-acts.ts` gives the program panel the store's tracker as `hints` among its controls, on the screen of a map run and on Programy alike; `src/browser/view/program-panel.tsx` draws, with `ReactHints` of Slice 6, from `standing` of the tracker, the stack of hints 4, 7, 8 and 5 at the place Choice C12 gives — right under the heading of the copy and its line „Niezapisane zmiany w kopii.” with its buttons, before „sprawdzane od góry” — and `src/browser/view/rule-window.tsx` draws hint 7 in its second place, right under the window's header and the sentence of D-302, telling the tracker `began` at the player's pick of one of the three actions and `ended` when the window closes, as Choice C19 gives word for word: „Hint 7's second place begins when the player picks crafting, lighting or feeding the campfire — whatever its target — among the actions of an open window of a rule, on the screen of a map run or on Programy, while the hints have been brought back and hint 7 is not shown; a window opened on a rule that already holds one of them is no pick. Once begun, hint 7 stands in that window until the window closes — by „✕”, by Escape, by a deletion of its rule or by the question of D-173 — whatever action the player picks after; the window moving to another rule, and the player leaving the screen while the window stays open, end nothing.” The program panel gives the stack's `ReactHints` the open window of a rule as `over`, as Choice C18 gives word for word: „While a window of a rule stands in the column of the program, it lies over the stack of hints of that column: the parts of the frames under the window are hidden by it; the controls of a frame whose boxes lie under the window's box are out of the reach of the keyboard and the mouse while the window stands, and a frame takes nothing inside the window out of reach; a frame counts as having stood only while some part of its box lies outside the window's box, so a frame the window covered whole through its moment spends nothing; when the window closes the stack stands whole again.” As Slice 11's tests ask. `RuleListView` of `src/browser/view/rule-list.tsx` stands at 198 lines of 200, so nothing is added to it; `ProgramPanelView` stands at 159 and its file at 692 of 800. Walk the change in both layouts with the loop2-play skill: 4 at the first discovery, 7 at the band of the first stick, 8 at the first edit of the copy, 5 at its second rule, the stack of two or more, the window of a rule opened by „+ reguła” over the stack with its fields reachable and the frames' „✕” under it not, and 7 in the window of a rule on both screens from a game state composed with `hints.restored` true and hint 7 not shown, standing on after another action is picked and gone at „✕”. On the screen of a map run, call the tracker’s `ended` for hint 7 begun in the window when the map run ends (To do 1), as Slice 11’s tests ask; the tracker holds one moment of a window for each hint and not one for each window, so a panel ends it only for the window whose pick began it. The commit `c7f379ed` of Slice 6, which only reformats, is not named in `.git-blame-ignore-revs`: name it there, as „Reformatting commits” of `guidelines/coding.md` gives.
- **Change:** `src/browser/view/program-panel-acts.ts` · `src/browser/view/program-panel.tsx` · `src/browser/view/rule-window.tsx` · `.git-blame-ignore-revs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/samouczek/task.md:27-31` To do · `.runs/task-cycles/samouczek/task.md:36-39` To do · `.runs/task-cycles/samouczek/task.md:42-42` To do · Foundation entries, row 1 · `foundations/decisions.md:10043-10176` D-288 · `foundations/invariants.md:1428-1436` function-and-file-size · `foundations/part_map.md:3-32` browser-view
- **Model:** same — two places of one hint and a stack in a panel shared by two screens
- **Risk:** none
- **Checks:** `npm test -- tests/view/hints-program-panel.test.mjs` · `npm test -- tests/view/program-panel.test.mjs` · `npm test -- tests/view/rule-window.test.mjs` · `npm test -- tests/view/program-list.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 6 · Slice 8 · Slice 10 · Slice 11

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Podpowiedź mówi, co widać na ekranie i jak działa tam gra — co grzeje, co zużywa ognisko, który przycisk co robi — a nie mówi, co postać ma robić ani jaką regułę napisać.

## What the section's *Read* names

Guideline files, each whole, and other files and ranges (where an earlier slice changed a file, find the range again by what stands in it):

- `guidelines/styleguide-browser-view.md`
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `src/browser/AGENTS.md`
- `.claude/skills/loop2-play/SKILL.md`

Foundation entries, each whole, by identifier, with their ranges in the worktree as it stands now:

- `foundations/decisions.md:10097-10231` D-288
- `foundations/invariants.md:1428-1437` function-and-file-size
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
| C12. The places: „1 — above the list „Program:” of the first character of „Kto idzie”, over the character's name and its lines, so that „Wejdź” stays uncovered; 2 — right under the header of the screen of a map run, over the top of the world; 3 — right under „Teraz”, over „Potem” and the body row; 6 — right under the four cells of the body row, or under the explanation of a value while one stands open, over the backpack and the lines below; 4 and 7 (at the band), 8 and 5 — in one stack in the column of the program, right under the heading of the copy and its line „Niezapisane zmiany w kopii.” with its buttons, before „sprawdzane od góry”, over the list of rules, in the order 4, 7, 8, 5; 7 in its second place — in the window of a rule, right under its header and the sentence of D-302, over its fields.” | every hint under its element alone — 1 would cover „Wejdź”, 6 the open explanation, and 4, 7, 8 and 5 would lie one over another at the top of the program; 4 and 7 right under the band — they would cover „Zapisz w programie”, which hint 8 points to; 7 in the window under its action — the place lies in `RulePanelView`, 184 lines of 200 | the place of a frame in its component |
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

#### Task, To do (`.runs/task-cycles/samouczek/task.md:42-42`)

7. Podpowiedzi, powód z punktu 5 i objaśnienie zdrowia stoją w obu układach (D-396): w układzie telefonu przy obszarze strony 360 px nie przewijają niczego w bok, ramka podpowiedzi mieści się w szerokości ekranu, także w oknie reguły, które w tym układzie zajmuje szerokość ekranu (D-288), i żaden ich tekst nie wychodzi poza ramkę, a każda ich kontrolka, „✕” podpowiedzi i komórka zdrowia też, ma cel dotyku co najmniej 48 × 48 px.

## Notes of the orchestrator

- The tracker of slice 8 is `createHintTracker` of `src/browser/view/hint-tracker.ts`; read it for its members. A screen calls `closed`, `ended`, `began` and `sent` from event handlers, never while it draws. It holds one moment of a window for each hint, not one for each window.
- The shared control `src/browser/view/controls/react-hint.tsx` was changed by slice 10; read it for what it does with `over`, with the reach and with the focus.
- Slice 11's tests (`tests/view/hints-program-panel.test.mjs`) pick „Zapal — ognisko” only: walk the picks of „Wytwórz — ognisko” and of „Zasil” with a target too, and a screen left with a window of hint 7 open and found again — the plan reads the windows as surviving that, and nobody has checked it.
- The walk runs the game on this computer and in a real browser as `.claude/skills/loop2-play/SKILL.md` gives; end the local start and remove the browser's files when done.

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
