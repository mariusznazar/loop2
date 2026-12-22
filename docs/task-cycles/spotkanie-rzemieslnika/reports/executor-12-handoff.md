# Handoff: executor of slice 12 (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: ba10d48dc978b95c56c391d206d9f4f7dd1fd28a
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-12-report.md` - this absolute path; every file you write or edit, source files included, lies under the worktree: begin each path of Read, Edit and Write with the worktree's path, never under the main checkout `` outside `.runs/worktrees/`, nor `.runs/`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-12/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- Before each commit run, besides your slice's checks, `npx prettier --check` and `npx eslint` on the files you changed, and `python -B .the-way/elements/common/foundation_check.py` (a line `decision:` of a test must quote from the start of a sentence).
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 12 — a character without nature energy, and a character of a chosen archetype, in the simulation

- **Goal:** „Energia natury poniżej” never holds in a map run whose character has no nature energy, whatever number the rule has, and the rule stays in the repertoire (Foundation entries, row 18). Every start of a map run passes on whether the archetype's data give nature energy: the manual run, the earning loop, the judging on twelve seeds and the balance instrument. `createCharacter` takes an optional archetype as its last argument, by default the one it makes today, and refuses one the Understanding does not know. A new test shows the acceptance criterion of the task: with the full Understanding, a craftsman's rules of its survival actions start and its rules with the mage's spells are passed over. A new game has no craftsman yet and no control makes one, so the running product does not show this before slice 24, which lets the player create the craftsman; slice 25, the walk of a craftsman, takes the walk over, with these requirements of the task: *To do* 2, as far as the condition goes. Limits: the mage's play does not change; the calls gain an argument and no function is moved or rebuilt, so the pair of identical full `progression` measurements is not needed.
- **Change:** `src/browser/sim/program.ts` · `src/browser/sim/game.ts` · `src/browser/sim/loop.ts` · `src/browser/sim/judging.ts` · `balance/engine.mjs` · `tests/sim/craftsman-run.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-balance-instrument.md` · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:28-28` To do, point 2 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:57-60` Acceptance criteria · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:314-314` Settlements to record, item 11 · `foundations/decisions.md:7859-7882` D-175, changed by Foundation entries, row 18 · `foundations/decisions.md:7884-7907` D-176 · `foundations/decisions.md:8273-8287` D-377 · `foundations/decisions.md:8614-8645` D-119 · `foundations/decisions.md:8647-8688` D-120, changed by Foundation entries, row 22 · `foundations/decisions.md:9348-9374` D-126 · `foundations/decisions.md:9416-9441` D-376 · `foundations/decisions.md:9493-9524` D-491 · `foundations/decisions.md:6694-6718` D-52, changed by Foundation entries, row 38 · `foundations/invariants.md:958-966` nature-energy-range · `foundations/invariants.md:1448-1456` instrument-game-agreement · `tests/sim/understanding-fixture.mjs` · `src/browser/sim/run.ts:1-260` the options of newMapRun
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/craftsman-run.test.mjs`, written first, failing: the condition with a number over 100, in „any” and „all”, in each kind of run; the acceptance criterion; the refused archetype · `npm test -- tests/sim/body.test.mjs` · `npm test -- tests/sim/character-team.test.mjs` · `npm test -- tests/sim/judging.test.mjs` · `npm test -- tests/balance/agreement.test.mjs` · `npm test -- tests/balance/engine.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `npm run build`
- **Depends on:** Slice 10 · Foundation entries, row 18

Rows of the task's *Settlements to record* that the section above names:
- row 8 — Gdy Zrozumienie zna dwa archetypy, otwarty kafelek „+ nowa postać” ma wybór archetypu — po jednym polu z ikoną i nazwą, w kolejności poznania, z magiem wybranym na start; przy jednym archetypie kafelek wygląda jak dziś. [Dopisek, wynika z Q15 c: na start wybrany jest pierwszy archetyp listy — w każdej grze, którą robi sama gra, to mag, a inny może nim być tylko we wczytanym zapisie, którego lista nie zaczyna się od maga.]
- row 11 — U postaci bez energii natury warunek „Energia natury poniżej” nigdy nie jest spełniony, a reguła z nim zostaje w repertuarze.
- row 13 — Reguła z czynnością, której archetyp postaci przejścia nie uczy, podaje powód „robi to {archetyp}” zamiast „jeszcze nieodkryte”, w kolejności zaraz po „jeszcze nieodkryte: {name}”, przed „gałąź niewykupiona”.


## Foundation entries, current ranges

- D-175: foundations/decisions.md:7915-7938
- D-176: foundations/decisions.md:7939-7963
- D-377: foundations/decisions.md:8329-8344
- D-119: foundations/decisions.md:8667-8699
- D-120: foundations/decisions.md:8700-8742
- D-126: foundations/decisions.md:9453-9480
- D-376: foundations/decisions.md:9521-9547
- D-491: foundations/decisions.md:9598-9630
- D-52: foundations/decisions.md:6744-6776
- nature-energy-range: foundations/invariants.md:957-966
- instrument-game-agreement: foundations/invariants.md:1447-1456
- Foundation entries, row 18: D-175, foundations/decisions.md:7915-7938
- Foundation entries, row 22: D-310, foundations/decisions.md:11484-11524
- Foundation entries, row 22: D-120, foundations/decisions.md:8700-8742
- Foundation entries, row 38: D-52, foundations/decisions.md:6744-6776

## Passages of the task and the spec your Read names, word for word

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:28-28 To do, point 2

2. Postać bez energii natury (Q7 a): wiersz ciała jej przejścia kończy się bez komórki „Energia natury”, więc ma trzy komórki — temperaturę, sytość i zdrowie — każdą dalej jako przycisk z objaśnieniem (D-509, D-450); warunek „Energia natury poniżej” u takiej postaci nigdy nie jest spełniony. Warunek zostaje w jej repertuarze, jak dziś, bo warunki nie zależą od archetypu, więc reguła z nim nie jest pomijana (D-126 pomija regułę tylko za część warunku spoza repertuaru), tylko jej pasek stoi ciemny, bez powodu (D-308); w liście warunków „którykolwiek” inna część może regułę uruchomić, w liście „wszystkie” — nigdy (D-491). Przykład: „Energia natury poniżej 30 → Jedz” u rzemieślnika nigdy nie rusza. Rozstrzyga o tym archetyp postaci, nie liczba. Pole `natureEnergy` zostaje w stanie przejścia każdej postaci, bo zapisane przejście go wymaga (`MAP_RUN_KEYS` w `src/browser/sim/saved-game.ts`); u rzemieślnika przejście zaczyna się z pełnym 100, jak dziś, ale żaden warunek ani ekran tej liczby nie czyta. Samo 100 nie dałoby „nigdy”: edytor przyjmuje próg od 0 do 100, ale wczytanie bierze z zapisanego programu każdą liczbę (`storedReading` w `src/browser/sim/program-check.ts`; D-213), a warunek porównuje `run.natureEnergy < condition.value`, więc próg 101 byłby spełniony. Przejście nie zna dziś archetypu swojej postaci (`newMapRun` w `src/browser/sim/run.ts` dostaje jej numer, cechy, umiejętności i rzeczy), więc musi dostać to, czy postać ma energię natury — tak samo w przejściu ręcznym, w pętli zarobkowej, w ocenie na 12 ziarnach i w przyrządzie balansu (`startOf` w `balance/engine.mjs`).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:57-60 Acceptance criteria

### Acceptance criteria

- Rzemieślnik w przejściu ma w repertuarze czynności swoich ośmiu umiejętności przetrwania i żadnego czaru maga: reguły z czynnościami przetrwania u niego ruszają, a reguły z czarami maga symulacja pomija (D-126); sprawdza to test symulacji, bo przejście mapy, na której ciało stygnie, rzemieślnikiem sprawdza dopiero zadanie 5 (Q1 a, słaby punkt).


### .runs/task-cycles/spotkanie-rzemieslnika/task.md:314-314 Settlements to record, item 11

| 11 | U postaci bez energii natury warunek „Energia natury poniżej” nigdy nie jest spełniony, a reguła z nim zostaje w repertuarze. | sentence of D-175 | Q7 a — wybór człowieka | czy warunek jest zawsze spełniony, nigdy, czy leży poza repertuarem |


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
