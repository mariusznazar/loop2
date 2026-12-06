# Handoff — executor of Slice 6 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base c4114aa52168cc82b4f379e7da4e1f153810df4f. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed. That limit does not hold back the walk: this slice's walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: trust boundary — `src/browser/sim/saved-game.ts`
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-6/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-6-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- Put no file into the session's scratch directory or the system's temporary directory, logs of checks included.
- Do not run every test file of a directory one by one either: that is a stage of the gate, which the orchestrator holds back; run the tests your *Checks* name and those your change plausibly reaches.
- A guideline file your *Read* names is read whole, in parts where it is over a read's cap.
- Your report holds these sections by these names: **Own-work check** (a section of its own, made as section 3 of `change/SKILL.md` gives, before you return; a report without it comes back to you), **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (each `none` where nothing), and each check with its command and exit code.
- `foundation_check.py` quotations left to slices: D-456 to Slices 5 and 7; D-64 and D-187 to Slice 5; D-188 to Slices 5, 21b, 21c and 28; D-439 to Slices 5 and 8; D-468 to Slice 11; D-438 to Slice 13. The listed line of `trip-transfer` is no error.
- Slice 5 (report `.runs/task-cycles/sciany-drabiny/reports/executor-5-report.md`, which you may read) did not read D-179, D-469 and D-480 though its tests touch them: judge its tests of trip and loot against these entries as you read them and name a test that contradicts them. Its section "Other places that state what changed" lists test files with hand-built eight-slot gears (Slices 8, 9, 10, 19, 19b, 29 own them) and product places that read the height; `gathering.ts`, `loot.ts`, `program.ts`, `understanding.ts` and `body-row.ts` already call `backpackCap` with the character.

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

### Slice 6 — The slot „Plecy”, its item and the backpack's height in the simulation

- **Goal:** The gear has a ninth slot „Plecy” and the item that fits it, and the backpack's height is the carrying capacity raised by it everywhere the carrying capacity acts today, as rows 6 to 11, 14, 23 and 24 of Foundation entries and the tests of Slice 5 hold it:
  - `src/browser/sim/data/gear.ts`: the place `back` „Plecy” after the pocket, and the slot `back` after the three pockets (Choice C10);
  - `src/browser/sim/data/items.ts`: the row `hideCarrier` last — „nosidło ze skóry”, plural few „nosidła ze skóry”, many „nosideł ze skóry”, the icon and title of row 21 that Slice 2 credits, revealed by `{ kind: "beaten", creature: "wolf" }`, counted, `recipe` 2 × `wolfHide` and 1 × `rope` in 20 minutes, `fits: "back"`, and the new property `carries: { pieces: 5 }`, the pieces by which it raises the backpack's height (Choice C8; 5 a starting point that Slice 15 tunes);
  - `src/browser/sim/data/skills.ts`: the making of `hideCarrier` among what grows `toolmaking` (Choice C9);
  - `src/browser/sim/character.ts`: `backpackCap` takes the character's traits and gear and gives the carrying capacity raised by `carries.pieces` of the item on `back`, where one stands;
  - each place that reads `traits.carryingCapacity` as the backpack's height reads `backpackCap` instead: `send` in `src/browser/sim/game.ts`, `src/browser/sim/judging.ts`, `src/browser/sim/loop.ts`, `tripLoot` in `src/browser/sim/trip.ts`, and in `src/browser/sim/saved-game.ts` the pieces of the backpack checked against the cap (the gear read before that check) and the pieces a manual map run entered with — the load admitting no state it refused before beyond what the height allows.
  `src/browser/sim/game.ts` stands at 790 lines of code: this slice replaces its read of the capacity and adds no line to it (D-425). The views that pass the capacity to the warning of a cut trip plan are Slice 21's, and `startOf` of the balance instrument (`balance/engine.mjs`) is Slice 11's; until then the instrument packs a trip by the carrying capacity, which no reference program yet notices, since none wears the item. With the item fitting „Plecy”, the place `back` becomes a target of the condition „Puste — {miejsce}” by the data alone (D-459: „a place gaining its target when the first item starts to fit it”; row 27 of Foundation entries changes only its *Verification*). The change shows in the running product — „Wytwórz — nosidło ze skóry”, „Załóż — nosidło ze skóry” and „Puste — Plecy” in the rule panel, „Plecak {n}/20” under the scene with the item worn, the trip plan packed up to 20 — so this slice walks through it; the tile of „Plecy” on the screen Postać is Slice 20's, and the product shows no such tile before it. This slice makes pass the tests of Slice 5 and of Slice 1. It leaves failing `tests/sim/saved-game.test.mjs`, which Slice 7 makes pass, and `tests/view/gear-editor.test.mjs` (its case „the targets of „Puste” are the places some item fits, each place of the gear” lists six places), which Slice 19c makes pass; each test that fails because its hand-built gear lacks the slot `back` goes to Slice 8, 9, 10, 19, 19b or 29, which name their files.
  The comments that call the carrying capacity the backpack's height say the height as D-64 gives it: `src/browser/sim/character.ts`, `judging.ts`, `saved-game.ts`, `trip.ts` and `types.ts` (a judging's take list, about line 530).
- **Change:** `src/browser/sim/data/gear.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/character.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/game.ts` · `src/browser/sim/judging.ts` · `src/browser/sim/loop.ts` · `src/browser/sim/trip.ts` · `src/browser/sim/types.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `guidelines/coding-saved-game.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/sciany-drabiny/task.md:28-29` To do · `.runs/task-cycles/sciany-drabiny/task.md:74-87` Questions to settle · Foundation entries, rows 6 to 11, 14, 22, 23, 24 and 29 · `foundations/decisions.md:6891-6915` D-64 · `foundations/decisions.md:9476-9500` D-187 · `foundations/decisions.md:13673-13693` D-456 · `foundations/decisions.md:13711-13727` D-458 · `foundations/decisions.md:13878-13894` D-469 · `foundations/decisions.md:13728-13742` D-459 · `foundations/decisions.md:9312-9333` D-179 · `foundations/decisions.md:7493-7533` D-480 · `foundations/decisions.md:9501-9524` D-188 · `foundations/decisions.md:13443-13484` D-439 · Foundation entries, row 27 · `foundations/decisions.md:3929-3981` D-206 · `foundations/decisions.md:4288-4306` D-386 · `foundations/decisions.md:865-883` D-425 · `foundations/invariants.md:978-987` trip-transfer · `foundations/invariants.md:1048-1057` save-version · `foundations/invariants.md:1428-1437` function-and-file-size · `foundations/part_map.md:34-66` simulation
- **Model:** same — the height replaces the capacity in ten files of the simulation, one of them at a trust boundary
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/traits.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/gear-state.test.mjs` · `npm test -- tests/sim/trip.test.mjs` · `npm test -- tests/sim/loot.test.mjs` · `npm test -- tests/sim/judging.test.mjs` · `npm test -- tests/sim/gather.test.mjs` · `npm test -- tests/sim/loop.test.mjs` · `npm test -- tests/sim/gear-condition.test.mjs` · `npm test -- tests/view/gear-rule-panel.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/invariants/test_icon_credits.py` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/balance/agreement.test.mjs` · `npm test -- tests/balance/engine.test.mjs` · `npm test -- tests/invariants/test_simulation_type_check.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Wysokość plecaka to pojemność postaci podniesiona o premię przedmiotu założonego na „Plecy”; pojemność postaci zostaje 15 i żadna gałąź jej nie podnosi. — entry: D-64
- row 6 — Przedmiot, który zwiększa pojemność, nie nazywa się „plecak” ani nazwą ze słowem „plecak”, bo „plecak” to pojemnik, który postać ma zawsze; nazwa „nosidło ze skóry” jest robocza, ostateczną nadaje cykl i pokazuje ją w opisie prośby o scalenie, a Mariusz może ją odwrócić przed cyklem. — entry: D-455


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
| 22. Invariant icon-credits — *Rests on* gains the facts of rows 20 and 21; its check is `tests/invariants/test_icon_credits.py` | invariant (change) — the cycle's | Choice C4 | Slices 1, 2, 6 |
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
- Foundation entries row 22 — invariant icon-credits
- Foundation entries row 23 — invariant trip-transfer
- Foundation entries row 24 — data, no entry
- Foundation entries row 27 — D-459
- Foundation entries row 29 — D-188, D-439

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:6891-6915 D-64`
- `foundations/decisions.md:9479-9503 D-187`
- `foundations/decisions.md:13677-13697 D-456`
- `foundations/decisions.md:13715-13731 D-458`
- `foundations/decisions.md:13882-13898 D-469`
- `foundations/decisions.md:13732-13746 D-459`
- `foundations/decisions.md:9315-9336 D-179`
- `foundations/decisions.md:7493-7533 D-480`
- `foundations/decisions.md:9504-9527 D-188`
- `foundations/decisions.md:13447-13488 D-439`
- `foundations/decisions.md:3929-3981 D-206`
- `foundations/decisions.md:4288-4306 D-386`
- `foundations/decisions.md:865-883 D-425`
- `foundations/invariants.md:978-987 trip-transfer`
- `foundations/invariants.md:1048-1057 save-version`
- `foundations/invariants.md:1428-1437 function-and-file-size`
- `foundations/part_map.md:34-66 simulation`
- `foundations/decisions.md:8178-8280 D-121`
- `foundations/decisions.md:13660-13676 D-455`
- `foundations/decisions.md:8023-8056 D-479`
- `foundations/decisions.md:13822-13877 D-481`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
