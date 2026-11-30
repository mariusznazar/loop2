# Handoff — the executor of slice 10 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 10** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `5a583e24e25b03817ad5e2ce79fb35d847009a8f`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-10-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-10/` of the worktree.
- `cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.
- **Never run the product's full gate**: not `npm test`, not `npm test -- ...` on many files, not `python -B scripts/test.py` with no file. Your checks are the focused ones of your slice's *Checks* (they run one test file: `npm run build`, then `node scripts/test-node-file.mjs <file>`, or `python -B scripts/test.py <file>`). The worktree has no `node_modules` of its own: link or install as the product's rules give (`AGENTS.md`, `guidelines/coding.md`), in your own directory or in the worktree where a check needs it and git ignores it.
- A command that may run longer than four minutes runs in the background; one not ended 30 minutes after it started is stopped and reported as unfinished.

## The answers of step 4 of the cycle
- Trust boundary: **yes** (`src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`). Slices that touch those files are reviewed by an agent of their own; check crafted input at the boundary where your slice touches it.
- Irreversible operation: no.
- A reviewed spec exists: `.runs/task-cycles/czary-maga/spec.md`; the foundation entries of the plan are written (commits `58718f34`, `50511556`, `b00bdf42`, before slice 1); the decisions you read are the ones now in the log.
- The tests of earlier slices the plan says it leaves failing stand in the *Goal* of the slice that makes them pass; you decide by a measure on your slice's base (`slice.md`) whether a failing test is your slice's fault.

## Working copies (word for word from the process)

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

## Your section of the plan (word for word from `.runs/task-cycles/czary-maga/plan.md`)

### Slice 10 — the spells of combat

- **Goal:** The three spells of combat act in the turns of an encounter, their code in a new module `src/browser/sim/combat-spells.ts` and `resolveCombat` of `src/browser/sim/combat.ts` calling it, kept under the threshold of D-425 (it stands at 138 of 200 lines) by moving the turn of the creature and the turn of the character into functions of their own. Each turn reads the nature energy as the turns before it left it, so a rule of a spell short of energy is passed over for a later one (D-23); a spell carried out takes its energy in the turn and gives one practice to its tree in the minute of the turns (D-193, spec D2). „Iskra” deals 6 and 2 more a rank of „Mocniejsza iskra” (row 7); „Podmuch” ends the encounter with the result of a flight of slice 5, no beaten attack (rows 9, 10); „Zawierucha” makes the creature lose its next two actions that have not come yet — with „Rozbłysk” that of the same turn too — each lost turn an entry of the record and counted in the limit of turns, a second „Zawierucha” setting the lost turns back to two and adding none (*To do* 5, row 8); with „Rozbłysk” bought the character acts first in every turn of the encounter, attacked or not, and the record gives the actions in the order they took place (D-147); with „Druga skóra” every blow of the creature, one a dodge brought to zero included, takes one of Otulina's blows and the third breaks it, Otulina taking no damage off (*To do* 8). The result gives the energy and the Otulina its turns left, and `finishMinute` of `src/browser/sim/run.ts` writes them to the map run with health in the minute of the turns; after a flight the next attack may come in a minute in which more than half the map's cooldown has passed since the end of that encounter, by the same strict comparison as the full cooldown (row 10, D-142 changed). `run.ts` gains only the calls.
- **Change:** `src/browser/sim/combat-spells.ts` · `src/browser/sim/combat.ts` · `src/browser/sim/run.ts` · `tests/sim/combat-spells.test.mjs`
- **Read:** `.runs/task-cycles/czary-maga/task.md:31-32` To do · `.runs/task-cycles/czary-maga/task.md:35-35` To do · `.runs/task-cycles/czary-maga/task.md:238-241` Settlements to record · `.runs/task-cycles/czary-maga/spec.md:138-181` Decisions · `foundations/decisions.md:6999-7245` D-140 · D-141 · D-142 · D-143 · D-144 · D-145 · D-146 · D-147 · `foundations/decisions.md:5797-5809` D-71 · `foundations/decisions.md:7460-7482` D-193 · `foundations/decisions.md:8240-8291` D-23 · `foundations/glossary.md:174-178` combat turn · `foundations/invariants.md:165-197` map-run-repeatability · simulation-randomness · action-in-progress · `foundations/part_map.md:34-65` simulation · the plan's Foundation entries D-144, D-140, D-146, D-142, D-141, D-71, D-150, D-58 and combat turn · `src/browser/sim/types.ts:140-210` · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md`
- **Model:** strongest — it designs the lost turns, the flight, the order of the turns under „Rozbłysk” and the energy of the turns inside one resolution
- **Risk:** none
- **Checks:** `npm run build`, then `node scripts/test-node-file.mjs tests/sim/combat-spells.test.mjs` written first and failing („Iskra” dealing 6, and 8 with a rank of „Mocniejsza iskra”; a mage with 15 energy carrying out one „Iskra” at 10 and passing its next rule of „Iskra” for the next, the energy 5 after the turns; „Podmuch” ending the encounter with the flight, no beaten attack, and the next attack possible from the first minute past half the cooldown and not in it; „Zawierucha” taking the wolf's next two actions, with „Rozbłysk” that of its own turn, each counted in the 40 turns, a second one setting them back to two; „Rozbłysk” giving the mage the first action of every turn; „Druga skóra” broken by the third bite, a bite brought to 0 by a dodge counted; one practice for each spell carried out) · `node scripts/test-node-file.mjs tests/sim/combat.test.mjs` · `node scripts/test-node-file.mjs tests/sim/encounters.test.mjs` · `node scripts/test-node-file.mjs tests/sim/gear-combat.test.mjs` · `node scripts/test-node-file.mjs tests/sim/otulina.test.mjs` · `python -B scripts/test.py tests/invariants/test_action_in_progress.py` · `python -B scripts/test.py tests/invariants/test_map_run_repeatability.py` · `python -B scripts/test.py tests/invariants/test_simulation_randomness.py` · `python -B scripts/test.py tests/quality/test_function_and_file_size.py` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9

Rows of the task's *Settlements to record* that the section above names:
- row 7 — W walce mag używa też czarów bez celu: „Iskra” zadaje 6 obrażeń, więcej o 2 za każdy kupiony stopień „Mocniejszej iskry”; „Podmuch” kończy starcie ucieczką; „Zawierucha”, którą otwiera gałąź Podmuchu, odbiera stworzeniu dwie najbliższe tury. — D-144
- row 8 — Po „Zawierusze” stworzenie traci dwie najbliższe tury, a starcie trwa; z kupionym „Rozbłyskiem” pierwszy cios starcia zawsze należy do postaci, także gdy na nią napadnięto. — D-140
- row 9 — „Podmuch” kończy starcie bez pokonanego stworzenia: napaść zostaje niepokonana. — D-146
- row 10 — Po ucieczce „Podmuchem” następna napaść może przyjść po połowie karencji mapy, licząc od końca tego starcia. — D-142


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:31-32` To do

```text
4. „Iskra” (pytanie Q2, punkt 3): czynność walki bez celu, 6 obrażeń; gałąź „Mocniejsza iskra” dodaje 2 obrażenia na stopień, więc w pełni wykupiona Iskra zadaje 12.
5. „Podmuch” i „Zawierucha” (pytanie Q2, punkty 4 i 5): „Podmuch” to czynność walki bez celu, która kończy starcie bez pokonanego stworzenia, a po takiej ucieczce następna napaść może przyjść już po połowie karencji mapy (D-142, D-146); „Zawierucha” to czynność walki, którą otwiera gałąź Podmuchu: stworzenie traci dwie najbliższe tury, a starcie trwa (D-140). Stracone tury to dwie najbliższe czynności stworzenia, których jeszcze nie było po rzuceniu czaru — z „Rozbłyskiem”, przy którym postać działa w turze pierwsza, także czynność stworzenia z tej samej tury; każda stracona tura liczy się do limitu tur starcia (D-146). Zawierucha rzucona, gdy stracone tury jeszcze czekają, ustawia je znowu na dwie i nie dodaje do nich, jak odskok odświeża zmniejszenie (D-144: „Another dodge refreshes that reduction”). Po ucieczce Podmuchem napaść może przyjść w minucie, w której od końca tego starcia minęło więcej niż pół karencji mapy — to samo ostre porównanie co przy pełnej karencji (D-142; `src/browser/sim/run.ts`, `run.minute - run.attackCooldownStart > attacker.cooldownMinutes`). Starcie zakończone Podmuchem ma w zapisie starcia własny wynik, inny niż odejście stworzenia po limicie tur, bo po nim karencja jest połowiczna (D-146, D-147). Słowa w zapisie starcia (pytanie Q8, punkt 1), w kształcie dzisiejszych zdań („Wilk gryzie: −7”, „Mag uderza patykiem: wilk 18/24”, „Wilk odszedł.”, `src/browser/view/combat-line.ts`): „Mag rzuca iskrę: wilk 18/24”, „Mag rzuca podmuch: wilk 24/24”, „Mag rzuca zawieruchę: wilk 24/24”, ze słowem czynności małą literą, jak kod gry pisze je dziś w tym zdaniu; tura, którą stworzenie traci przez Zawieruchę — „Wilk zbiera się z ziemi”; koniec starcia po Podmuchu — „Wilk odleciał — starcie przerwane.”; przy innym stworzeniu stoi jego nazwa, jak w dzisiejszych zdaniach.
```

### `.runs/task-cycles/czary-maga/task.md:35-35` To do

```text
8. Drzewa i gałęzie (pytanie Q2, punkt 8; progi wprawy jak w starej grze): „Rzucanie czaru Otulina” — progi 5 · 15 · 35, gałęzie „Dłuższa otulina” (+20 minut Otuliny na stopień, ceny 1 · 1), „Tańsza otulina” (−5 energii natury na stopień, ceny 1 · 1) i „Druga skóra” (nie liczba: Otulina nie mija z czasem, a pęka po 3 ciosach, cena 3); „Rzucanie czaru Iskra” — 10 · 30 · 70, „Mocniejsza iskra” (punkt 4, ceny 1 · 1 · 1) i „Rozbłysk” (nie liczba: pierwszy cios starcia zawsze należy do postaci, także gdy na nią napadnięto, cena 3; D-140); „Rzucanie czaru Podmuch” — 5 · 15 · 30, „Zawierucha” (cena 3); „Rzucanie czaru Wyczucie” — 10 · 30 · 70, „Dalsze wyczucie” (+1 krok promienia na stopień, ceny 1 · 2) i „Szersze wyczucie” (+1 kafelek odsłonięty naraz na stopień, ceny 1 · 2); „Rzucanie czaru Odnowa” — 5 · 15 · 35, „Głębsza odnowa” (+2 cofnięte ciosy na stopień, ceny 1 · 1 · 1). Drzewo każdego nowego czaru stoi wśród predyspozycji Maga żywiołów (`src/browser/sim/data/archetypes.ts`, `predispositions`), bo czynność, którą rozwija umiejętność spoza predyspozycji archetypu, jest dla postaci zamknięta (D-120). Drzewa stoją na ekranie Postać i w Wiedzy tak jak pozostałe (D-199, D-416); gałęzie, które nie są liczbą — „Druga skóra”, „Rozbłysk” i „Zawierucha” — stoją tam jak „Obchód”, „Czysty płomień”, „Zwiad” i „Ucisk”: z ceną, bez wartości „teraz → po kupnie” i bez linii stopni. Przy „Drugiej skórze” do 3 ciosów liczy się każdy cios stworzenia, także ten, który odskok zmniejszył do zera (D-144: „the strike consumes it with damage floored at zero”; stara gra, `src/sim/combat.ts`: „Każdy cios, który doszedł, zdejmuje jeden.”, odejmowane przy każdym ciosie stworzenia), a Otulina nie zmniejsza obrażeń. Z „Rozbłyskiem” postać działa pierwsza w każdej turze starcia, nie tylko w pierwszej (D-140; `src/browser/sim/combat.ts`, `resolveCombat`: w każdej turze działa najpierw stworzenie, które napadło, potem postać — „Rozbłysk” zamienia tę kolejność na całe starcie; stara gra, `src/sim/data/skills.ts`: „postać ma pierwszą turę każdego starcia”), a zapis starcia (D-147) podaje czynności w kolejności, w jakiej zaszły. Każdy dokonany czar daje jedną wprawę drzewu, które rozwija, czary walki w minucie, w której starcie się rozstrzyga (D-193). Pięć nowych drzew stoi w danych umiejętności i w predyspozycjach po drzewach, które już są, w kolejności tego punktu, jak w danych starej gry, gdzie drzewa czarów stoją na końcu. Opisy gałęzi na ekranie Postać i w Wiedzy (pytanie Q8, punkt 2): „Dłuższa otulina” — „Otulina trwa dłużej”; „Tańsza otulina” — „Otul kosztuje mniej energii natury”; „Druga skóra” — „Otulina nie mija z czasem, pęka po 3 ciosach”; „Mocniejsza iskra” — „Większe obrażenia Iskrą”; „Rozbłysk” — „Pierwszy cios starcia zawsze należy do postaci, także napadniętej”; „Zawierucha” — „Odbiera stworzeniu dwie najbliższe tury, a starcie trwa”; „Dalsze wyczucie” — „Wyczucie sięga dalej”; „Szersze wyczucie” — „Więcej pól odsłoniętych jednym Wyczuciem”; „Głębsza odnowa” — „Odnowa cofa więcej ciosów zużycia”. Jednostka przy wartości „teraz → po kupnie”, jedna stała na gałąź, jak dziś (pytanie Q8, punkt 3): „Dłuższa otulina” „min” (60 → 80 → 100), „Tańsza otulina” „energii natury” (25 → 20 → 15), „Mocniejsza iskra” „obrażeń” (6 → 8 → 10 → 12), „Dalsze wyczucie” „kroki” (2 → 3 → 4), „Szersze wyczucie” „szt.” (1 → 2 → 3), „Głębsza odnowa” „ciosów” (4 → 6 → 8 → 10).
```

### `.runs/task-cycles/czary-maga/task.md:238-241` Settlements to record

```text
| 7 | W walce mag używa też czarów bez celu: „Iskra” zadaje 6 obrażeń, więcej o 2 za każdy kupiony stopień „Mocniejszej iskry”; „Podmuch” kończy starcie ucieczką; „Zawierucha”, którą otwiera gałąź Podmuchu, odbiera stworzeniu dwie najbliższe tury. | sentence of D-144 | Pytanie Q2, punkty 3, 4 i 5 (Not chosen tam, z drogą 10 obrażeń i +3 na stopień) — wybór Mariusza | ile zadaje Iskra i czy czary walki biorą cel | accepted — wybór Mariusza |
| 8 | Po „Zawierusze” stworzenie traci dwie najbliższe tury, a starcie trwa; z kupionym „Rozbłyskiem” pierwszy cios starcia zawsze należy do postaci, także gdy na nią napadnięto. | sentence of D-140 | Pytanie Q2, punkty 5 i 8 (Not chosen tam) — wybór Mariusza | czy pierwszy cios dalej należy do strony, która napadła, i ile tur traci stworzenie | accepted — wybór Mariusza |
| 9 | „Podmuch” kończy starcie bez pokonanego stworzenia: napaść zostaje niepokonana. | sentence of D-146 | Pytanie Q2, punkt 4 (Not chosen tam) — wybór Mariusza | czy ucieczka liczy się jako pokonana napaść w warunku rozwiązania mapy | accepted — wybór Mariusza |
| 10 | Po ucieczce „Podmuchem” następna napaść może przyjść po połowie karencji mapy, licząc od końca tego starcia. | sentence of D-142 | Pytanie Q2, punkt 4 (Not chosen: ucieczka bez skrócenia karencji) — wybór Mariusza | czy po ucieczce karencja jest pełna | accepted — wybór Mariusza |
```

### `.runs/task-cycles/czary-maga/spec.md:138-181` Decisions

```text
### D2. The turns of M+5 take the energy of the combat spells: a sentence of D-141 and of D-71

D-141 changes: the turns take, in M+5, the nature energy of the spells they carry out, as they change
health there, and each turn reads the nature energy as the turns before it in the same encounter left
it, so a mage with 15 energy carries out one „Iskra” at 10 and its next rule with „Iskra” is passed
over for a later one (D-23, row 4). The energy's return by itself still stands still in M+1 through
M+5. The rationale's sentence that the game has no spell of combat gives way to the reason: a combat
spell takes place in its turn (row 4), and the turns take effect together in M+5.

D-71 repeats D-141's standstill and its reason, so it changes with it: in each game minute of combat
the body and the energy's return stand still, and in the last combat minute the turns, as they
resolve, take the nature energy of the combat spells they carry out; its rationale's „the game
having no combat spell today” goes, with the same reason as in D-141.

Ways rejected:

- No entry, reading „nature energy stand still” as its return only — D-141's sentence, its
  *Verification* („nature energy standing still in those minutes”) and its rationale would stay at
  odds with the code, and by D-82 a test written from D-141 would expect energy that does not move.
- The energy taken at the attack minute, or minute by minute in M+1 through M+5 — against row 4 (the
  energy leaves when the spell takes place) and against D-141's one resolution of the turns.
- The energy taken after the encounter, in a minute of its own — the turns read energy that the spells
  before them have not paid yet, and a mage could cast more than it has.

Cost if wrong: one sentence each of D-141 and D-71 and their tests; no saved shape depends on the
wording.

### D3. Otulina stands still in the minutes of combat: in the same entries, D-141 and D-71

*To do* 3 settles that in the minutes of combat Otulina's minutes do not pass and it does not warm,
and no row of *Settlements to record* and no decision says it: D-141's needs standing still exclude the
warmth, but not the passing of Otulina's minutes. D-141 lists Otulina among what stands still in M+1
through M+5, and says that the creature's blows of the turns count against Otulina with „Druga skóra”
in M+5 (*To do* 8: every blow of the creature counts, one a dodge brought to zero too).

D-71, which gives the same minutes of combat in its order of a minute, says it too: Otulina stands
still with the body in each game minute of combat, and in the last combat minute the creature's
blows of the turns count against Otulina with „Druga skóra”.

Way rejected: the sentence in D-58 beside Otulina's warmth (row 5) — D-58 speaks of what cools and
warms the body; the list of what stands still in combat and its tests live in D-141 and D-71, and a
third place would split them.

Cost if wrong: where one sentence stands; no behaviour changes.
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-140 — `foundations/decisions.md:7013-7062`
- D-141 — `foundations/decisions.md:7063-7089`
- D-142 — `foundations/decisions.md:7090-7120`
- D-143 — `foundations/decisions.md:7121-7146`
- D-144 — `foundations/decisions.md:7147-7192`
- D-145 — `foundations/decisions.md:7193-7243`
- D-146 — `foundations/decisions.md:7244-7268`
- D-147 — `foundations/decisions.md:7269-7302`
- D-71 — `foundations/decisions.md:5797-5815`
- D-193 — `foundations/decisions.md:7529-7551`
- D-23 — `foundations/decisions.md:8323-8374`
- D-150 — `foundations/decisions.md:7320-7340`
- D-58 — `foundations/decisions.md:6443-6466`

Invariants (`foundations/invariants.md`):

- `map-run-repeatability` — `foundations/invariants.md:165-175`
- `simulation-randomness` — `foundations/invariants.md:176-186`
- `action-in-progress` — `foundations/invariants.md:187-197`

Other ranges:

- `foundations/glossary.md:174-178` combat turn
- `foundations/part_map.md:34-65` simulation
- `src/browser/sim/types.ts:140-210`

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries D-144, D-140, D-146, D-142, D-141, D-71, D-150, D-58 and combat turn

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/coding-simulation-module.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`

## Files and ranges of code or tests your *Read* names

- `src/browser/sim/types.ts:140-210`

## Every file you change — read it whole before you change it

- `src/browser/sim/combat-spells.ts`
- `src/browser/sim/combat.ts`
- `src/browser/sim/run.ts`
- `tests/sim/combat-spells.test.mjs`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.
- **`src/browser/sim/run.ts` stands at 798 of the 800 lines of code the rule of size allows (D-425; measured at `5a583e24`; the plan's 768 was the base's figure before slices 5 to 9).** Your slice's *Change* includes `run.ts` and `combat.ts`: before you add any line to `run.ts`, make your first commit a move of a part of it out into a module of its own (`src/browser/sim/spells.ts` or a new module) with no change of behaviour and the tests that cover what moves passing; name the move among your choices in the report with the way rejected. Run `python -B scripts/test.py tests/quality/test_function_and_file_size.py` at the end. `resolveCombat` in `combat.ts` stands at 138 of 200: it gains calls only; the new spells' code stands in `src/browser/sim/combat-spells.ts`.
- Carried to you from the review of slice 7 (finding M1): at this commit a program rule with „Podmuch” or „Zawierucha” makes the next fight throw "combat: selected strike has no weapon to strike with", and „Iskra” deals its 6 damage at 0 nature energy and is never paid for — your slice is what makes them act. Re-run the reviewer's probe `.runs/task-cycles/czary-maga/reports/review-7-probe-combat-spells.mjs` before and after, and report both runs. Slice 7 also reported that the energy of the three combat spells is not read inside a fight yet: that is yours (D-141's changed sentence: each turn reads the energy the earlier turns left; the energy leaves when the turns resolve in M+5).
- Slice 8 gave the map run's Otulina; slice 5 the state of the flight, of a lost turn and of the half cooldown (read `reports/executor-5-report.md`'s section on the form it chose). The counts of Otulina blows with „Druga skóra” are yours: every blow of the creature counts, one a dodge brought to 0 included; Otulina does not reduce damage.
- Every test file you create under `tests/sim/` goes into `tap.testFiles` of `stryker.config.json` (alphabetical place); run `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` (allowed as a reach beyond your *Change*).


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
