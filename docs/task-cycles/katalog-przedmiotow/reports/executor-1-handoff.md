# Handoff — executor of slice 1 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `81bfa931451473bd471c0f53380ba04976f41a5a`; the head now: `c8bbbed1c3ede71cd0f903b50bdb4911f520cfd7`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 1 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 1 — „Zjedz”, „Zasil” and „Zapal” become verbs with a target

- **Goal:** The three actions keep their kinds `eat`, `feedCampfire` and `lightItem` and become verbs with a target (Choice C1): their labels are „Zjedz”, „Zasil” and „Zapal”, each action carries `item`, and their targets are the items whose row holds `food`, `fuel` and `lightable`, three new values of `TargetProperty`; „Zapal — ognisko” (`lightCampfire`) stays a kind of its own, as „Idź — ognisko” stands beside „Idź”. The program check accepts each of the three only with a target of its property; the end of each uses one piece of its target, not the first item the data marks for the use; the target is held in the backpack or the action is not carried out. The price comes from the target, as for „Wytwórz” and „Opatrz” (Choice C2): no price at the verb, the price of each target beside it, such as „Jagoda (1 jagoda)”, and at the chosen action „Zjedz — Jagoda (1 jagoda)”, „Zasil — Patyk (1 patyk)”, „Zapal — Patyk (1 patyk, 10 energii natury)”. The refusals read (Choice C3): „Zasil — {rzecz}” where no campfire burns on the tile „tu nie płonie ognisko”, short of its target „brakuje 1 × {rzecz}”; „Zapal — {rzecz}” on a tile not revealed „kafelek nieodkryty”, short of its target „brakuje 1 × {rzecz}”; „Zjedz — {rzecz}” short of its target „brakuje 1 × {rzecz}”; a reason about the state of things stands before „brakuje …”, the lack of nature energy after them as D-310 orders. This makes true D-380, D-310 and D-363 as Foundation entries row 2 changed them, and the names of rows 5 and 7. `FORMER_ACTION_ITEMS` in `src/browser/sim/data/items.ts` gains `eat: "berry"`, `feedCampfire: "stick"` and `lightItem: "stick"`, which Slice 2's reader reads. Start from the cases of `tests/sim/rule-signs.test.mjs` for the three refusals, written first. This slice leaves failing, each until the slice named: `tests/sim/saved-game.test.mjs`, `tests/sim/saved-game-suppression.test.mjs` and `tests/sim/previous-programs.test.mjs` until Slice 2; `tests/sim/campfire.test.mjs`, `tests/sim/skills.test.mjs`, `tests/sim/repertoire.test.mjs`, `tests/sim/discovery.test.mjs`, `tests/sim/gear-state.test.mjs`, `tests/sim/gear-combat.test.mjs`, `tests/sim/body.test.mjs`, `tests/sim/acceptance.test.mjs` and `tests/sim/suppression.test.mjs` until Slice 3; `tests/sim/loop.test.mjs`, `tests/sim/trip.test.mjs`, `tests/sim/run-record.test.mjs`, `tests/sim/judging.test.mjs`, `tests/sim/judging-record.test.mjs`, `tests/sim/content-revision.test.mjs`, `tests/sim/craft-and-tend.test.mjs`, `tests/sim/reference-programs.mjs` (and the tests of `tests/balance/` that read it, `tests/balance/agreement.test.mjs` and `tests/balance/engine.test.mjs` among them) until Slice 4; `tests/invariants/test_simulation_inputs.py`, `tests/invariants/test_program_closed_lists.py`, `tests/invariants/test_minute_span_split.py`, `tests/invariants/test_map_run_repeatability.py`, `tests/invariants/test_simulation_randomness.py`, `tests/invariants/test_program_rule_pick.py`, `tests/sim/spells-data.test.mjs`, `tests/sim/spells-actions.test.mjs` and `tests/sim/gear-wear.test.mjs` until Slice 5; `tests/view/scene.test.mjs`, `tests/view/chronicle-entries.test.mjs`, `tests/view/tile-list.test.mjs` and `tests/view/status-row.test.mjs` until Slice 6; `tests/view/program-editor.test.mjs`, `tests/view/terrain-picture.test.mjs`, `tests/view/suppressed-pick.test.mjs` and `tests/view/rule-signs.test.mjs` until Slice 7; `tests/view/rule-editor.test.mjs`, `tests/view/gear-editor.test.mjs` and `tests/view/end-window-lines.test.mjs` until Slice 8; `tests/view/scene-picture.test.mjs` and `tests/view/tabs-area.test.mjs` until Slice 9; `tests/view/chronicle.test.mjs` and `tests/view/icons.test.mjs` until Slice 10; `tests/view/pressure-pick.test.mjs`, `tests/view/repair-pick.test.mjs`, `tests/view/spells-pick.test.mjs` and `tests/view/scene-otulina.test.mjs` until Slice 11. A file of that list that does not fail after this slice is reported as such.
- **Change:** `src/browser/sim/data/actions.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/types.ts` · `src/browser/sim/program.ts` · `src/browser/sim/programs.ts` · `src/browser/sim/run.ts` · `tests/sim/rule-signs.test.mjs` · `tests/sim/action-targets.test.mjs` · `tests/sim/pressure.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:44-44` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:161-163` Context · `.runs/task-cycles/katalog-przedmiotow/task.md:188-211` Obecne decyzje, które zadanie zmienia · Foundation entries, row 2 · Foundation entries, row 5 · Foundation entries, row 7 · `foundations/decisions.md:8689-8710` D-443 · `foundations/decisions.md:8666-8688` D-380 · `foundations/decisions.md:10623-10667` D-310 · `foundations/decisions.md:10695-10711` D-363 · `foundations/invariants.md:364-374` program-closed-lists · `foundations/invariants.md:248-263` program-rule-pick · `foundations/invariants.md:1228-1237` rule-state-from-pick · `foundations/invariants.md:1338-1347` simulation-type-check · `foundations/invariants.md:1428-1437` function-and-file-size · `foundations/part_map.md:34-65` simulation · `tests/sim/rule-signs.test.mjs:1-120` · `tests/sim/rule-signs.test.mjs:180-280` · `tests/sim/rule-signs.test.mjs:380-400`
- **Model:** same — it rewrites three verbs across the program check, the refusals, the prices and the landing of actions at once
- **Risk:** none
- **Checks:** `npm test -- tests/sim/rule-signs.test.mjs` · `npm test -- tests/sim/action-targets.test.mjs` · `npm test -- tests/sim/pressure.test.mjs` · `npm test -- tests/sim/actions.test.mjs` · `npm test -- tests/sim/program.test.mjs` · `npm test -- tests/invariants/test_simulation_type_check.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Noszona odzież spowalnia wychładzanie ciała.
- row 5 — Wytwarzanie i używanie przedmiotu rozwija istniejące drzewo jego rodzaju — jedzenie „Jedzenie”, leczenie „Opatrywanie małych ran”, broń „Walka bronią jednoręczną”, opał „Wytwarzanie ogniska”, wytwarzanie broni, narzędzi i odzieży „Wytwarzanie prostych narzędzi” — a katalog nie wnosi nowego drzewa.
- row 7 — Czytnik programów z poprzedniego zapisu przekłada dawny rodzaj czynności, który zmiana gry przepisała na czasownik z celem, na ten czasownik z tym samym przedmiotem jako celem — w tym zadaniu „Zjedz — jagoda” na „Zjedz — Jagoda”, „Zasil — ognisko” na „Zasil — Patyk”, „Zapal — patyk” na „Zapal — Patyk” — zanim sprawdzi program sprawdzeniem edytora.

Where the section above writes "Foundation entries row N" or "Foundation entries, rows N", it means the plan's table below, not the rows of *Settlements to record* listed here, which stand because the row check asks for every row number. Only "Settlements row N" names a row listed here.

## The rows of the plan's *Foundation entries* your slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 2. D-380, D-310, D-363 — „Zjedz”, „Zasil” and „Zapal” with a target: their refusals in the words of Choice C3 (in place of „brak opału: patyk” and the former labels, also in D-310's examples and *Verification*) and their price from the target as Choice C2 gives it (in place of the clause of D-363 that names the first item the data marks for a use, and its *Verification* „1 jagoda” for eating, the first food of the data) | decision (changed) | *Decisions in play* (task 198, 199); task point 5; Choices C1, C2, C3 | Slice 1 |
  - written as: D-380, D-310, D-363
| 5. D-121, D-63, D-72, D-128 — the rewritten actions named as the game writes them: „Zapal” and „Zasil” with a target in D-121 and its *Verification*; in D-63 „Zapal — {rzecz}” lighting every thing to light with Płomyk, its price the piece of its target and nature energy; in D-72 the same for every thing to light, a sentence added where the sentence of today stays true; „Zasil” in D-128's *Verification* | decision (changed) | *Decisions in play* (task 195–197, 203); Choice C1 | Slices 1, 3 |
  - written as: D-121, D-63, D-72, D-128
| 7. D-455, D-145 (*Rejected*), D-175 (*Verification*), D-177 (*Verification*), D-192 (*Verification*), D-340 (first paragraph) — the rewritten actions named as the game writes them, „Zjedz — Jagoda”, „Zasil”, „Zapal” with a target | decision (changed) | *Decisions in play* (task 201, 204–207, 210); Choice C1 | Slice 1 |
  - written as: D-455, D-145, D-175, D-177, D-192, D-340

## Passages of the task your *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:44-44` To do

5. Trzy dawne czynności — „Zjedz — jagoda”, „Zasil — ognisko” i „Zapal — patyk” — stają się czasownikami z celem, którego cele wynikają z właściwości przedmiotów w danych gry (D-443): jedzenia, opału i rzeczy do zapalenia, tak że każde nowe jedzenie, opał i rzecz do zapalenia jest celem samą zmianą danych; razem z nimi zmieniają się decyzje, które je nazywają (*Decisions in play*). „Szybki posiłek” i „Szybka ręka” działają na przepisaną czynność z każdym jej celem (pytanie Q4). „Zapal — ognisko” zostaje osobnym rodzajem, bo ognisko nie jest przedmiotem (`src/browser/sim/data/campfire.ts`: „The campfire is no item of the backpack.”), tak jak „Idź — ognisko” obok „Idź — {rzecz}”. Cel pisze się tak, jak wybór celu pisze go dziś, wielką literą (`src/browser/view/item-target-pick.ts`, `targetName`), np. „Zjedz — Jagoda”, „Zasil — Szczapa”. Odmowa przepisanej czynności idzie za wzorem czasownika z celem z D-380: powód stanu przed brakiem („tu nie płonie ognisko”), a brak celu w plecaku — „brakuje 1 × {rzecz}” zamiast „brak opału: patyk”. Skutki „Oszczędnego dorzucania” i „Mocniejszego zwoju” działają już na każdy opał i każdy przedmiot leczący (`src/browser/sim/run.ts`, dorzucanie; `src/browser/sim/skills.ts`, `healingOf`), ale ich opisy nazywają patyk i opatrunek — „Dłuższe palenie po dorzuceniu patyka” z podglądem od 20 minut patyka i „Opatrunek leczy więcej.” (`src/browser/sim/data/skills.ts`) — więc cykl poprawia te opisy i podgląd tak, żeby mówiły prawdę przy szczapach i okładzie. Zestaw zwykłych czynności się zmienia, więc wersja zapisanego stanu gry rośnie (`guidelines/coding-saved-game.md`; D-206), a programy wzorcowe przyrządu balansu (`tests/sim/reference-programs.mjs`) i programy testów cykl przepisuje na nowe czynności w kodzie. Wciąganie programów z poprzedniego zapisu (D-401) przekłada dawną czynność na nową z tym samym przedmiotem jako celem — „Zjedz — jagoda” na „Zjedz — Jagoda”, „Zasil — ognisko” na „Zasil — Patyk”, „Zapal — patyk” na „Zapal — Patyk” — i dopiero potem sprawdza program sprawdzeniem edytora, jak dziś (pytanie Q9): tabelę przekładu w czytniku programów (`src/browser/sim/previous-programs.ts`) wnosi zadanie 9 z wierszem „Uderz — patyk”, a to zadanie dopisuje do niej swoje trzy wiersze, z testami; zmieniają się D-401 i zdanie sprawdzenia D-443 (*Decisions in play*).

### `.runs/task-cycles/katalog-przedmiotow/task.md:161-163` Context

- Czynności zrobione przed wpisem o czasowniku z celem zostają osobnymi rodzajami, „until a change rewrites it” (D-443): dziś to między innymi „Zjedz — jagoda”, „Zasil — ognisko” i „Zapal — patyk” (`src/browser/sim/data/actions.ts`, `ACTIONS`); przedmioty mają już w danych właściwości jedzenia (`food`), opału (`fuel`) i rzeczy do zapalenia (`lightable`) (`src/browser/sim/data/items.ts`, `ItemDef`; loop2 71cb1f1c).
- Gałęzie liczbowe wymieniają dawne czynności po nazwie: „Szybki posiłek” skraca „Zjedz — jagoda”, „Szybka ręka” — „Zapal — ognisko” i „Zapal — patyk”, „Zgrabna konstrukcja” — wytworzenie ogniska (`src/browser/sim/data/skills.ts`, `BRANCHES`; loop2 71cb1f1c).
- Cena czynności, która bierze sztukę jakiegoś użytku — opału, jedzenia, rzeczy do zapalenia — nazywa dziś pierwszy przedmiot, który dane oznaczają do tego użytku, co D-363 nazywa dokładnym, „while the data marks one item for each use”; z nowym jedzeniem, opałem i rzeczą do zapalenia tak już nie jest.

### `.runs/task-cycles/katalog-przedmiotow/task.md:188-211` Obecne decyzje, które zadanie zmienia

### Obecne decyzje, które zadanie zmienia

Każdą zmianę niesie droga, którą Mariusz wybrał (pytania Q1, Q4, Q8 i Q9), i ona jest zgodą na zmianę; cykl zapisuje ją razem z kodem.

- D-58: „A character's body cools in each game minute outside combat by more, the further the game map's ambient temperature lies below the body's starting temperature, and the ambient temperature stands in the game map's data.” — zmiana: noszona odzież spowalnia wychładzanie ciała (pytanie Q1, droga b w c: „noszone wyposażenie zmienia wychładzanie (dziś D-58: ciało stygnie zależnie tylko od powietrza mapy)”).
- D-144, pierwszy akapit: „[…] „Odskocz”, which sets one pending reduction of a base 5 damage increased by its bought branch ranks for the next damaging enemy strike. […] The wolf has 24 health and a strike of 7 damage […]” — zmiana: tarcza w drugiej ręce zmniejsza obrażenia od ciosu stworzenia (pytanie Q1, droga b w c: „obrażenia w walce”). Zdanie o „Uderz — patyk” zmienia już zadanie 9 (pytanie K Q4).
- D-443: „An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data. An action made before this rule keeps a kind of its own until a change rewrites it.” — zmiana: zadanie przepisuje „Zjedz — jagoda”, „Zasil — ognisko” i „Zapal — patyk” na czasowniki z celem (pytanie Q1, koszt drogi a w c). *Verification*, fragment: „a program of every kind of action of today, as a previous save of version 9 holds it, read and appended with exactly its content, each such kind of action, „Idź — ognisko” and „Zjedz — jagoda” among them, keeping the kind it has” — zmiana: „Zjedz — jagoda” przestaje być rodzajem dzisiejszym, a program z poprzedniego zapisu, który ma „Zjedz — jagoda”, „Zasil — ognisko” albo „Zapal — patyk”, jest wczytany z tą czynnością przełożoną na czasownik z tym samym przedmiotem jako celem (pytanie Q9).
- D-121, fragmenty: „The first gathered stick brings „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal — patyk” and the campfire, […] the first finished „Zapal”, of a campfire or of a stick, brings „Zasil — ognisko” and the condition „Energia natury poniżej”, and the first gathered berry brings „Zjedz — jagoda” and the condition „Sytość poniżej” […]” — zmiana: nazwy przepisanych czynności.
- D-63: „A mage lights a campfire and a stick with the spell Płomyk: the actions „Zapal — ognisko” and „Zapal — patyk”, ordinary actions of the character carried out outside combat, whose price is the sticks they use and nature energy. […]” — zmiana: „Zapal — patyk” staje się czynnością z celem, której celami są rzeczy do zapalenia.
- D-72: „A character crafts a campfire and lights a stick on a revealed tile, as it gathers; on a tile not yet revealed, the program passes over a program rule that crafts a campfire or lights a stick.” — zmiana: to samo dla każdej rzeczy do zapalenia.
- D-380, pierwszy akapit, fragmenty: „„Zasil — ognisko” where none burns, „tu nie płonie ognisko”, and with no fuel in the backpack, „brak opału: patyk”. „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal — patyk”, „Zjedz — jagoda” and „Uderz — patyk” short of a thing in the backpack, „brakuje {ile} × {rzecz}” […]” — zmiana: słowa odmowy przepisanych czynności.
- D-363, pierwszy akapit, fragment: „an action that takes a piece of a use — fuel, food or a thing to light — names the first item the data marks for that use, as the reason of its rule does (D-310)” — zmiana: z kilkoma przedmiotami jednego użytku zdanie przestaje być dokładne; cenę przepisanej czynności podaje jej cel.
- D-290: „The pick of the rule panel sets the actions in five named groups: […] Ogień — „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal — patyk”, „Zasil — ognisko”; Żywność i walka — „Zjedz — jagoda”, „Opatrz”, „Uderz — patyk”, „Kopnij”, „Odskocz”, „Ucisk”, „Załóż”; and Wytwarzanie — „Wytwórz”. […]” — zmiana: nazwy przepisanych czynności w grupach.
- D-340, pierwszy akapit, fragment: „such as „Zbierz — Patyk”, „Idź — Jagoda”, „Eksploruj” or „Zjedz — jagoda”” — zmiana: przykład przepisanej czynności. Drugi akapit: „The refill of an empty slot of the gear (D-457) gives one entry of its own, „Bierze patyk z plecaka do ręki” for the main hand, with no name of an actor, at the game minute the turns of its encounter resolve.” — zmiana: łup pobitej napaści i to, co z niego przepadło, dają wpis własny, tak jak uzupełnienie (pytanie Q8).
- D-379, fragmenty: „„Szybka ręka” −1 minute of lighting, prices 1 · 1 · 1; […] „Szybki posiłek” −1 minute of eating, prices 1 · 1 · 1.” — zmiana: obie gałęzie działają na przepisaną czynność z każdym celem (pytanie Q4); drzewo „Wytwarzanie prostych narzędzi” dokłada zadanie 9. Dalsze fragmenty: „„Oszczędne dorzucanie” +5 minutes of burning from a piece fed to a campfire” — bez zmiany, działa na każdy opał; „„Mocniejszy zwój” +5 health from a bandage” — zmiana: z każdego przedmiotu leczącego, okładu też, jak już liczy kod (`src/browser/sim/skills.ts`, `healingOf`).
- D-128, *Verification*, fragment: „the simulation reading what reveals „Zasil — ognisko” from the field of its entry in the data of the actions” — zmiana: nazwa przepisanej czynności; łup dostaje rodzaj zdarzenia odsłaniającego, którego symulacja dziś nie obsługuje (punkt 3).
- D-145, *Rejected*, fragment: „as „Zjedz — jagoda” uses up a berry at full satiety” — zmiana: nazwa przepisanej czynności w przykładzie.
- D-175, *Verification*, fragmenty: „whose characters carry out no „Zapal — ognisko” and no „Zapal — patyk” and pay nothing for them”; „a character without nature energy carrying out „Zapal — patyk”” — zmiana: nazwa przepisanej czynności; zapalenie każdej rzeczy do zapalenia, pochodni też, jest czarem Płomyk za energię natury (D-63).
- D-177: „with less, the program passes over a program rule with „Zapal — ognisko” or „Zapal — patyk” and picks a later one” — zmiana: nazwa przepisanej czynności, z każdym jej celem.
- D-192, *Verification*, fragment: „a number that acts only in eating held at the archetype or at the action „Zjedz”” — zmiana: nazwa przepisanej czynności.
- D-310, *Verification*, fragmenty: „„Zapal — patyk” on a revealed tile with no stick and too little nature energy reading „brakuje 1 × patyk””; „„brak energii natury: 7 z 10” beside „Zapal — patyk”” — zmiana: nazwa przepisanej czynności.
- D-318: „with „Wytwórz — ognisko”, „Zapal — ognisko” and „Zasil — ognisko” to the place of the campfire, […] Where its action leads nowhere — „Zbierz” and „Obchód” with fibre as the target, „Zapal — patyk”, „Zjedz — jagoda”, „Wytwórz” and „Opatrz” with an item as the target, and a fight — the mage stays where it stands.” — zmiana: „Zasil” z każdym opałem prowadzi do ogniska, „Zapal” i „Zjedz” z przedmiotem jako celem zostawiają maga, gdzie stoi; „Zbierz” i „Obchód” z grzybami albo ziołami — tak jak z włóknem, mag zostaje, gdzie stoi.
- D-455: „is taken by none of the actions that take pieces from the backpack — „Zasil — ognisko”, „Zapal — patyk”, „Wytwórz — ognisko”, „Wytwórz”, „Zjedz — jagoda” and „Opatrz”” — zmiana: nazwy przepisanych czynności.
- D-401, pierwszy akapit, fragment: „accepts the program of an item only through the check the program editor uses, skips every other item and goes on” — zmiana: czytnik przekłada dawny rodzaj czynności, który zmiana gry przepisała na czasownik z celem, na ten czasownik z tym samym przedmiotem jako celem, zanim sprawdzi program; tabelę przekładu wnosi zadanie 9 z „Uderz — patyk”, a to zadanie dopisuje „Zjedz — jagoda”, „Zasil — ognisko” i „Zapal — patyk” (pytanie Q9). Bez zmiany zostają: *Rationale*, „a program is the player's work, and a raising of the version should cost the player the shape of the game, not the programs”, któremu przekład służy, i *Rejected*, „a lenient load of a saved game state of an older version — a migration by another name, which D-213 refuses” — przekład czyta tylko programy, nie stan gry.

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- D-443: `foundations/decisions.md:8831-8857`
- D-380: `foundations/decisions.md:8808-8829`
- D-310: `foundations/decisions.md:10780-10824`
- D-363: `foundations/decisions.md:10853-10868`
- program-closed-lists: `foundations/invariants.md:364-373`
- program-rule-pick: `foundations/invariants.md:248-262`
- rule-state-from-pick: `foundations/invariants.md:1228-1236`
- simulation-type-check: `foundations/invariants.md:1338-1346`
- function-and-file-size: `foundations/invariants.md:1428-1436`
- simulation: `foundations/part_map.md:34-65`

Files:

- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-simulation-module.md` (whole)
- `guidelines/coding-content-data.md` (whole)
- `tests/sim/rule-signs.test.mjs:1-120`
- `tests/sim/rule-signs.test.mjs:180-280`
- `tests/sim/rule-signs.test.mjs:380-400`

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-1/` of the worktree. The rule, word for word:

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

## Report

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-1-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
