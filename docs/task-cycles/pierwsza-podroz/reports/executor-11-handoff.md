# Handoff — slice 11 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 11.
- Worktree (work from its root and commit there, on its branch): .runs/slice-11
- Base of the slice: 55c95576e21a2909b3054e7c8fce889760afbe28
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-11-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-11/.runs/executor-11/
- Do not read cycle.md or the other files of the record directory that this handoff does not name.
- New decision numbers D-1470 to D-1489 belong to this task. A new saved-game version is the next number of this branch (the plan's *Choices*).

## Limits of this computer

- Run focused test files only. Never run the whole `npm test`, nor the whole `tests/sim` or `tests/view`, and no full gate; whole runs are ordered in CI by the orchestrator.
- `node_modules` of this worktree is a junction to the task worktree's. Do not run `npm ci`, and never delete it, recursively or otherwise; the orchestrator removes the link.
- Before tests or a build check that at least 5 GB of memory is free; run tests in at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`). Several slices run beside yours.
- `tests/quality` and any larger pack of tests go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`; wait for a result by a loop on the condition, not by a fixed sleep.
- Break code on purpose only with the test that is to catch it. No browser unless your slice's walk asks for one (this plan leaves the walks to Slice 25).
- Do not push and do not merge.

## Your section of the plan

### Slice 11 — The drawing of the world and the area around it

- **Goal:** The drawing of a journey shows every revealed tile, with one ring of hidden neighbours around them, in the drawing, in „Powiększ” and in the tab „Teren”. The tile of the camp has one large icon of a campfire and no resource. A revealed tile has the colour of its land (Slice 5), and a legend „Las”, „Pustkowie”, „Martwa strefa” stands under the drawing and in the window „Powiększ”. The table of tiles lists the revealed tiles of a journey. A minute that reveals no tile reckons no tile again, so that a world of 1800 minutes keeps up at „2×”. The line of practice in this run has no place in a journey. The module reads the run through `shownRun` and `mapRun` of `outing.ts`, and a parameter that takes a map run takes a `ShownRun`; its branch for a journey stands only where data of a map were read. Nothing changes on a map. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/terrain-picture.ts` ·
  `src/browser/view/terrain-drawing.tsx` ·
  `src/browser/view/tile-list.ts` ·
  `src/browser/view/tile-table.tsx` ·
  `src/browser/view/map-card.tsx` ·
  `src/browser/view/world-area.tsx` ·
  `src/browser/view/status-row.ts` ·
  `src/browser/view/trip-lines.ts` ·
  `src/browser/journey-map.css` ·
  `tests/view/journey-terrain.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:44-49` To do 4 ·
  `docs/task-cycles/pierwsza-podroz/task.md:50-53` To do 5 ·
  `docs/task-cycles/pierwsza-podroz/task.md:81-86` Acceptance criteria ·
  Foundation entries, row 12 ·
  `src/browser/sim/journey-tiles.ts` ·
  `foundations/invariants.md:364-373` terrain-drawing-numbers ·
  `foundations/invariants.md:1638-1647` journey-tiles
- **Model:** same — the drawing must keep up with a growing world
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-terrain.test.mjs` ·
  `npm test -- tests/view/terrain-picture.test.mjs` ·
  `npm test -- tests/view/terrain-drawing-numbers.test.mjs` ·
  `npm test -- tests/view/tile-list.test.mjs` ·
  `npm test -- tests/view/map-window.test.mjs` ·
  `npm test -- tests/view/world-area.test.mjs`
- **Depends on:** Slices 2, 4, 5
- **Can run beside:** Slices 3, 6–10, 12–21, 23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 12 — Na rysunku podróży odkryty kafelek ma kolor swojej krainy, taki jak na scenie, i ten sam próg 3:1 wobec nieodkrytego. — D-41, D-42, invariant design-token-contrast (entry)

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 12 — D-41, D-42, invariant design-token-contrast — D-41 — D-41, D-42, invariant design-token-contrast (entry)

## Passages of the task that your section names

task.md lines 44-49:

4. **Ekran podróży** pod adresem `#/postac/{n}/podroz` jest taki jak ekran przejścia mapy, z tymi różnicami:
   - nagłówek: „← {imię}”, „Podróż”, minuta, a w miejscu paska warunku rozwiązania kraina i odległość kafelka postaci od obozu: „Las · 4 kafelki od obozu”, z odmianą „1 kafelek”, „2 kafelki”, „5 kafelków”, „0 kafelków”;
   - przełącznik tempa ma tylko „1×” i „2×” i nie zmienia tempa map. Gra pamięta wybór w zapisie, także przy następnej podróży; zaczyna od „1×”. Zachowują go nowa wersja gry i każde wyzerowanie poza „Wszystko”;
   - linii o wprawie nie ma, a panel reguły nie mówi, że zmiana zeruje passę;
   - pierwsza podróż rusza od razu, bez pauzy i bez kroków samouczka o pierwszej wyprawie. Podpowiedzi z późniejszych chwil, na przykład przy odkryciu, działają jak na mapie;
   - kiedy podróż stoi po odkryciu, scena, wstęga odkrycia, kronika i plecak zachowują się jak na mapie. Kronika podróży jest osobna od kroniki przejścia mapy.
task.md lines 50-53:

5. **Rysunek mapy** pokazuje cały odkryty świat, tak jak dziś całą mapę, z „Powiększ” na komputerze i w zakładce „Teren” na telefonie.
   - Wokół odkrytych kafelków stoi jeden pierścień nieodkrytych sąsiadów.
   - Kafelek obozu ma jedną dużą ikonę ogniska, jak na makiecie; zasobów na nim nie ma (D-1167).
   - Każdy odkryty kafelek ma kolor swojej krainy, a pod rysunkiem i w oknie „Powiększ” stoi legenda „Las”, „Pustkowie”, „Martwa strefa”. Kolory są takie jak na scenie: Las ciemnozielony `#3f6e54`, Pustkowie brązowe `#8a5a40`, Martwa strefa popielatofioletowa `#676379`. Każdy ma co najmniej 3:1 wobec nieodkrytego kafelka i wobec obrysu postaci. Rysunek zwykłej mapy się nie zmienia.
task.md lines 81-86:

### Acceptance criteria

- W prawdziwej grze, na komputerze i na telefonie 360 × 740, postać wyrusza z ekranu Mapy, przechodzi granicę krain i wraca z łupem w skrzynce, a inna podróż kończy się śmiercią. Żaden ekran podróży nie przewija się w bok i żaden napis nie wychodzi poza swoje miejsce.
- Podróż z 1800 minut da się oglądać: rysunek, „Powiększ” i tabela kafelków otwierają się i nadążają za minutami w tempie 2×.
- Ekran przejścia mapy, karta wysyłania na mapę i okno po przejściu mapy wyglądają i działają jak przed zmianą, poza przyciskiem „Otwarte: podróż →”, linią kafelka postaci w podróży, odnośnikiem „Wróć do podróży · …” w górnym pasku i czynnością „Idź — obóz” w wyborze.
- Test pokazuje, że po wejściu postaci na kafelek krainy, która wycisza inne umiejętności, znaki reguł z punktu 9 są liczone od nowa w tej samej minucie. Zadanie zasady-z-kafelka (PR 329) zostawiło to przeliczanie bez testu.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-41: foundations/decisions.md:5490-5505
- D-42: foundations/decisions.md:5507-5530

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
