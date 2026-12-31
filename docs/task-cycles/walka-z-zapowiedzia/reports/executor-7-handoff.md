# Handoff: executor-7 (Slice 7)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-7-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-7/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `7d12103b9`, `852e6852b` among them). D-96 is narrowed by the new D-1244 and D-327 and D-441 by D-1245.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- D-140: `foundations/decisions.md:7872-7909`
- D-144: `foundations/decisions.md:7973-8001`
- D-146: `foundations/decisions.md:8029-8053`
- D-582: `foundations/decisions.md:8208-8224`
- D-581: `foundations/decisions.md:9041-9055`
- D-481: `foundations/decisions.md:16121-16176`
- D-1021: `foundations/decisions.md:16177-16189`
- D-791: `foundations/decisions.md:16355-16381`
- program-rule-pick: `foundations/invariants.md:248-263`

## Given by the requester

- New decisions take numbers from D-1240 to D-1259.
- A parallel session (variables in functions) takes saved-game version 45; this task takes 46. `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts` may be shared with it: keep the changes there narrow.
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

### Slice 7 — a turn is an announcement, an action and a move

- **Goal:** The simulation fights by the new rules. In each turn the creature announces the next move of its sequence, the character acts, and the creature carries the move out; it is so when the character was attacked too, and a creature beaten by the character's action or by the fire makes no move. „Odskocz” makes a strong blow miss whole: it wounds nothing and uses up nothing, neither the shield, the breastplate, Otulina with „Druga skóra” nor a waiting „płomyk”; an ordinary blow is not lowered; practice comes only for a dodge after which a strong blow missed, and „Kontra” wounds only then, with no shield in the hand. „Uderz”, „Rzuć” and „Iskra” miss a creature in its guard: no damage, no practice, no power of a weapon; „Uderz” wears no weapon, a thrown weapon is lost, „Iskra” takes its energy, and with „Rozbłysk” „Iskra” hits. „Kopnij” wounds as before, and in a guard it also topples: the creature loses the next turn, with „Podcięcie” two. „Loses turns” is one effect, which keeps the identifier `stun`: toppling 1, „Zawierucha” 2, „Szron” 1 and one more for each rank of „Dłuższy szron”, frost of a weapon 1; it counts from the next turn, the announced move still happens, a creature that loses a turn announces nothing and then goes back to the move put off, and while it lasts „Zawierucha” and „Szron” cannot be cast and the frost of a weapon waits. „Żar”, „Szron” and „Zawierucha” act through a guard. Fire takes health right before the move, from the turn of the cast on, also in a lost turn. „Rzuć” deals twice the damage of the piece. The protection of the shield and the breastplate is one sum; the shield alone may stop a whole blow, the breastplate never the last point. „Kruchy lód” acts on a creature that loses turns for any reason. Data: „Kontra” from level 1 at 2, 2; „Podcięcie” one rank for 3 points; the descriptions of the actions and the branches say the new rules. The record of a turn (`CombatExchange`) holds: `announced`, the place of the announced move in the creature's sequence, null in a lost turn; on the character's action `bounced` where it hit a guard and `toppled` where the kick threw the creature over; the creature's part as a strike with `missed` where a dodge avoided it, a guard, or a lost turn. The new fields are optional in `src/browser/sim/types.ts` and `characterFirst` stays, written as true, until Slice 18, so the reader of the saved game and the scene compile and the scene plays the character before the creature. The signs of the rules at the attack know the first announced move, rules inside a function too. In `src/browser/sim/data/creatures.ts` the numbers of health are those of Foundation entries, row 1; `strikeDamage` stays and is the damage of the strongest move, which a test compares with `moves`; `rules` stays unread by the fight until Slice 16 stops reading it. It leaves these tests failing, each until the slice that owns it: Slice 9 — `tests/sim/combat.test.mjs` · `tests/sim/encounters.test.mjs` · `tests/sim/fox.test.mjs` · `tests/sim/joined-program.test.mjs` · `tests/sim/furnace-program.test.mjs`; Slice 10 — `tests/sim/combat-effects.test.mjs` · `tests/sim/combat-spells.test.mjs` · `tests/sim/rozblysk.test.mjs` · `tests/sim/counter.test.mjs` · `tests/sim/weakening.test.mjs` · `tests/sim/effect-spells.test.mjs` · `tests/sim/effect-branches.test.mjs` · `tests/sim/combat-discovery.test.mjs` · `tests/sim/shield.test.mjs` · `tests/sim/deeper-branches.test.mjs`; Slice 11 — `tests/sim/breastplate.test.mjs` · `tests/sim/throw.test.mjs` · `tests/sim/weapon-powers.test.mjs` · `tests/sim/weapon-wear.test.mjs` · `tests/sim/gear-combat.test.mjs` · `tests/sim/gear-combat-wear.test.mjs` · `tests/sim/piece-wear.test.mjs` · `tests/sim/sword.test.mjs` · `tests/sim/pieces-run.test.mjs` · `tests/sim/made-here.test.mjs`; Slice 12 — `tests/sim/encounter-gear.test.mjs` · `tests/sim/suppression-effects.test.mjs` · `tests/sim/suppression.test.mjs` · `tests/sim/pressure.test.mjs` · `tests/sim/held-items.test.mjs` · `tests/sim/judging.test.mjs` · `tests/sim/tiers.test.mjs` · `tests/sim/spells-data.test.mjs`; Slice 13 — `tests/sim/data.test.mjs` · `tests/sim/skills.test.mjs` · `tests/sim/rule-signs.test.mjs` · `tests/sim/eating-time.test.mjs`; Slice 14 — `tests/balance/progression.test.mjs` · `tests/sim/catch-up.test.mjs`; Slice 19 — `tests/sim/saved-game-spells.test.mjs` · `tests/sim/saved-game-spells-cast.test.mjs` · `tests/sim/saved-game-suppression.test.mjs` · `tests/sim/saved-game-pieces.test.mjs`; Slice 16 — `tests/view/combat-line.test.mjs` · `tests/view/combat-line-powers.test.mjs` · `tests/view/combat-line-spells.test.mjs`; Slice 25 — `tests/view/scene-host-fight.test.mjs` · `tests/view/scene-fight-clothes.test.mjs` · `tests/view/scene-timeline-fight.test.mjs` · `tests/view/scene-timeline-view.test.mjs` · `tests/view/scene-fight-end.test.mjs`; Slice 28 — `tests/view/map-lines.test.mjs` · `tests/view/maps-record.test.mjs` · `tests/view/map-page.test.mjs`; Slice 29 — `tests/view/end-window.test.mjs` · `tests/view/tabs-area.test.mjs` · `tests/view/gear-words.test.mjs` · `tests/view/chronicle-game.test.mjs`; Slice 21 — `tests/view/map-catalog.test.mjs` · `tests/view/catalog-lines.test.mjs`. The game shows the new turns with the old words and pictures, so the walk of To do 1 to 9 is left to Slice 16 for the chronicle and to Slice 25 for the scene. A comment in `src/browser/sim/combat.ts` (about line 269) still names „Parowanie” as a branch that weakens a blow, and takes its true wording.
- **Change:** `src/browser/sim/combat.ts` · `src/browser/sim/combat-spells.ts` · `src/browser/sim/enchanting.ts` · `src/browser/sim/worn.ts` · `src/browser/sim/types.ts` · `src/browser/sim/data/creatures.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/branch-effects.ts` · `tests/sim/fight-turns.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `src/browser/sim/combat-pieces.ts` · `src/browser/sim/program.ts:740-766` the choice of a rule in a fight · `src/browser/sim/types.ts:300-430` the record of a fight · `.runs/task-cycles/walka-z-zapowiedzia/task.md:28-50` To do, items 1 to 10 · Foundation entries, row 1 · Foundation entries, row 2 · Foundation entries, row 5 · Foundation entries, row 6 · Foundation entries, row 8 · Foundation entries, row 11 · Foundation entries, row 12 · Foundation entries, row 17 · Foundation entries, row 18 · Foundation entries, row 19 · Foundation entries, row 22 · Foundation entries, row 23 · `foundations/decisions.md:7882-7938` D-140 · `foundations/decisions.md:8011-8039` D-144 · `foundations/decisions.md:8068-8091` D-146 · `foundations/decisions.md:16312-16347` D-791 · `foundations/decisions.md:8992-9013` D-581 · `foundations/decisions.md:8278-8295` D-582 · `foundations/decisions.md:16134-16145` D-1021 · `foundations/decisions.md:16078-16132` D-481 · `foundations/invariants.md:248-262` program-rule-pick
- **Model:** strongest — the whole order of a turn changes with every effect that hangs on it, and an error in the order shows only as another number
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/fight-turns.test.mjs`, a case for each rule of the Goal; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/fight-turns.test.mjs tests/sim/opponent-prepares.test.mjs tests/sim/program-rule-pick.test.mjs tests/sim/encounter-turns.test.mjs tests/sim/import-cycles.test.mjs tests/sim/content-identifiers.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 6 · Slice 1 · Foundation entries, row 1 · Foundation entries, row 2 · Foundation entries, row 5 · Foundation entries, row 6 · Foundation entries, row 8

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Tura walki to zapowiedź zwierzęcia, czynność postaci i wykonanie zapowiedzianego ruchu. — see the entry of the plan table row that names this row
- Settlements to record, row 2 — Zwierzę powtarza stały ciąg ruchów z danych, bez losowania; ruch jest zwykłym ciosem, mocnym ciosem albo osłoną. — see the entry of the plan table row that names this row
- Settlements to record, row 3 — Odskok unika całego mocnego ciosu i nie zmniejsza zwykłego. — see the entry of the plan table row that names this row
- Settlements to record, row 4 — W osłonę nie trafiają broń, rzut i „Iskra”, a kopnięcie przewraca. — see the entry of the plan table row that names this row
- Settlements to record, row 5 — Stracone tury to jeden skutek, liczony od następnej tury i nieodnawiany, póki trwa. — see the entry of the plan table row that names this row
- Settlements to record, row 10 — „Parowanie”, „Kop w łapę” i „Zwinny odskok” znikają bez zastępstwa. — see the entry of the plan table row that names this row
- Settlements to record, row 11 — „Podcięcie”, „Kontra”, „Rozbłysk”, „Dłuższy szron” i „Kruchy lód” działają jak w punkcie 10. — see the entry of the plan table row that names this row
- Settlements to record, row 12 — „Rzuć” zadaje dwa razy tyle, co rzucona broń. — see the entry of the plan table row that names this row
- Settlements to record, row 16 — „Podcięcie” ma jedną rangę za 3 punkty. — see the entry of the plan table row that names this row
- Settlements to record, row 18 — Cios, który chybił, niczego nie zużywa. — see the entry of the plan table row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-1240, a creature repeats one fixed sequence of moves from the game's data, with no draw and no condition, from its first move in every fight; a move is an ordinary blow, a strong blow or a guard; the numbers of the three creatures — D-1240
- Foundation entries, row 2 — D-1241, „Uderz”, „Rzuć” and „Iskra” miss a creature in its guard, „Iskra” with „Rozbłysk” excepted, and „Kopnij” wounds it and topples it so that it loses the next turn; „Żar”, „Szron” and „Zawierucha” act through a guard — D-1241
- Foundation entries, row 5 — D-140, a turn has three steps: the creature announces, the character acts, the creature carries out what it announced, also when it attacked; the first strike of the attacker, the exception of „Rozbłysk”, the slowing and the lasting weakening go; the creature acts by its fixed sequence and not by pairs of condition and action; „loses turns” is one effect counted from the next turn and not renewed while it lasts, and a lost turn puts the move off and does not skip it — D-140
- Foundation entries, row 6 — D-141, a blow that missed counts against nothing, Otulina with „Druga skóra” among it — D-141
- Foundation entries, row 8 — D-144, „Odskocz” makes a strong blow miss whole and lowers no other; the waiting reduction goes; the protection of the shield and the breastplate is one sum; the numbers and rules of the wolf leave for Foundation entries, row 1 — D-144
- Foundation entries, row 11 — D-151, conditions are the character's alone; the creature chooses nothing — D-151
- Foundation entries, row 12 — D-193, a dodge has its effect when a strong blow missed by it — D-193
- Foundation entries, row 17 — D-498, „Parowanie”, „Kop w łapę” and „Zwinny odskok” are gone with nothing in their place; „Podcięcie” has one rank for 3 points and takes two turns instead of one; „Kontra” wounds only where the dodge avoided a strong blow, at the prices 2, 2 — D-498
- Foundation entries, row 18 — D-581, „Dłuższy szron” is one more lost turn a rank; „Kruchy lód” acts on a creature that loses turns for any reason — D-581
- Foundation entries, row 19 — D-582, „Szron” takes one turn; neither „Szron” nor „Zawierucha” is cast while the creature loses turns — D-582
- Foundation entries, row 22 — D-774, a throw deals twice the damage of the piece; into a guard it misses and the piece is lost as always — D-774
- Foundation entries, row 23 — D-791, the frost of a weapon takes one turn and waits while the creature loses turns; „płomyk” waits on where a blow missed; no power acts at a blow that bounced off a guard — D-791

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:28-50`

1. Każda tura walki ma trzy kroki: zwierzę zapowiada ruch, postać robi swoje, zwierzę wykonuje zapowiedziany ruch. Tak samo jest, gdy postać została napadnięta. Zwierzę pokonane czynnością postaci nie wykonuje ruchu.
2. Zwierzę powtarza w kółko stały ciąg ruchów z danych gry, bez losowania i bez warunków, od pierwszego ruchu w każdej walce. Liczby startowe:

   | Zwierzę | Zdrowie | Ciąg ruchów |
   |---|---|---|
   | wilk | 36 | ugryzienie 6 (zwykły cios) → skok 16 (mocny cios) → krąży (osłona) |
   | niedźwiedź | 90 | cios łapą 9 (zwykły cios) → cios łapą 9 (zwykły cios) → przygniecenie 30 (mocny cios) |
   | lis | 48 | ukąszenie 9 (zwykły cios) → uskakuje (osłona) |

3. „Odskocz” sprawia, że mocny cios w tej turze chybia w całości: nie rani i niczego nie zużywa: ani tarczy, ani napierśnika, ani Otuliny z „Drugą skórą”, ani osłabienia z „płomyka” na broni. Zwykłego ciosu nie zmniejsza. Wprawę daje tylko odskok, po którym mocny cios chybił.
4. W zwierzę w osłonie nie trafiają „Uderz”, „Rzuć” i „Iskra”: nie ranią, nie dają wprawy i nie uruchamiają mocy zaklętej broni. „Uderz” nie zużywa wtedy broni. Rzucona broń przepada jak zawsze, a „Iskra” zabiera energię.
5. „Kopnij” w zwierzę w osłonie rani je jak zwykle i przewraca: zwierzę traci następną turę. W innej chwili „Kopnij” tylko rani.
6. „Traci tury” to jeden skutek, niezależnie od źródła: przewrócenie, „Zawierucha” (2 tury), „Szron” (1 tura) i szron z broni (1 tura). Liczy się od następnej tury, więc ruch już zapowiedziany dochodzi do skutku. Zwierzę, które traci turę, niczego nie zapowiada, a potem wraca do ruchu, który wypadłby w tej turze: stracona tura odkłada ruch, a go nie kasuje. Póki skutek trwa, „Zawieruchy” i „Szronu” nie da się rzucić, a szron z broni czeka.
7. „Żar”, „Szron” i „Zawierucha” działają także na zwierzę w osłonie. Ogień z „Żaru” zabiera zdrowie tuż przed ruchem zwierzęcia, jak dziś: pierwszy raz w turze rzucenia, także w turze, którą zwierzę traci. Tak samo ogień z broni.
8. „Rzuć” zadaje dwa razy tyle, co rzucona broń, zamiast trzech.
9. Ochrona tarczy i napierśnika to jedna suma odejmowana od ciosu. Tarcza sama może zatrzymać cały cios, a napierśnik nie zdejmuje go do zera, jak dziś.
10. Gałęzie umiejętności:
    - „Parowanie”, „Kop w łapę” i „Zwinny odskok” znikają, a z nimi czynność „Kopnij w łapę” i jej ikona, także rysunek z zadania a private note, jeśli weszło ono wcześniej;
    - „Podcięcie” ma jedną rangę za 3 punkty: kopnięte w osłonie zwierzę traci dwie tury zamiast jednej;
    - „Kontra” rani tylko wtedy, gdy odskok uniknął mocnego ciosu, dalej bez tarczy w ręce, i otwiera się od poziomu 1 zamiast 4;
    - „Dłuższy szron” daje jedną straconą turę więcej za rangę;
    - „Kruchy lód” wzmacnia „Iskrę” w zwierzę, które traci tury, niezależnie od powodu;
    - „Rozbłysk”: „Iskra” trafia także w zwierzę w osłonie, a pierwszeństwo w turze znika.
