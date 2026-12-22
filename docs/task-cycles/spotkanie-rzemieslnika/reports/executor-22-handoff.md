# Handoff: executor of slice 22 (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: 16d6c0f319f263078fe4b7e32d724f79df0135ae
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-22-report.md` - this absolute path; every file you write or edit, source files included, lies under the worktree: begin each path of Read, Edit and Write with the worktree's path, never under the main checkout `` outside `.runs/worktrees/`, nor `.runs/`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-22/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- Before each commit run, besides your slice's checks, `npx prettier --check` and `npx eslint` on the files you changed, and `python -B .the-way/elements/common/foundation_check.py` (a line `decision:` of a test must quote from the start of a sentence).
- Where you add an import, a test's included, run `npm test -- tests/invariants/test_cross_part_imports.py`; after your last edit run `npm test -- tests/quality/test_quality_invariants.py`.
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 22 — where the met figure stands on the scene and how it leaves, as numbers

- **Goal:** A new file of the view gives, from the picture and the memory of the scene, whether the met figure shows, its place, which way it faces and when it runs off, as the task's *To do* 5 settles it: beside the place where the scene draws the character at the stop, not where the next action leads it, on its right, or on its left where the frame has no room; the two face each other; beside a creature of an attack in the same minute, on the character's other side, or behind the creature where that side has no room, no figure on another; after „Wznów” it runs to the right edge as a creature that departs; none where the map run ended in that minute. The craftsman's sheets look right, so it is mirrored the other way round than a creature. The scene's memory keeps the drawn place the stop needs. The plaques of a discovery include the icon of a met archetype, once; the product shows the plaque at once, so this slice walks through it itself, on a meeting on Zbocze. The figure the product does not show before slice 23, which draws it and takes that walk over, with this requirement of the task: *To do* 5, the figure beside the character and its leaving. The slice makes true what Foundation entries, rows 36 and 37 say of the plaque, the place and the leaving, as far as numbers go.
- **Change:** `src/browser/view/scene-archetype.ts` · `src/browser/view/scene-memory.ts` · `src/browser/view/scene-picture.ts` · `tests/view/scene-archetype.test.mjs` · `tests/view/scene-picture.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:31-31` To do, point 5 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:306-306` Settlements to record, item 3 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:307-307` Settlements to record, item 4 · `foundations/decisions.md:13341-13480` D-316, changed by Foundation entries, row 37 · `foundations/decisions.md:13728-13805` D-322, changed by Foundation entries, row 36 · Foundation entries, row 15 · `tests/sim/understanding-fixture.mjs` · `tests/view/scene-picture.test.mjs:1-110` setup · `.claude/skills/loop2-play/SKILL.md:23-103` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:403-474` Compose a game state · `tests/view/scene-picture.test.mjs:1230-1315` plaques of a discovery
- **Model:** same — places, facing and time of three figures, with the drawn place differing from the next one
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-archetype.test.mjs`, written first, failing: room on the right and none, the attack in the same minute, the first drawing after a load, the end in the same minute · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/scene.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py` · `npm run build`
- **Depends on:** Slice 20 · Foundation entries, row 15 and Foundation entries, rows 36 and 37

Rows of the task's *Settlements to record* that the section above names:
- row 3 — W chwili odkrycia archetypu jego ikona wychodzi na plakietce odkrycia, a jego postać już stoi na scenie obok postaci przejścia w klatkach stania, jak stworzenie przy odkryciu pierwszej napaści.
- row 4 — Po „Wznów” spotkana postać archetypu odbiega biegiem do prawej krawędzi kadru, jak stworzenie, które odchodzi.


## Foundation entries, current ranges

- D-316: foundations/decisions.md:13440-13582
- D-322: foundations/decisions.md:13829-13909
- Foundation entries, row 15: D-540, foundations/decisions.md:14022-14036
- Foundation entries, row 36: D-322, foundations/decisions.md:13829-13909
- Foundation entries, row 37: D-316, foundations/decisions.md:13440-13582

## Passages of the task and the spec your Read names, word for word

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:31-31 To do, point 5

5. Co widzi gracz przy spotkaniu (Q4: część 1 b, część 2 x): odsłonięty kafelek, na którym stoi rzemieślnik, pokazuje na rysunku mapy ikonę jego archetypu — tę samą co przed nazwą archetypu w karcie nagłówka ekranu Postać (D-446) — w roli `text-strong`, jak każda ikona tego rysunku (D-512), tak jak pokazuje ikony przedmiotów, które na nim leżą — na wzór ikony ogniska: po ikonach zasobów i po ikonie ogniska, gdy na kafelku stoi ognisko, nigdy przyciemniona (`src/browser/view/terrain-picture.ts:31-36`, `:109`); tabela odkrytych kafelków (zakładka „Teren”, w telefonie zakładka „Plecak”; D-311, D-515) i strona mapy (D-327) go nie wymieniają; w chwili odkrycia scena wypuszcza tę ikonę na plakietce odkrycia jak każdą odkrytą rzecz (D-322), a rzemieślnik stoi na scenie obok postaci w swoich klatkach stania — tak jak przy odkryciu, które daje pierwsza napaść, stworzenie już stoi obok maga — i po „Wznów” odbiega biegiem do prawej krawędzi kadru, jak stworzenie, które odchodzi (D-316). „Obok postaci” znaczy: obok miejsca, w którym scena rysuje postać przejścia w chwili zatrzymania, a nie miejsca, do którego prowadzi ją następna czynność. Różnica jest prawdziwa: w minucie końca „Eksploruj” symulacja od razu zaczyna następną czynność (`finishMinute` w `src/browser/sim/run.ts`), scena bierze jej miejsce za miejsce postaci (`walkStarted` w `src/browser/view/scene-memory.ts`), a zatrzymanie wstrzymuje chód na pierwszej klatce, więc postać widać jeszcze w starym miejscu; przy pierwszej napaści tego nie ma, bo napaść kasuje czynność. Inaczej jest, gdy scena rysuje się po raz pierwszy już w tym zatrzymaniu, np. po wczytaniu gry zapisanej w chwili spotkania: wtedy stawia postać od razu w miejscu następnej czynności (`mageAfter` w `src/browser/view/scene-memory.ts`), więc rzemieślnik stoi obok tego miejsca — zawsze obok tego, w którym scena postać rysuje. Miejsce rzemieślnika daje reguła stworzenia z D-316: po prawej postaci, a gdy tam nie mieści się w kadrze — po lewej; stoją zwróceni do siebie także wtedy, gdy następna czynność prowadzi postać w drugą stronę, a w tę stronę postać odwraca się dopiero po „Wznów”, gdy rusza. Arkusze rzemieślnika patrzą w prawo, jak arkusze maga, a stworzeń w lewo, więc odbija się go odwrotnie niż stworzenie. Gdy w minucie spotkania postać zostaje też napadnięta (na Zboczu wilk, najwcześniej w 241. minucie przejścia, z szansą 0,004 na minutę), stworzenie stoi na swoim miejscu z D-316, a rzemieślnik po drugiej stronie postaci, gdy jego figura mieści się tam w kadrze, a gdy nie — jak przy prawej krawędzi — po tej samej stronie, za stworzeniem; żadna figura nie stoi na drugiej. Gdy w minucie spotkania przejście się kończy, scena pokazuje sam koniec (D-322), bez rzemieślnika. Ikona zostaje na kafelku do końca przejścia, w którym gracz poznał rzemieślnika, także po wczytaniu zapisanej gry w trakcie tego przejścia — ze Zrozumienia, które już go zna, tego się nie odczyta, więc zapisane przejście niesie to samo, a zmiana jego kształtu mieści się w podniesieniu wersji z punktu 11; od następnego przejścia tej mapy kafelek go nie pokazuje i nic się na nim nie dzieje: dane mapy stawiają go tylko w przejściu, które zaczęło się, póki Zrozumienie go nie znało (Q4, część 2 x: „w kolejnych przejściach”).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:306-306 Settlements to record, item 3

| 3 | W chwili odkrycia archetypu jego ikona wychodzi na plakietce odkrycia, a jego postać już stoi na scenie obok postaci przejścia w klatkach stania, jak stworzenie przy odkryciu pierwszej napaści. | sentence of D-322 | Q4, część 1 b — wybór człowieka | czy przy spotkaniu scena pokazuje postać rzemieślnika, czy samą plakietkę |

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:307-307 Settlements to record, item 4

| 4 | Po „Wznów” spotkana postać archetypu odbiega biegiem do prawej krawędzi kadru, jak stworzenie, które odchodzi. | sentence of D-316 | Q4, część 1 b — wybór człowieka | czy rzemieślnik zostaje na scenie, znika, czy odchodzi, i w którą stronę |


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
