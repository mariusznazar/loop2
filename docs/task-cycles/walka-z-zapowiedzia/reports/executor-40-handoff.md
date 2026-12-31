# Handoff: executor-40 (Slice 40)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-40-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-40/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `852e6852b` and, for the reactions, `35f5c3f51`: D-1260 to D-1264 among them; report `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-2-report.md` gives each entry by its row of the plan's table). task.md holds two descriptions; its head says which binds.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- D-438: `foundations/decisions.md:6798-6820`
- D-427: `foundations/decisions.md:15559-15577`

## Given by the requester

- New decisions of the reactions take numbers from D-1260 to D-1279 (the earlier ones are D-1240 to D-1245).
- Saved-game version: this task takes 46 (the descriptions of the task say 47: that is out of date). Variables in functions take 45; the bigger backpack raises no version; main holds 44 now. They also touch `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts`, and a session adds a map: keep changes in shared files narrow.
- The maps are tuned once, at the end, by a measurement on GitHub.
- Before any test or build at least 5 GB of memory must be free; tests in 2 processes; wait for a result by a loop, not a fixed sleep. `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A deliberate breaking of code is run only with the test that should detect it. Never run the full gate locally (CI on the request is it). One browser at a time, with at least 6 GB free, headless.

## Working copies (word for word from the cycle's rules)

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

## Your section of the plan, word for word

### Slice 40 — the reference programs answer the round and hold the acceptance criteria

- **Goal:** Each reference program that fights holds rules of the new fight, for the archetype it is written for: „Odskocz” above the rules of the character's turn, „Wytrzymałość od {n} → Uderz” or, for a mage, the spell or the strike its energy allows, and „Kopnij” as the last resort. A program of a map with a wolf does not kick into the defence, since the wolf's defence comes back every round; a program of a map with a bear may, and a stamina character's does. No rule that answered a guard as a move stays. The mage's programs keep energy for fire. The programs of the craftsman and of the cook are written for stamina. `tests/sim/fight-losses.test.mjs`, which compared the losses with the fight before the announcements, is written anew as the acceptance criteria, each over 1000 fights of fixed seeds and attack minutes, from 100 health, with a character of stamina: with a club and no shield „Zawsze → Odskocz; obrona → Kopnij; Zawsze → Uderz; Zawsze → Kopnij” dies to the bear in at most 5 % of fights and „Zawsze → Uderz” always; that program loses on the wolf on average at least one and a half times what „Zawsze → Odskocz; Wytrzymałość od 50 → Uderz; Zawsze → Kopnij” loses; with a stick „Zawsze → Uderz” never dies to the fox and loses less on it than on the wolf. The slice makes no measurement; its report gives the orchestrator the flags of the quick measurement, `--maps` with every map that has an attacker, today the 37 maps of `.runs/task-cycles/walka-z-zapowiedzia/measurements/branch/measurement.txt`, with `--jobs 4`: `progression` measures each map with the character of its archetype, so the mage and characters of stamina are both covered. The result is compared with the two files of `.runs/task-cycles/walka-z-zapowiedzia/measurements/`. It leaves these tests failing, each until the slice that owns it: Slice 9 — `tests/sim/combat.test.mjs` · `tests/sim/encounters.test.mjs` · `tests/sim/fox.test.mjs` · `tests/sim/joined-program.test.mjs` · `tests/sim/furnace-forge.test.mjs` · `tests/sim/furnace-long-slope.test.mjs` · `tests/sim/furnace-program.test.mjs` · `tests/sim/dead-zone-program.test.mjs`; Slice 10 — `tests/sim/combat-effects.test.mjs` · `tests/sim/combat-spells.test.mjs` · `tests/sim/effect-spells.test.mjs` · `tests/sim/effect-branches.test.mjs` · `tests/sim/combat-discovery.test.mjs` · `tests/sim/deeper-branches.test.mjs`; Slice 11 — `tests/sim/breastplate.test.mjs` · `tests/sim/throw.test.mjs` · `tests/sim/shield.test.mjs` · `tests/sim/weapon-powers.test.mjs` · `tests/sim/weapon-wear.test.mjs` · `tests/sim/gear-combat.test.mjs` · `tests/sim/gear-combat-wear.test.mjs` · `tests/sim/piece-wear.test.mjs` · `tests/sim/sword.test.mjs` · `tests/sim/pieces-run.test.mjs` · `tests/sim/made-here.test.mjs`; Slice 12 — `tests/sim/encounter-gear.test.mjs` · `tests/sim/suppression-effects.test.mjs` · `tests/sim/pressure.test.mjs` · `tests/sim/held-items.test.mjs` · `tests/sim/judging.test.mjs` · `tests/sim/tiers.test.mjs` · `tests/sim/spells-data.test.mjs`; Slice 13 — `tests/sim/data.test.mjs` · `tests/sim/skills.test.mjs`; Slice 45 — `tests/sim/attack-possible.test.mjs` · `tests/sim/catalog-loot-weapons.test.mjs` · `tests/sim/encounter-turns.test.mjs` · `tests/sim/otulina.test.mjs` · `tests/sim/rule-faults.test.mjs` · `tests/sim/spells-discovery.test.mjs` · `tests/sim/understanding-order.test.mjs`; Slice 14 — `tests/balance/agreement.test.mjs` · `tests/balance/pieces.test.mjs`; Slice 16 — `tests/view/combat-line.test.mjs` · `tests/view/combat-line-powers.test.mjs` · `tests/view/combat-line-spells.test.mjs`; Slice 17 — `tests/view/scene-turn-looks.test.mjs` · `tests/view/fight-effects.test.mjs`; Slice 22 — `tests/view/scene-fight-frame.test.mjs`; Slice 25 — `tests/view/scene-host-fight.test.mjs` · `tests/view/scene-fight-clothes.test.mjs` · `tests/view/scene-timeline-fight.test.mjs`; Slice 28 — `tests/view/map-lines.test.mjs` · `tests/view/maps-record.test.mjs`; Slice 46 — `tests/view/map-catalog.test.mjs` · `tests/view/map-page.test.mjs` · `tests/view/strip-lines.test.mjs` · `tests/view/knowledge-view.test.mjs`; Slice 47 — `tests/view/catalog-lines.test.mjs` · `tests/view/knowledge-card.test.mjs` · `tests/view/knowledge-card-facts.test.mjs`; Slice 29 — `tests/view/end-window.test.mjs` · `tests/view/chronicle-game.test.mjs`; Slice 48 — `tests/view/tabs-area.test.mjs` · `tests/view/gear-words.test.mjs`; Slice 30 — `tests/view/program-editor.test.mjs` · `tests/view/rule-pick-view.test.mjs` · `tests/view/rule-picks.test.mjs`; Slice 31 — `tests/view/drawings-list.test.mjs` · `tests/view/knowledge-trees.test.mjs` · `tests/view/spell-trees.test.mjs` · `tests/view/branch-picks.test.mjs` · `tests/view/branch-fight-movements.test.mjs`; Slice 18 — `tests/sim/saved-game-admitted.test.mjs`; Slice 19 — `tests/sim/saved-game-tiers.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/saved-game-spells-cast.test.mjs` · `tests/sim/saved-game-suppression.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-functions.test.mjs`.
- **Change:** `tests/sim/reference-programs.mjs` · `tests/sim/fight-losses.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-balance-instrument.md` · `.claude/skills/loop2-balance/SKILL.md:272-327` What a reference program names · `.claude/skills/loop2-balance/SKILL.md:609-662` A measurement on GitHub · `src/browser/sim/data/creatures.ts` · `.runs/task-cycles/walka-z-zapowiedzia/task.md:78-78` To do, item 20 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:85-91` acceptance criteria · `.runs/task-cycles/walka-z-zapowiedzia/task.md:136-178` Context, the reckonings · `foundations/decisions.md:15447-15464` D-427 · `foundations/decisions.md:6790-6811` D-438 · Foundation entries, rows 1, 3 and 4
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/fight-losses.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/fight-losses.test.mjs tests/sim/rule-faults-reference.test.mjs tests/sim/unusable-rules.test.mjs tests/sim/gone-part-check.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 38 · Slice 39 · Slice 44 · Foundation entries, rows 1, 3 and 4

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Czynności walki zużywają jeden zasób postaci, zależny od zawodu: mag energię natury, inni wytrzymałość; maksimum jest cechą postaci w danych. — see the line of the Foundation entries row that names this row
- Settlements to record, row 4 — Zwierzę broni się przed „Uderz” i „Kopnij”, dopóki starcza mu wytrzymałości; czary i rzut zawsze trafiają. — see the line of the Foundation entries row that names this row
- Settlements to record, row 9 — Program jest jedną listą reguł: w turze zwierzęcia działa tylko „Odskocz”, w turze postaci pozostałe, a przy regule stoi podpis. — see the line of the Foundation entries row that names this row
- Settlements to record, row 13 — Kontratak jest ciosem zwierzęcia dla tarczy, napierśnika, „płomyka” i Otuliny, a postać przed nim nie odskakuje. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-1260, the actions of a fight use up one resource of the character, which the data of its archetype name: a mage nature energy, every other archetype stamina; the maximum, what a fight starts with, the cost of each action and what comes back in a round stand in the data and are read in one place for the character and the creature; an action the resource does not reach is passed over — D-1260
- Foundation entries, row 3 — D-1262, a creature that has a defence defends in the character's turn against „Uderz” and „Kopnij” while its stamina reaches the cost, and pays for a failed dodge too; spells and „Rzuć” always hit; „Kopnij” provokes the defence and takes one defence's worth of stamina and is not countered; a counterattack is a blow of the creature for the shield, the breastplate, the waiting „płomyk” and Otulina with „Druga skóra”, and no dodge comes before it; it takes the place of D-1241 — D-1262
- Foundation entries, row 4 — D-1263, a program is one list of rules: in the character's turn the first feasible rule with an action other than „Odskocz” acts, in the creature's turn the first feasible rule with „Odskocz”, read on the state after the character's turn; a rule of a fight carries a caption that says whose turn it works in — D-1263

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:78-78`

20. Programy wzorcowe map z walką są dopasowane do nowych zasad, a strojenie z zadania o zapowiedziach robi się raz, po tej zmianie. Na wilka program nie kopie w obronę. Strojenie obejmuje maga i postać z wytrzymałością.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:85-91`

### Acceptance criteria

- Z tłukiem bez tarczy program z kopniakiem, „Zawsze → Odskocz; obrona → Kopnij; Zawsze → Uderz; Zawsze → Kopnij”, ginie z niedźwiedziem w najwyżej 5 % walk, a „Zawsze → Uderz” ginie z nim zawsze.
- Z tłukiem bez tarczy ten sam program z kopniakiem traci na wilku co najmniej półtora raza więcej zdrowia niż program z zapasem sił, „Zawsze → Odskocz; Wytrzymałość od 50 → Uderz; Zawsze → Kopnij”.
- Z patykiem program z samym „Uderz” nie ginie z lisem, gdy zaczyna walkę ze 100 zdrowia, i traci na nim mniej niż na wilku.
- Na żadnej mapie z napaścią liczby i zdania celu nie wymieniają zwierzęcia, które tam nie napada.
- Ta sama napaść po zmianie programu albo po ponownym wczytaniu daje w tej samej rundzie ten sam wynik losowania uniku.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:136-178`

## Context

- Mariusz, 2026-12-30: „jeśli wykonuję zwykły cios bronią to cześć przeciwników może reagować unikiem, albo zasłonić się tarczą, albo wyprowadzić kontratak itp. to miałem na mysli przez turowość i przez to programy walki mogłyby zyskać dużo wiecej głębi”.
- Mariusz, 2026-12-30, przekazane przez doradcę dnia: „ja to chyba rozumiałem tak, że ten kontratak to by był jeszcze w mojej turze po prostu / tak samo odskok czy unik / analogicznie jeśli ja atakuję to zwierzę się uchyla przed tym atakiem, a to co robi w swojej turze to zupełnie inna para kaloszy”.
- Mariusz, 2026-12-30, przekazane przez doradcę dnia, potwierdzenie rundy z dwiema turami: „a - no moge też wykonać inną akcję, na przykład przygotować defensywę i wtedy bronię się przed ciosem i jednoczesnie kontratakuję, no po prostu możliwości wtedy jest dużo więcej potencjalnie na przyszłość”.
- Mariusz, notatka a private note: „A w turze atakującej ja atakuję, a przeciwnik używa swoich zdolności defensywnych. Wtedy dużo większe znaczenie będzie miało to z jakim przeciwnikiem walczymy i jak jest ułożony nasz program do walki.”
- Mariusz, 2026-12-30, o kolejności: „żeby nie ustawiać trudności dwa razy? pierwsze zadanie nie musiałoby się kończyć PR, ale nie musielibyśmy wyrzucać do kosza tego co już powstało”.
- Zmiana wchodzi na gałąź `task/walka-z-zapowiedzia` przed strojeniem; oba zadania mają jeden PR i jedno strojenie.
- Miarą zakresu są słowa Mariusza z odpowiedzi na pytanie 1: mechanika i podstawowe przykłady, bez dodatków. „Rozbłysk” i „Podcięcie” zostają w zakresie tylko dlatego, że to istniejące gałęzie, które przy nowych zasadach straciłyby działanie.
- Losuje się tylko unik. „Na przyszłość” znaczy według doradcy dnia, że dane mają unieść następne czynności i reakcje, a nie że wszystkie powstają teraz.
- Mariusz, 2026-12-30, o zasobie maga, przekazane przez doradcę dnia: „zawsze będziemy mogli to dostroić tempem generowania tego zasobu, albo dodać w przedmiotach czy długotrwałych czarach jakieś modyfikatory do tego / albo dedykowaną akcję medytacji/odpoczynku”. Wspólna energia na walkę, ogień i latarenkę jest zamierzonym wyborem gracza.
- Wyliczenie dokładnych rozkładów (`role.py`, wynik w `role.md`, katalog `.runs\project-refinement\reakcje\`): średnia strata zdrowia ze 100 i szansa śmierci, wytrzymałość 100, bez tarczy i leczenia:

  | Zwierzę, broń | Zawsze Uderz | Zawsze Odskocz i Uderz | Trzy reguły | Z kopniakiem | Z zapasem sił |
  |---|---|---|---|---|---|
  | lis, tłuk | 3, 0 % | 1, 0 % | 3, 0 % | 1, 0 % | 1, 0 % |
  | wilk, tłuk | 12, 0 % | 6, 0 % | 37, 0 % | 21, 0 % | 5, 0 % |
  | niedźwiedź, tłuk | śmierć | śmierć | 63, 3 % | 39, 0 % | 49, 2 % |
  | lis, patyk | 14, 0 % | 10, 0 % | 11, 0 % | 9, 0 % | 7, 0 % |
  | wilk, patyk | 42, 3 % | 33, 1 % | 37, 0 % | 21, 0 % | 14, 0 % |
  | niedźwiedź, patyk | śmierć | śmierć | 90, 35 % | 61, 10 % | 70, 16 % |

- Trzy reguły: „mocny → Odskocz; obrona → Kopnij; Zawsze → Uderz”. Program z kopniakiem i program z zapasem sił stoją w *Acceptance criteria*.
- Kopniak w obronę otwiera niedźwiedzia, a na wilku marnuje tury, bo obrona wilka kosztuje go 30 i tyle samo od razu wraca. Program z zapasem sił wystarcza na wszystkie trzy, ale na niedźwiedziu traci 49 zamiast 39.
- Jeden program może być prawie najlepszy na każde zwierzę: „Zawsze → Odskocz; obrona i zdrowie przeciwnika od 25 → Kopnij; Wytrzymałość od 60 → Uderz; Zawsze → Kopnij” traci tłukiem 1, 7 i 34. To zgodne z wyborem Mariusza z 2026-12-29, że jeden dobry program wystarcza, i jest nagrodą za warunek złożony.
- Przeszukanie kosztów obrony, sił i ciągów ciosów, jeszcze przed zamianą ról, jest w `rozne.md`, `rozne3.md` i `lis.md`. Dopóki kopniak szybko męczył uskakujące zwierzę, jeden program był najgorzej o kilka punktów gorszy od najlepszego na każde. Różnicę daje dopiero obrona, której kopniak nie wyczerpie.
- Każdy rodzaj terenu ma w danych jednego napastnika, więc program dopasowuje się do mapy i nie potrzebuje warunku o gatunku.
- Nowa postać bez wprawy na Las — głębiej, programy wzorcowe z samym „Uderz” w walce, 100 przejść, śmierci w walce na całej mapie: program przyzwoity 12 (z dawnymi liczbami wilka 42), najlepszy 1 (39), naiwny 38 (50). (`mapy_role.md`)
- Skrypty liczą w dziesięć razy mniejszych liczbach; `skala.py` pokazuje, że liczby z *To do* dają te same wyniki (`skala.md`).
- Odskok kosztuje wytrzymałości 10, bo przy koszcie 20 zjada wszystko, co wraca, i postać nie zbiera sił na cios (policzone na dawnych liczbach wilka: śmierć w 83 % walk).
- „Kopnij” zużywa wytrzymałość zwierzęcia, bo inaczej niedźwiedź pilnuje się bez końca i trzy reguły z nim nie wygrywają.
- Mag przy koszcie odskoku 5 i „Iskrze” 12, program „Zawsze → Odskocz; Zawsze → Iskra”: lis 1 straty i 25 energii, wilk 1 i 25, niedźwiedź 16 i 85. Z tłukiem i odskokiem zawsze: 13, 21 i 49 energii (`role.md`).
- Słaby punkt: dla maga ten jeden program jest najlepszy na każde zwierzę, a lis i wilk padają przed swoim mocnym ciosem. Ogranicza go tylko energia, wspólna z ogniem i latarenką. Przy „Iskrze” 8 niedźwiedź zabiera mu 68 zdrowia, więc sama mniejsza liczba tego nie rozwiązuje; strojenie ustawia ją razem ze zdrowiem zwierząt.
- „Rzuć” tłukiem zadaje 24 i zabija lisa albo wilka jednym rzutem. Dziś też tak jest z wilkiem (36 obrażeń, 24 zdrowia). Ceną jest stracona broń i gałąź „Rzut bronią”, więc zostaje.
- Kopanie z odskakiwaniem można powtarzać bez końca, bo kosztuje 10, a wraca 20, ale tłukiem na wilku traci się tak 21 zamiast 5, a na niedźwiedziu 75 i ginie w 28 % walk. To jest „oddanie tury ataku”, o którym mówił Mariusz.
- „Rozbłysk” w nowym działaniu: mag, który w obronę rzuca „Iskrę”, a poza nią uderza, traci na niedźwiedziu dalej 16, ale wydaje 67 energii zamiast 85; na lisie i wilku nic nie zmienia (`role.md`).
- „Podcięcie” za 3 punkty, program z kopniakiem i tłukiem: niedźwiedź 39 → 16, wilk 21 → 6, lis bez zmian (`role.md`).
- Próba na mapach (`mapy_role.md`, skrypty w `kopia_gry\`): kopia gry z gałęzi, poza repozytorium, z wgranymi punktami 1–7, 20 i 21 *To do*; mag z tłukiem, zapasem i wprawą, po 40 ziaren. Najlepszy program bez kopania w obronę rozwiązuje Las — głębiej I, II i IV, watahę i jar w 100 % przejść, wyręb w 92 %, Martwą strefę w 80 %, matecznik w 55 %, Zbocze w 70 %, legowisko w 100 %, a watahę III w 20 %.
- Ta sama kopia z postacią, która płaci wytrzymałością: matecznik 80 % z kopaniem w obronę i 72 % bez, wataha 90 % i 90 % (średnio 82 i 88), wyręb 67 % i 67 %, Las — głębiej IV 100 %. Rzemieślnika z jego własnymi rzeczami nie sprawdzono.
- Program maga, który w obronę wilka kopie, spada na wyrębie do 5 %, a w Martwej strefie do 0 %. Dlatego programy wzorcowe trzeba zmienić przed strojeniem, a nie po nim.
- Wilk z 30 zdrowia rozbijał te mapy także dobremu programowi (wyręb 17 %, Martwa strefa 37 %), więc zostaje 24.
- Koszt odskoku maga 1, 5 i 8 na tych samych mapach, najlepszy program: matecznik 92, 55 i 37 %, Martwa strefa 85, 80 i 62 %, wyręb 100, 92 i 85 %. Słaby punkt: matecznik traci już przy 5.
- Jar z wilkiem i dzisiejszą częstością lisa wychodził łatwiejszy od watahy (średnio 92 % wobec 86 %), wbrew D-448; z częstością z punktu 21 ma 78, 67 i 50 %.
