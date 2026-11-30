# Handoff — the executor of slice 24 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 24** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `9feeb556946cc42f5f0d4eff3c2893d32ed58b5c`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-24-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-24/` of the worktree.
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

### Slice 24 — Rozbłysk: the character first in every turn, and the record that holds the order

- **Goal:** (Added by the orchestrator after slice 10's question, in the place of an executor's widening of slice 10: option b of `reports/executor-10-report.md` section "Questions"; made after slice 10, before slice 11.) With the branch „Rozbłysk” bought, the character acts first in every turn of an encounter, attacked or not (*To do* 8; D-140's changed sentence), and „Zawierucha” with „Rozbłysk” takes the creature's action of the same turn too (*To do* 5), the turn ending early — with no creature action — where the character's action beats the wolf or flees by „Podmuch” (the glossary term „combat turn”). The record of the encounter holds the order: `CombatResult` in `src/browser/sim/types.ts` gains `characterFirst: boolean` (one order for the whole encounter, since the branch gives it to every turn), and `CombatExchange.creatureAction` may be null — only in the last exchange of a result with `characterFirst` true and the outcome `creatureDefeated` or `characterFled`. `src/browser/sim/saved-game.ts` loads both inside version 15 (no save of version 15 exists outside this branch; no second raise), and refuses `characterFirst: true` for a character without „Rozbłysk”, a null creature part anywhere else and a non-boolean, each as shape, with crafted-value cases in `tests/sim/saved-game-spells.test.mjs`. `src/browser/sim/combat.ts` and `src/browser/sim/combat-spells.ts` apply the order (`creatureTurn` and `characterTurn` of slice 10 take and return the fight; `losingTurn` takes the creature action of the same turn where the character is first), kept under the threshold of D-425. Every consumer of the record that reads the creature's part of an exchange adapts to a null part and to the flag (the code of the record's view is slice 15's; this slice leaves the view building and its tests passing). The test file this slice writes, `tests/sim/rozblysk.test.mjs`, goes into `tap.testFiles` of `stryker.config.json`.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/combat.ts` · `src/browser/sim/combat-spells.ts` · `tests/sim/rozblysk.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/combat-spells.test.mjs` · `stryker.config.json`
- **Read:** `.runs/task-cycles/czary-maga/task.md:32-32` To do · `.runs/task-cycles/czary-maga/task.md:35-35` To do · `.runs/task-cycles/czary-maga/task.md:238-239` Settlements to record · `.runs/task-cycles/czary-maga/spec.md:138-181` Decisions · D-140 · D-141 · D-146 · D-147 · D-144 · D-206 · `foundations/glossary.md:174-178` combat turn · `foundations/invariants.md:1048-1057` save-version · `foundations/part_map.md:34-65` simulation · the plan's Foundation entries D-140 and D-146 and the glossary term „combat turn” · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md`
- **Model:** strongest — it designs the order of the turns and the shape of the record at the trust boundary
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm run build`, then `node scripts/test-node-file.mjs tests/sim/rozblysk.test.mjs` written first and failing (with „Rozbłysk” the character's first action before the wolf's bite in every turn of an attacked encounter; the character's action beating the wolf or fleeing by „Podmuch” in a turn with no creature action; „Zawierucha” with „Rozbłysk” taking the creature's action of the same turn and the next one; the record holding `characterFirst`) · `node scripts/test-node-file.mjs tests/sim/combat-spells.test.mjs` · `node scripts/test-node-file.mjs tests/sim/saved-game-spells.test.mjs` · `node scripts/test-node-file.mjs tests/sim/saved-game.test.mjs` · `node scripts/test-node-file.mjs tests/sim/combat.test.mjs` · `node scripts/test-node-file.mjs tests/view/combat-line.test.mjs` · `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` · `python -B scripts/test.py tests/quality/test_function_and_file_size.py` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 10

Rows of the task's *Settlements to record* that the section above names:


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:32-32` To do

```text
5. „Podmuch” i „Zawierucha” (pytanie Q2, punkty 4 i 5): „Podmuch” to czynność walki bez celu, która kończy starcie bez pokonanego stworzenia, a po takiej ucieczce następna napaść może przyjść już po połowie karencji mapy (D-142, D-146); „Zawierucha” to czynność walki, którą otwiera gałąź Podmuchu: stworzenie traci dwie najbliższe tury, a starcie trwa (D-140). Stracone tury to dwie najbliższe czynności stworzenia, których jeszcze nie było po rzuceniu czaru — z „Rozbłyskiem”, przy którym postać działa w turze pierwsza, także czynność stworzenia z tej samej tury; każda stracona tura liczy się do limitu tur starcia (D-146). Zawierucha rzucona, gdy stracone tury jeszcze czekają, ustawia je znowu na dwie i nie dodaje do nich, jak odskok odświeża zmniejszenie (D-144: „Another dodge refreshes that reduction”). Po ucieczce Podmuchem napaść może przyjść w minucie, w której od końca tego starcia minęło więcej niż pół karencji mapy — to samo ostre porównanie co przy pełnej karencji (D-142; `src/browser/sim/run.ts`, `run.minute - run.attackCooldownStart > attacker.cooldownMinutes`). Starcie zakończone Podmuchem ma w zapisie starcia własny wynik, inny niż odejście stworzenia po limicie tur, bo po nim karencja jest połowiczna (D-146, D-147). Słowa w zapisie starcia (pytanie Q8, punkt 1), w kształcie dzisiejszych zdań („Wilk gryzie: −7”, „Mag uderza patykiem: wilk 18/24”, „Wilk odszedł.”, `src/browser/view/combat-line.ts`): „Mag rzuca iskrę: wilk 18/24”, „Mag rzuca podmuch: wilk 24/24”, „Mag rzuca zawieruchę: wilk 24/24”, ze słowem czynności małą literą, jak kod gry pisze je dziś w tym zdaniu; tura, którą stworzenie traci przez Zawieruchę — „Wilk zbiera się z ziemi”; koniec starcia po Podmuchu — „Wilk odleciał — starcie przerwane.”; przy innym stworzeniu stoi jego nazwa, jak w dzisiejszych zdaniach.
```

### `.runs/task-cycles/czary-maga/task.md:35-35` To do

```text
8. Drzewa i gałęzie (pytanie Q2, punkt 8; progi wprawy jak w starej grze): „Rzucanie czaru Otulina” — progi 5 · 15 · 35, gałęzie „Dłuższa otulina” (+20 minut Otuliny na stopień, ceny 1 · 1), „Tańsza otulina” (−5 energii natury na stopień, ceny 1 · 1) i „Druga skóra” (nie liczba: Otulina nie mija z czasem, a pęka po 3 ciosach, cena 3); „Rzucanie czaru Iskra” — 10 · 30 · 70, „Mocniejsza iskra” (punkt 4, ceny 1 · 1 · 1) i „Rozbłysk” (nie liczba: pierwszy cios starcia zawsze należy do postaci, także gdy na nią napadnięto, cena 3; D-140); „Rzucanie czaru Podmuch” — 5 · 15 · 30, „Zawierucha” (cena 3); „Rzucanie czaru Wyczucie” — 10 · 30 · 70, „Dalsze wyczucie” (+1 krok promienia na stopień, ceny 1 · 2) i „Szersze wyczucie” (+1 kafelek odsłonięty naraz na stopień, ceny 1 · 2); „Rzucanie czaru Odnowa” — 5 · 15 · 35, „Głębsza odnowa” (+2 cofnięte ciosy na stopień, ceny 1 · 1 · 1). Drzewo każdego nowego czaru stoi wśród predyspozycji Maga żywiołów (`src/browser/sim/data/archetypes.ts`, `predispositions`), bo czynność, którą rozwija umiejętność spoza predyspozycji archetypu, jest dla postaci zamknięta (D-120). Drzewa stoją na ekranie Postać i w Wiedzy tak jak pozostałe (D-199, D-416); gałęzie, które nie są liczbą — „Druga skóra”, „Rozbłysk” i „Zawierucha” — stoją tam jak „Obchód”, „Czysty płomień”, „Zwiad” i „Ucisk”: z ceną, bez wartości „teraz → po kupnie” i bez linii stopni. Przy „Drugiej skórze” do 3 ciosów liczy się każdy cios stworzenia, także ten, który odskok zmniejszył do zera (D-144: „the strike consumes it with damage floored at zero”; stara gra, `src/sim/combat.ts`: „Każdy cios, który doszedł, zdejmuje jeden.”, odejmowane przy każdym ciosie stworzenia), a Otulina nie zmniejsza obrażeń. Z „Rozbłyskiem” postać działa pierwsza w każdej turze starcia, nie tylko w pierwszej (D-140; `src/browser/sim/combat.ts`, `resolveCombat`: w każdej turze działa najpierw stworzenie, które napadło, potem postać — „Rozbłysk” zamienia tę kolejność na całe starcie; stara gra, `src/sim/data/skills.ts`: „postać ma pierwszą turę każdego starcia”), a zapis starcia (D-147) podaje czynności w kolejności, w jakiej zaszły. Każdy dokonany czar daje jedną wprawę drzewu, które rozwija, czary walki w minucie, w której starcie się rozstrzyga (D-193). Pięć nowych drzew stoi w danych umiejętności i w predyspozycjach po drzewach, które już są, w kolejności tego punktu, jak w danych starej gry, gdzie drzewa czarów stoją na końcu. Opisy gałęzi na ekranie Postać i w Wiedzy (pytanie Q8, punkt 2): „Dłuższa otulina” — „Otulina trwa dłużej”; „Tańsza otulina” — „Otul kosztuje mniej energii natury”; „Druga skóra” — „Otulina nie mija z czasem, pęka po 3 ciosach”; „Mocniejsza iskra” — „Większe obrażenia Iskrą”; „Rozbłysk” — „Pierwszy cios starcia zawsze należy do postaci, także napadniętej”; „Zawierucha” — „Odbiera stworzeniu dwie najbliższe tury, a starcie trwa”; „Dalsze wyczucie” — „Wyczucie sięga dalej”; „Szersze wyczucie” — „Więcej pól odsłoniętych jednym Wyczuciem”; „Głębsza odnowa” — „Odnowa cofa więcej ciosów zużycia”. Jednostka przy wartości „teraz → po kupnie”, jedna stała na gałąź, jak dziś (pytanie Q8, punkt 3): „Dłuższa otulina” „min” (60 → 80 → 100), „Tańsza otulina” „energii natury” (25 → 20 → 15), „Mocniejsza iskra” „obrażeń” (6 → 8 → 10 → 12), „Dalsze wyczucie” „kroki” (2 → 3 → 4), „Szersze wyczucie” „szt.” (1 → 2 → 3), „Głębsza odnowa” „ciosów” (4 → 6 → 8 → 10).
```

### `.runs/task-cycles/czary-maga/task.md:238-239` Settlements to record

```text
| 7 | W walce mag używa też czarów bez celu: „Iskra” zadaje 6 obrażeń, więcej o 2 za każdy kupiony stopień „Mocniejszej iskry”; „Podmuch” kończy starcie ucieczką; „Zawierucha”, którą otwiera gałąź Podmuchu, odbiera stworzeniu dwie najbliższe tury. | sentence of D-144 | Pytanie Q2, punkty 3, 4 i 5 (Not chosen tam, z drogą 10 obrażeń i +3 na stopień) — wybór Mariusza | ile zadaje Iskra i czy czary walki biorą cel | accepted — wybór Mariusza |
| 8 | Po „Zawierusze” stworzenie traci dwie najbliższe tury, a starcie trwa; z kupionym „Rozbłyskiem” pierwszy cios starcia zawsze należy do postaci, także gdy na nią napadnięto. | sentence of D-140 | Pytanie Q2, punkty 5 i 8 (Not chosen tam) — wybór Mariusza | czy pierwszy cios dalej należy do strony, która napadła, i ile tur traci stworzenie | accepted — wybór Mariusza |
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
- D-146 — `foundations/decisions.md:7244-7268`
- D-147 — `foundations/decisions.md:7269-7302`
- D-144 — `foundations/decisions.md:7147-7192`
- D-206 — `foundations/decisions.md:3918-3970`

Invariants (`foundations/invariants.md`):

- `save-version` — `foundations/invariants.md:1048-1057`

Other ranges:

- `foundations/glossary.md:174-178` combat turn
- `foundations/part_map.md:34-65` simulation

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries D-140 and D-146 and the glossary term „combat turn”

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/coding-simulation-module.md`
- `guidelines/coding-saved-game.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`

## Files and ranges of code or tests your *Read* names



## Every file you change — read it whole before you change it

- `src/browser/sim/types.ts`
- `src/browser/sim/saved-game.ts`
- `src/browser/sim/combat.ts`
- `src/browser/sim/combat-spells.ts`
- `tests/sim/rozblysk.test.mjs`
- `tests/sim/saved-game-spells.test.mjs`
- `tests/sim/combat-spells.test.mjs`
- `stryker.config.json`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.
- The question that made this slice, with the ways the slice-10 executor weighed and its shape: `reports/executor-10-report.md`, section "Questions" (read it). Slice 10's code stands (commits `4ccc24d8`, `23750928`, `9feeb556`): `resolveCombat` is split into `creatureTurn` and `characterTurn` taking and returning the fight; `losingTurn` takes the next creature action not yet come; the three spells are in `src/browser/sim/combat-spells.ts`. Read them as they stand.
- Slice 5's state of the flight and of the lost turn: `reports/executor-5-report.md` (the form it chose). The load reads strictly (own keys, closed lists, a safe integer from 1); your new fields follow the same discipline, with a test per crafted value.
- Every test file you create under `tests/sim/` goes into `tap.testFiles` of `stryker.config.json` (alphabetical place) and you run `python -B scripts/test.py tests/quality/test_mutation_test_selection.py`.
- `src/browser/sim/run.ts` stands at 797 of 800 lines of code: touch it by calls only, and run the test of the rule of size (`python -B scripts/test.py tests/quality/test_function_and_file_size.py`).
- The view `src/browser/view/combat-line.ts` is slice 15's: you only keep it building and its tests passing with a null creature part; where it needs a code change to build, make the smallest one and name it in your report.


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
