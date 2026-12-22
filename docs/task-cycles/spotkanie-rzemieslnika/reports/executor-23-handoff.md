# Handoff: executor of slice 23 (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: ce8ee062c611558d08b140c88f250d689d62f761
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-23-report.md` - this absolute path; every file you write or edit, source files included, lies under the worktree: begin each path of Read, Edit and Write with the worktree's path, never under the main checkout `` outside `.runs/worktrees/`, nor `.runs/`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-23/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- Before each commit run, besides your slice's checks, `npx prettier --check` and `npx eslint` on the files you changed, and `python -B .the-way/elements/common/foundation_check.py` (a line `decision:` of a test must quote from the start of a sentence).
- Where you add an import, a test's included, run `npm test -- tests/invariants/test_cross_part_imports.py`; after your last edit run `npm test -- tests/quality/test_quality_invariants.py`.
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 23 — the craftsman stands on the scene and runs off

- **Goal:** At the discovery of an archetype its figure stands on the scene in its frames of standing beside the character and after „Wznów” runs off to the right edge in its frames of running, drawn by a component of its own in a new file from the numbers of slice 22 (Foundation entries, rows 36 and 37); with reduced motion it stands and leaves as a creature does there. `Scene` stands at 185 lines of code of 200, so it only places the component. The two comments of `run-screen.css` on a death of six frames and 960 ms say that the number of frames is the archetype's: six of the mage, eight of the craftsman, 1280 ms. The styleguide's rules of the scene say where the met figure stands among the layers and how it leaves, with no new role and no new token value. This slice walks through the whole meeting on the scene, the place, the facing and the leaving that slice 22 left to this walk included, *To do* 5, at the stop, after „Wznów” and after a load at the stop, on the computer and with reduced motion. Limits: `Scene` grows by at most 15 lines.
- **Change:** `src/browser/view/scene-archetype-figure.tsx` · `src/browser/view/scene.tsx` · `src/browser/run-screen.css` · `tests/view/scene-archetype-figure.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:31-31` To do, point 5 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:47-53` To do, point 13 · Foundation entries, row 15 and Foundation entries, rows 36 and 37 · the file src/browser/view/scene-archetype.ts, which slice 22 writes · `src/browser/sim/data/scene.ts:1-120` SCENE_MAGES · `src/browser/run-screen.css:1240-1420` the figures of the scene · `src/browser/run-screen.css:1990-2110` the moments and the creature's rules · `src/browser/run-screen.css:2265-2295` keyframes · `.claude/skills/loop2-scene-art/SKILL.md:27-153` The order of steps, The three checks · `.claude/skills/loop2-play/SKILL.md:23-103` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:403-488` Compose a game state, Read motion from a stream of frames
- **Model:** same — a new figure among the layers and moments of the scene, judged in motion
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-archetype-figure.test.mjs`, written first, failing · `npm test -- tests/view/scene.test.mjs` · `npm test -- tests/view/scene-otulina.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm test -- tests/view/icons.test.mjs` · `npm run build`
- **Depends on:** Slice 18 · Slice 22 · Foundation entries, row 15 and Foundation entries, rows 36 and 37

Rows of the task's *Settlements to record* that the section above names:
- row 3 — W chwili odkrycia archetypu jego ikona wychodzi na plakietce odkrycia, a jego postać już stoi na scenie obok postaci przejścia w klatkach stania, jak stworzenie przy odkryciu pierwszej napaści.
- row 4 — Po „Wznów” spotkana postać archetypu odbiega biegiem do prawej krawędzi kadru, jak stworzenie, które odchodzi.


## Foundation entries, current ranges

- Foundation entries, row 15: D-540, foundations/decisions.md:14022-14036
- Foundation entries, row 36: D-322, foundations/decisions.md:13829-13909
- Foundation entries, row 37: D-316, foundations/decisions.md:13440-13582

## Passages of the task and the spec your Read names, word for word

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:31-31 To do, point 5

5. Co widzi gracz przy spotkaniu (Q4: część 1 b, część 2 x): odsłonięty kafelek, na którym stoi rzemieślnik, pokazuje na rysunku mapy ikonę jego archetypu — tę samą co przed nazwą archetypu w karcie nagłówka ekranu Postać (D-446) — w roli `text-strong`, jak każda ikona tego rysunku (D-512), tak jak pokazuje ikony przedmiotów, które na nim leżą — na wzór ikony ogniska: po ikonach zasobów i po ikonie ogniska, gdy na kafelku stoi ognisko, nigdy przyciemniona (`src/browser/view/terrain-picture.ts:31-36`, `:109`); tabela odkrytych kafelków (zakładka „Teren”, w telefonie zakładka „Plecak”; D-311, D-515) i strona mapy (D-327) go nie wymieniają; w chwili odkrycia scena wypuszcza tę ikonę na plakietce odkrycia jak każdą odkrytą rzecz (D-322), a rzemieślnik stoi na scenie obok postaci w swoich klatkach stania — tak jak przy odkryciu, które daje pierwsza napaść, stworzenie już stoi obok maga — i po „Wznów” odbiega biegiem do prawej krawędzi kadru, jak stworzenie, które odchodzi (D-316). „Obok postaci” znaczy: obok miejsca, w którym scena rysuje postać przejścia w chwili zatrzymania, a nie miejsca, do którego prowadzi ją następna czynność. Różnica jest prawdziwa: w minucie końca „Eksploruj” symulacja od razu zaczyna następną czynność (`finishMinute` w `src/browser/sim/run.ts`), scena bierze jej miejsce za miejsce postaci (`walkStarted` w `src/browser/view/scene-memory.ts`), a zatrzymanie wstrzymuje chód na pierwszej klatce, więc postać widać jeszcze w starym miejscu; przy pierwszej napaści tego nie ma, bo napaść kasuje czynność. Inaczej jest, gdy scena rysuje się po raz pierwszy już w tym zatrzymaniu, np. po wczytaniu gry zapisanej w chwili spotkania: wtedy stawia postać od razu w miejscu następnej czynności (`mageAfter` w `src/browser/view/scene-memory.ts`), więc rzemieślnik stoi obok tego miejsca — zawsze obok tego, w którym scena postać rysuje. Miejsce rzemieślnika daje reguła stworzenia z D-316: po prawej postaci, a gdy tam nie mieści się w kadrze — po lewej; stoją zwróceni do siebie także wtedy, gdy następna czynność prowadzi postać w drugą stronę, a w tę stronę postać odwraca się dopiero po „Wznów”, gdy rusza. Arkusze rzemieślnika patrzą w prawo, jak arkusze maga, a stworzeń w lewo, więc odbija się go odwrotnie niż stworzenie. Gdy w minucie spotkania postać zostaje też napadnięta (na Zboczu wilk, najwcześniej w 241. minucie przejścia, z szansą 0,004 na minutę), stworzenie stoi na swoim miejscu z D-316, a rzemieślnik po drugiej stronie postaci, gdy jego figura mieści się tam w kadrze, a gdy nie — jak przy prawej krawędzi — po tej samej stronie, za stworzeniem; żadna figura nie stoi na drugiej. Gdy w minucie spotkania przejście się kończy, scena pokazuje sam koniec (D-322), bez rzemieślnika. Ikona zostaje na kafelku do końca przejścia, w którym gracz poznał rzemieślnika, także po wczytaniu zapisanej gry w trakcie tego przejścia — ze Zrozumienia, które już go zna, tego się nie odczyta, więc zapisane przejście niesie to samo, a zmiana jego kształtu mieści się w podniesieniu wersji z punktu 11; od następnego przejścia tej mapy kafelek go nie pokazuje i nic się na nim nie dzieje: dane mapy stawiają go tylko w przejściu, które zaczęło się, póki Zrozumienie go nie znało (Q4, część 2 x: „w kolejnych przejściach”).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:47-53 To do, point 13

13. Reguły `guidelines/styleguide-browser-view.md`, które opisują zmieniane zachowanie, cykl dostosowuje w tej samej zmianie, bez nowej roli i bez nowej wartości tokenu. Styleguide napisano od nowa po aaa97ac4; przy 6dfcbd7e są to sekcje:
    - „The screen Siedziba” — reguły o otwartym „+ nowa postać” („z polem „Imię nowej postaci”, głównym „Załóż” i pod nimi akcją poboczną „Anuluj””; „„Anuluj” i Escape zamykają kafelek i czyszczą pole”): dochodzi wybór archetypu;
    - „The screen of a map run” — reguła „Karty wiersza ciała stoją w parach, temperatura z sytością i zdrowie z energią natury: w komputerze w jednej linii po równo, w telefonie dwie linie po dwie”: u postaci bez energii natury karty są trzy — w komputerze w jednej linii po równo, w telefonie temperatura z sytością w parze, a zdrowie samo pod nimi, na całą szerokość wiersza; dzisiejszy arkusz dałby w komputerze samemu zdrowiu pół wiersza, bo każda para bierze połowę (`.body-cell-pair` w `src/browser/run-screen.css`, pary w `src/browser/view/body-row-cells.tsx`);
    - ta sama sekcja, reguły sceny, które mówią „mag” („Warstwy sceny od dołu: …”, „Poświata Otuliny …”, „Schylenie zbierającego maga …”): czytają się dla postaci każdego archetypu, a dochodzi rzemieślnik przy odkryciu i jego odejście;
    - „The screen Mapy” — reguła „Wynik oceny” („mag zamarzł”, „mag umarł z głodu” albo „mag zginął w walce”): słowo archetypu ocenianej postaci zamiast „mag” (Q11 a, punkt 15).

    Powodów szarej komórki i wiersza reguły styleguide nie wylicza (odsyła do D-289), a tekstu śmierci w oknie końca już nie podaje, więc tam nic się nie zmienia.


## Note of the orchestrator

Concerns of the executor of slice 22, whose commit you build on (its report: `reports/executor-22-report.md` of the record directory, which you may read). The reduced-motion one is yours to handle:

1. **Reduced motion.** CSS leaves the walk out, so the mage is drawn at `shown.x`, but no `animationend` fires and `shown.from` stays set; `metFigure` then places the craftsman beside `from`. Recommended fix in `scene.tsx`: under `prefers-reduced-motion: reduce` a walk is over at once (call `walkEnded`, or `walkStarted` with `from = place`). Not verified in a browser (nothing draws the figure yet).
2. A walk under way to the same place as the next action when the stop begins (no new walk starts) is held mid-way, where only the browser knows the place; the memory gives its start. I expect it to be practically unreachable (a walk is 640 ms, an exploration 20 game minutes); not proven for every revealing action.
3. At a stop with a walk held on its first frame the mage shows its run sheet, not the standing one (existing behaviour of the walk).
4. Slice 23 draws `metFigure(drawing, shown)` (`idle` placed, `faces`; sheets of the archetype face right, so mirror on `faces === "left"`, the other way round than a creature) and `memory.figureEffects.shown` (`sprite`, `faces: "right"`, `run`), ending it with `figureEffectEnded(memory, serial)`; `watchCancel` needs the same ending.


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
