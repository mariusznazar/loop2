# Handoff — executor of Slice 5 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base 69be2447edae5e8107ae8f2495f92b4999908a98. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-5/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-5-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- Put no file into the session's scratch directory or the system's temporary directory, logs of checks included.
- Do not run every test file of a directory one by one either: that is a stage of the gate, which the orchestrator holds back; run the tests your *Checks* name and those your change plausibly reaches.
- A guideline file your *Read* names is read whole, in parts where it is over a read's cap.
- Your report holds these sections by these names: **Own-work check** (a section of its own, made as section 3 of `change/SKILL.md` gives, before you return; a report without it comes back to you), **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (each `none` where nothing), and each check with its command and exit code.
- `foundation_check.py` quotations left to slices: D-456 to Slices 5 and 7; D-64 and D-187 to Slice 5; D-188 to Slices 5, 21b, 21c and 28; D-439 to Slices 5 and 8; D-468 to Slice 11; D-438 to Slice 13. The listed line of `trip-transfer` is no error.

## Working copies (copied word for word)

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

## Your section of the plan (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

### Slice 5 — Tests of the slot „Plecy”, its item and the backpack's height

- **Goal:** Tests written first, failing until Slice 6, of what rows 6 to 11, 14 and 23 of Foundation entries settle, each naming the fault it catches:
  - `tests/sim/traits.test.mjs`: the backpack's cap at the carrying capacity with nothing on „Plecy” and raised by the raise of the item worn on „Plecy”, the item in the backpack raising nothing; the raise read as a number of the item's row is no requirement of the game (it is tuned in Slice 15), so no test pins the value 5;
  - `tests/sim/data.test.mjs`: nine slots, the ninth `back` of the place „Plecy”, last (Choice C10: „the item of „Plecy” is the last row of the items' data, after the toporek; the action `drop` stands right after `patrol` in the actions' data; the place and the slot `back` stand after the pockets”); the item `hideCarrier` „nosidło ze skóry” (plural „nosidła ze skóry”, „nosideł ze skóry”) counted, fitting „Plecy” alone, made by „Wytwórz” from 2 wolf's skins and 1 rope in 20 game minutes, revealed by the first beaten attack of a wolf, its making growing „Wytwarzanie prostych narzędzi” (Choice C9), holding no wear (row 10);
  - `tests/sim/gear-state.test.mjs`: the nine slots in their order, each of one place; its quotation of D-456 „The gear has eight slots…” brought to the words of row 8; its case on data with no item fitting the worn places naming the back among them, its slot taking none;
  - `tests/sim/unfitted-fixture.mjs`: `WORN_PLACES` holds `back` beside the second hand, the head, the torso and the legs, its comment saying so (Choice C29: „the fixture's worn places, on which the tests lay data with no item fitting, hold the back too, so that those data keep the main hand and the pocket alone”); with it the cases of `tests/view/gear-rule-panel.test.mjs` and the second case of `tests/view/gear-editor.test.mjs`, which pick „Puste” on such data, keep their two cells „Ręka główna” and „Kieszeń” once the item fits „Plecy”;
  - `tests/sim/gear-condition.test.mjs`: its list `GEAR_PLACES` of the places the check takes holds `back` after `pocket` (row 27, D-459: the targets are the places some item fits), its case on data with no item fitting the worn places refusing the back too; every hand-built gear of the file holds the slot `back` and every comment counting the slots counts nine;
  - `tests/sim/trip.test.mjs`: what a send takes in and what a completion brings out bounded by the height with the item worn (row 23, the invariant trip-transfer), its quotation of D-187 brought to the words of row 7;
  - `tests/sim/loot.test.mjs`: the loot of a beaten attack bounded by the height, its quotations of D-64 brought to the words of row 6;
  - `tests/sim/judging.test.mjs`: a judging packs its trip plan up to the height of the judged character;
  - `tests/invariants/test_content_identifiers.py`: the item `hideCarrier`, „nosidło ze skóry”, among its entries.
  Identifiers and names as Choice C1 gives them: the place and slot `back` named „Plecy”, the item `hideCarrier` „nosidło ze skóry”; the raise stands in the item's row as `carries: { pieces: <n> }` (Choice C8: „the item of „Plecy” is counted, and its raise is a number of its row, `carries: { pieces }`”).
  After the foundation step (row 29 of Foundation entries): the quotations of D-188 in `tests/sim/trip.test.mjs` (about lines 281 and 282) and of D-439 in `tests/sim/judging.test.mjs` (about line 269) are brought to the words of row 29.
- **Change:** `tests/sim/traits.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/gear-state.test.mjs` · `tests/sim/unfitted-fixture.mjs` · `tests/sim/gear-condition.test.mjs` · `tests/sim/trip.test.mjs` · `tests/sim/loot.test.mjs` · `tests/sim/judging.test.mjs` · `tests/invariants/test_content_identifiers.py`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `.runs/task-cycles/sciany-drabiny/task.md:28-29` To do · `.runs/task-cycles/sciany-drabiny/task.md:74-87` Questions to settle · `.runs/task-cycles/sciany-drabiny/task.md:127-134` Questions to settle · Foundation entries, rows 6 to 11, 14, 23 and 24 · `foundations/decisions.md:6891-6915` D-64 · `foundations/decisions.md:9476-9500` D-187 · `foundations/decisions.md:13673-13693` D-456 · `foundations/decisions.md:13656-13672` D-455 · `foundations/decisions.md:13818-13873` D-481 · `foundations/decisions.md:8023-8056` D-479 · `foundations/decisions.md:13878-13894` D-469 · `foundations/decisions.md:13728-13742` D-459 · `foundations/decisions.md:9312-9333` D-179 · `foundations/decisions.md:7493-7533` D-480 · Foundation entries, rows 27 and 29 · `foundations/invariants.md:978-987` trip-transfer · `foundations/invariants.md:236-247` content-identifiers · `foundations/part_map.md:34-66` simulation · `src/browser/sim/character.ts` · `src/browser/sim/data/gear.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/traits.test.mjs`, `npm test -- tests/sim/data.test.mjs`, `npm test -- tests/sim/gear-state.test.mjs`, `npm test -- tests/sim/gear-condition.test.mjs`, `npm test -- tests/sim/trip.test.mjs`, `npm test -- tests/sim/loot.test.mjs`, `npm test -- tests/sim/judging.test.mjs` and `npm test -- tests/invariants/test_content_identifiers.py`, written first and failing for the slot, the item and the height alone · `npm test -- tests/sim/gear-state.test.mjs` and `npm test -- tests/view/gear-rule-panel.test.mjs`, passing with the fixture's new worn place · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Foundation entries rows 6 to 11, 14, 23, 27

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Wysokość plecaka to pojemność postaci podniesiona o premię przedmiotu założonego na „Plecy”; pojemność postaci zostaje 15 i żadna gałąź jej nie podnosi. — entry: D-64
- row 6 — Przedmiot, który zwiększa pojemność, nie nazywa się „plecak” ani nazwą ze słowem „plecak”, bo „plecak” to pojemnik, który postać ma zawsze; nazwa „nosidło ze skóry” jest robocza, ostateczną nadaje cykl i pokazuje ją w opisie prośby o scalenie, a Mariusz może ją odwrócić przed cyklem. — entry: D-455
- row 7 — „Wyrzuć — {rzecz}” wyrzuca jedną sztukę rzeczy z plecaka, nigdy z wyposażenia, w 1 minutę gry, a sztuka przepada — nie zostaje na polu i nie trafia do skrzyni. — entry: D-484
- row 8 — Przedmiot na „Plecy” podnosi pojemność o 5 sztuk i powstaje z 2 skór wilka i 1 sznura w 20 minut; 5 to punkt startowy strojony pomiarem Zbocza. — entry: data: `src/browser/sim/data/items.ts`, no entry
- row 10 — Las — matecznik ma pułap wejścia 0, wpuszcza wyposażenie, a jego niedźwiedź jest słabszy niż w starej grze (start 70 zdrowia i cios 12, strojony pomiarem); ten sam niedźwiedź stoi na ścianie o Podmuch. — entry: data: `src/browser/sim/data/maps.ts` and `creatures.ts`, no entry


## Passages of the task (copied word for word from `.runs/task-cycles/sciany-drabiny/task.md`)

### Lines 28-29, To do

1. Przyrząd balansu, tryb `progression`: mierzona postać mapy dostaje zapas i wprawę ze wszystkich map, które stoją przed nią w kolejności wierszy danych map gry (`src/browser/sim/data/maps.ts`), nie tylko z map, które ją po kolei otwierają (6.1 c, 6.3 a); program wzorcowy może nazwać gałęzie bierne, których potrzebuje, a przyrząd kupuje je z wprawy, na ile jej starczy (6.2 b) — w tej samej pętli, w której dziś kupuje gałęzie otwierające czynność (`skillsFor` w `balance/progression.mjs`: kolejność danych gałęzi, każdy stopień po kolei); przebiegi zapasu kandydata grają dalej wprawą mierzonej mapy, jak dziś. Program wzorcowy wymienia też wyposażenie, które nosi, a przyrząd zakłada je z zapasu wyniesionego z map przed mierzoną i brakującej rzeczy nie dokłada (10.2 a). Wysokość plecaka podniesiona przez przedmiot na „Plecy” działa wszędzie, gdzie dziś działa pojemność postaci — przy zbieraniu, pakowaniu wyprawy, wynoszeniu łupu, w zapisie gry i w przyrządzie. Zmienia D-438, D-448, D-468 i D-477, jak niżej w *Decisions in play*.
2. Nowe miejsce wyposażenia „Plecy” (dziewiąte, zmienia D-456) i przedmiot z katalogu, który się na nie zakłada (3.2 a, 9.2 b): nazwa robocza „nosidło ze skóry”, nie „plecak” ani nazwa ze słowem „plecak”; podnosi wysokość plecaka o 5 sztuk (punkt startowy, cykl stroi go pomiarem Zbocza) — zmienia D-64 (9.3 a); przepis: 2 skóry wilka i 1 sznur, 20 minut gry, czynność „Wytwórz” (3.3 a); nie zużywa się, a premia jest stała, bez losowania (3.4 a); zakłada się go czynnością „Załóż”, stoi na ekranie Postać i w zapisie gry, wchodzi na mapę i z niej wychodzi jak reszta wyposażenia (D-187). Gracz poznaje go jak kaftan ze skóry, przy pierwszej pobitej napaści wilka.

### Lines 74-87, Questions to settle

  - 3.2 Gdzie postać nosi plecak?
    - Answer: a — plecak jest przedmiotem z katalogu, który zakłada się na nowe miejsce wyposażenia „Plecy” (dziewiąte miejsce, zmienia D-456); powstaje czynnością „Wytwórz”, zakłada się go czynnością „Załóż”, a na Las — matecznik wchodzi z postacią razem z resztą wyposażenia (2.1 a).
    - Not chosen: b, nie przedmiot, tylko jednorazowe wytworzenie, które na stałe podnosi pojemność postaci — nowy rodzaj rzeczy w grze, wytwarzanie zmieniające cechę postaci.
    - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „1 a — Mariusz mówił o przedmiocie, a miejsce „Plecy” przyjmie kolejne plecaki jako nowe wpisy w danych, bez nowej mechaniki (docelowy kształt gry)”. Słaby punkt pokazany przy pytaniu: więcej pracy na ekranie Postać na telefonie.
  - 3.3 O ile plecak zwiększa pojemność i z czego powstaje?
    - Answer: a — plecak podnosi pojemność plecaka postaci o 5 sztuk (z 15 do 20); przepis: 2 skóry wilka i 1 sznur, 20 minut. +5 to punkt startowy: cykl stroi tę liczbę pomiarem Zbocza w zwykłym strojeniu ściany.
    - Not chosen:
      - b, +10 z tego samego przepisu — Zbocze i każda mapa z łupem wyraźnie łatwiejsze.
      - c, +5 z samego włókna (6 włókna i 1 sznur) — plecak dostępny od Lasu, wszystkie mapy od Lasu trochę łatwiejsze.
    - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „2 a — +5 to punkt startowy, nie ustalenie liczby: cykl stroi ją pomiarem Zbocza w ramach zwykłego strojenia ściany; skóra jako koszt daje wybór między kaftanem, tarczą i plecakiem, czyli głębię”. Słaby punkt pokazany przy pytaniu: +5 to liczba zgadnięta.
  - 3.4 Czy plecak się zużywa?
    - Answer: a — plecak się nie zużywa, a jego premia do pojemności jest stała, bez losowania przy wytworzeniu.
    - Not chosen: b, zużycie z czasem jak odzież i premia losowana — nowa reguła na rozpad plecaka z nadmiarem w środku.
    - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „3 a — najtaniej i bez nowej reguły rozpadu z nadmiarem w środku; zużycie da się dołożyć później, gdy gra dostanie więcej plecaków”. Słaby punkt pokazany przy pytaniu: jedyna część wyposażenia, która się nie zużywa, więc drugiego plecaka nikt nie robi.

### Lines 127-134, Questions to settle

  - 9.2 Jak nazywa się przedmiot, który zwiększa pojemność?
    - Answer: b — nie „plecak” ani nazwa ze słowem „plecak”, bo „plecak” zostaje pojemnikiem, który postać ma zawsze („Plecak 7/15” pod sceną, D-455, hasło słownika `gear`: „apart from its backpack”). Nazwa robocza „nosidło ze skóry”; ostateczną nadaje cykl i pokazuje ją w opisie prośby o scalenie wprost, z dopiskiem, że Mariusz mówił „plecak” i że nazwa jest do jego oceny.
    - Not chosen: a, przedmiot „plecak” — dwa znaczenia jednego słowa, nowe hasło słownika i zdanie w D-455, „Załóż — plecak” obok „Plecak 7/20”.
    - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „2 b — Mariuszowi chodziło o przedmiot, który zwiększa pojemność, nie o samo słowo; dwuznaczność „Załóż — plecak” obok „Plecak 7/20” psuje czytelność, która jest dla niego podstawą. Nazwę ostateczną nadaje cykl i pokazuje ją w opisie prośby wprost, z dopiskiem, że Mariusz mówił „plecak” i że nazwa jest do jego oceny. Mówię mu o tym od razu, więc może to odwrócić przed cyklem.” Słaby punkt pokazany przy pytaniu: Mariusz powiedział „przedmiot plecak” i może chcieć tego słowa.
  - 9.3 Czy przedmiot na „Plecy” zmienia D-64?
    - Answer: a — tak: wysokość plecaka to pojemność postaci podniesiona o premię przedmiotu założonego na „Plecy”, gdy jest założony; pojemność postaci zostaje 15 sztuk i żadna gałąź jej nie podnosi (brzmienie w *Decisions in play*).
    - Not chosen: b, bez zmiany D-64 — przedmiot nie mógłby podnosić pojemności, a odpowiedź 3 c traci sens.
    - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „3 a — to prosty skutek jego odpowiedzi 3 c”. Słaby punkt pokazany przy pytaniu: uzasadnienie D-64 mówi, że 15 przyjął zakres pierwszej wersji gry; po zmianie „15” jest liczbą startową.

## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 6. D-64 — the height of the backpack is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn; carrying capacity stays 15 and no branch raises it | decision (change) | Settlements row 4 | Slices 5, 6, 11, 21 |
| 7. D-187 — gathering during the run is bounded by the backpack's height (D-64), which the map's caps leave unchanged | decision (change) | *Decisions in play* D-187 | Slices 5, 6 |
| 8. D-456 — a ninth slot „Plecy”, one, of a place of its own, which only the item of row 6 of Settlements fits | decision (change) | Settlements row 3 | Slices 5, 6, 7, 18, 19, 20 |
| 9. D-455 — the item that raises the backpack's height is named with no word „plecak”, „plecak” staying the container a character always has; the name the cycle gives is shown in the request for the human's judgment | decision (change) | Settlements row 6 | Slices 5, 6 |
| 10. D-481 — the item of „Plecy” does not wear and its raise is fixed, drawn at no making | decision (change) | Settlements row 5 | Slices 5, 6 |
| 11. D-479 — the making of the item of „Plecy” grows „Wytwarzanie prostych narzędzi”, as the making of clothing does (Choice C9) | decision (change) — the cycle's | Choice C9; To do 2 | Slices 5, 6 |
| 14. D-121 — the first game minute in which the character's backpack is full brings „Wyrzuć”, and the first beaten attack of a wolf brings the item of „Plecy” too | decision (change) | Settlements row 11; To do 2; *Decisions in play* D-121 | Slices 3, 4, 5, 6 |
| 23. Invariant trip-transfer — „carrying capacity” becomes the backpack's height (D-64); its check is `tests/sim/trip.test.mjs` | invariant (change) — the cycle's | Settlements row 4 (what it makes of the sentence of the invariant) | Slices 5, 6 |
| 24. Settlements row 8 — the item of „Plecy” in `src/browser/sim/data/items.ts`, +5 a starting point | data | Settlements row 8 | Slices 6, 15 |
| 27. D-459 — *Verification*: the data of the game fit an item to each place of the gear, „Plecy” among them, so all seven are targets of „Puste” in the check of a program and in the pick of the editor; the data on which no item fits the worn places are those on which no item fits the second hand, the head, the torso, the legs or the back (Choice C29); the binding sentences unchanged — „a place gaining its target when the first item starts to fit it” already gives „Puste — Plecy” | decision (change of *Verification*) — the cycle's | To do 2 (what the item of „Plecy” makes of D-459); Choice C29 | Slices 5, 6, 19c |
| 29. D-188 and D-439 — the warning of a cut trip plan and the cut of the take list of a judging go by the height of the character's backpack (D-64) in place of the carrying capacity | decision (change) — the cycle's | To do 1 (the height acts wherever capacity acts) | Slices 5, 6, 8, 21, 21b, 21c, 28 |

Where each row's entry stands:

- Foundation entries row 6 — D-64
- Foundation entries row 7 — D-187
- Foundation entries row 8 — D-456
- Foundation entries row 9 — D-455
- Foundation entries row 10 — D-481
- Foundation entries row 11 — D-479
- Foundation entries row 14 — D-121
- Foundation entries row 23 — invariant trip-transfer
- Foundation entries row 24 — data, no entry
- Foundation entries row 27 — D-459
- Foundation entries row 29 — D-188, D-439

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:6891-6915 D-64`
- `foundations/decisions.md:9479-9503 D-187`
- `foundations/decisions.md:13677-13697 D-456`
- `foundations/decisions.md:13660-13676 D-455`
- `foundations/decisions.md:13822-13877 D-481`
- `foundations/decisions.md:8023-8056 D-479`
- `foundations/decisions.md:13882-13898 D-469`
- `foundations/decisions.md:13732-13746 D-459`
- `foundations/decisions.md:9315-9336 D-179`
- `foundations/decisions.md:7493-7533 D-480`
- `foundations/invariants.md:978-987 trip-transfer`
- `foundations/invariants.md:236-247 content-identifiers`
- `foundations/part_map.md:34-66 simulation`
- `foundations/decisions.md:8178-8280 D-121`
- `foundations/decisions.md:9504-9527 D-188`
- `foundations/decisions.md:13447-13488 D-439`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
