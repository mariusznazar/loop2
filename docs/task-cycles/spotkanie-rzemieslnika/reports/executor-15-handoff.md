# Handoff: executor of slice 15 (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: 0fedf6af72d87eb8c1702a08bf046b6e91616eba
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-15-report.md` - this absolute path; every file you write or edit, source files included, lies under the worktree: begin each path of Read, Edit and Write with the worktree's path, never under the main checkout `` outside `.runs/worktrees/`, nor `.runs/`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-15/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- Before each commit run, besides your slice's checks, `npx prettier --check` and `npx eslint` on the files you changed, and `python -B .the-way/elements/common/foundation_check.py` (a line `decision:` of a test must quote from the start of a sentence).
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 15 — actions and targets of another archetype stand greyed in the picks

- **Goal:** In a map run the pick of an action and the pick of an item target show what the Understanding knows and the character's archetype does not learn, greyed with „robi to {archetyp}” before any other reason (Foundation entries, row 23); slice 14 brings that reason from the simulation. The cell of an action with an item target is greyed only where the archetype learns it with no target of the data; else the single targets are greyed: for the craftsman „Wytwórz” is open and „Tłuk” in it greyed, „Napraw” greyed whole. Picking an action writes the first target that is not greyed, and where all are, the first known one, as today. Outside a map run the picks follow the editor's offer. A new game has no craftsman yet and no control makes one, so the running product does not show this before slice 24, which lets the player create the craftsman; slice 25, the walk of a craftsman, takes the walk over, with these requirements of the task: *To do* 3.
- **Change:** `src/browser/view/rule-picks.ts` · `src/browser/view/item-target-pick.ts` · `src/browser/view/program-editor.ts` · `tests/view/archetype-picks.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:29-29` To do, point 3 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:315-315` Settlements to record, item 12 · `foundations/decisions.md:11057-11120` D-289, changed by Foundation entries, row 23 · `foundations/decisions.md:11122-11155` D-290 · `foundations/decisions.md:8647-8688` D-120, changed by Foundation entries, row 22 · Foundation entries, row 22 · `tests/sim/understanding-fixture.mjs` · `src/browser/sim/understanding.ts:300-420` editorRepertoire, knownRepertoire, outsideReason
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/archetype-picks.test.mjs`, written first, failing · `npm test -- tests/view/rule-picks.test.mjs` · `npm test -- tests/view/rule-pick-view.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `npm run build`
- **Depends on:** Slice 14 · Foundation entries, row 23

Rows of the task's *Settlements to record* that the section above names:
- row 12 — W przejściu czynność albo cel, których archetyp postaci nie uczy, stoją w wyborze panelu reguły wyszarzone z powodem „robi to {archetyp}”, np. „robi to mag” przy „Otul” u rzemieślnika.
- row 13 — Reguła z czynnością, której archetyp postaci przejścia nie uczy, podaje powód „robi to {archetyp}” zamiast „jeszcze nieodkryte”, w kolejności zaraz po „jeszcze nieodkryte: {name}”, przed „gałąź niewykupiona”.


## Foundation entries, current ranges

- D-289: foundations/decisions.md:11162-11234
- D-290: foundations/decisions.md:11235-11269
- D-120: foundations/decisions.md:8700-8742
- Foundation entries, row 22: D-310, foundations/decisions.md:11484-11524
- Foundation entries, row 22: D-120, foundations/decisions.md:8700-8742
- Foundation entries, row 23: D-289, foundations/decisions.md:11162-11234

## Passages of the task and the spec your Read names, word for word

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:29-29 To do, point 3

3. Czynność, której archetyp postaci przejścia nie uczy (Q8 a, z odpowiedzią a na pytanie zadania 5 o panel reguły): w wyborze czynności w edycji reguły (to, co D-289 nazywa panelem reguły; D-288) w przejściu rzemieślnika każda czynność i każdy cel, które zna Zrozumienie, a których archetyp rzemieślnika nie uczy, stoją wyszarzone z powodem „robi to {archetyp}” — czary maga, a także „Wytwórz” przedmiotów umiejętności „Wytwarzanie prostych narzędzi”, którą w tym zadaniu ma jeszcze tylko mag (punkt 1) — a wiersz reguły z taką czynnością podaje w przejściu ten sam powód zamiast „jeszcze nieodkryte”, w kolejności powodów zaraz po „jeszcze nieodkryte: {nazwa}”, przed „gałąź niewykupiona”. Komórka czynności, która bierze za cel przedmiot, szarzeje z tym powodem tylko wtedy, gdy archetyp nie uczy się jej z żadnym celem z danych gry; gdy uczy się jej choć z jednym, komórka zostaje otwarta, a szarzeją poszczególne cele, bo repertuar otwiera czynność, gdy otwarta jest choć jedna jej para z celem (D-120; `repertoireOf` w `src/browser/sim/understanding.ts`). U rzemieślnika „Wytwórz” jest więc otwarte, bo umie on szczapę, pochodnię, suszoną jagodę i opatrunki, a „Tłuk” stoi w nim wyszarzony z „robi to mag”; „Napraw” szarzeje całe, bo naprawia tylko wyroby umiejętności „Wytwarzanie prostych narzędzi”. Po wybraniu czynności edycja wpisuje do reguły pierwszy znany cel w kolejności danych (`withActionKind` w `src/browser/view/program-editor.ts`); w przejściu ma to być pierwszy cel, który nie jest wyszarzony, a gdy każdy jest — pierwszy znany, jak dziś. W komórce wyboru, w której zachodzi kilka powodów, „robi to {archetyp}” stoi przed każdym innym, bo wybór nie ma nic nieodkrytego (D-289), więc to ta sama kolejność co w wierszu reguły. Powód ma postać „robi to {archetyp}”, ze słowem z danych archetypu, który tej czynności uczy (Q10 b, punkt 14): „robi to mag” przy czarach maga, a nie „robi to mag żywiołów”, choć mag ma w danych nazwę „Mag żywiołów” (`src/browser/sim/data/archetypes.ts:18`). Wybór pokazuje naraz komórki jednej z sześciu nazwanych grup czynności (D-290; `actionPickGroups` w `src/browser/view/rule-picks.ts`), więc szare czary widać po wybraniu grupy „Czary”, „Ogień” („Zapal — ognisko”, „Zapal”) albo „Żywność i walka” („Iskra”, „Podmuch”, „Zawierucha”); komórka celu, który jest przedmiotem, nie podaje dziś żadnego powodu (`itemTargetPick` w `src/browser/view/item-target-pick.ts`) i dostaje go w tym zadaniu. Symulacja dalej pomija taką regułę (D-126), a jej wiersz świeci na bursztynowo z powodem (D-308); krok samouczka o regule, która nie może ruszyć, staje przy takim pasku jak przy każdym bursztynowym (D-527), a jego tekst („powód stoi obok”) zostaje bez zmiany. Zadanie 5 rozszerza to na wyroby rzemieślnika u maga.

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:315-315 Settlements to record, item 12

| 12 | W przejściu czynność albo cel, których archetyp postaci nie uczy, stoją w wyborze panelu reguły wyszarzone z powodem „robi to {archetyp}”, np. „robi to mag” przy „Otul” u rzemieślnika. | sentence of D-289 | pytanie kanoniczne zadania 5 o panel reguły, a, i Q8 a; słowo z Q10 b — wybór człowieka | czy takie rzeczy stoją w wyborze, z jakim powodem, czy wcale |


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
