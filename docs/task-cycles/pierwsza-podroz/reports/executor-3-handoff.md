# Handoff — slice 3 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 3.
- Worktree (work from its root and commit there, on its branch): .runs/slice-3
- Base of the slice: 5772af3a2b009d5b5c69ca685955e2439bc66077
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-3-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-3/.runs/executor-3/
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

### Slice 3 — A journey has its pace, its farthest tile and the marks at its rules

- **Goal:** Add three things to the simulation. (1) `journeyPace` of the game state, `1` in a new game, with the paces `1` and `2` in the balance data and `setJourneyPace`; a journey passes at it and never at the pace of the maps. (2) `farthest` of a journey: the largest distance from the camp, in tiles of the hex grid, of a tile the character stood on in it, `0` at the start, counted after every step. (3) The marks of D-305 at the rules of a journey, kept with the journey and apart from those of the map run, for two reasons only, conditions that contradict each other and a „Wędruj” above that covers the rule; never for a number of things to gather. The 15 seconds, the sentences and the going of a mark are those of a map, counted at the journey's pace. `journeyShown` and `inJourney` carry the pace and the marks. A test shows that the marks are judged anew in the very minute in which the character steps on a tile of a land that suppresses other skills (the last acceptance criterion). Nothing changes on a map. The saved game does not know the new fields yet, so `tests/sim/saved-game*.test.mjs`, `tests/sim/carried-*.test.mjs` and the type check may fail on `saved-game.ts` and `carried-save.ts` only, and so may the tests of the page that save or load a game; Slices 6, 7 and 8 bring them back.
- **Change:** `src/browser/sim/types.ts` ·
  `src/browser/sim/journey.ts` ·
  `src/browser/sim/outing.ts` ·
  `src/browser/sim/game.ts` ·
  `src/browser/sim/fault-marks.ts` ·
  `src/browser/sim/rule-faults.ts` ·
  `src/browser/sim/data/balance.ts` ·
  `tests/sim/journey-pace.test.mjs` ·
  `tests/sim/journey-faults.test.mjs`
- **Read:** `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `guidelines/coding-content-data.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:44-49` To do 4 ·
  `docs/task-cycles/pierwsza-podroz/task.md:64-64` To do 9 ·
  `docs/task-cycles/pierwsza-podroz/task.md:65-71` To do 10 ·
  `docs/task-cycles/pierwsza-podroz/task.md:81-86` Acceptance criteria ·
  `foundations/decisions.md:12389-12459` D-305 ·
  `foundations/decisions.md:6462-6480` D-130 ·
  Foundation entries, rows 3, 7 and 8 ·
  `tests/sim/journey-fixture.mjs` ·
  `tests/sim/fault-marks-fixture.mjs` ·
  `src/browser/sim/surroundings.ts`
- **Model:** same — the judging of the marks meets two kinds of run in several places
- **Risk:** none
- **Checks:** `npm test -- tests/sim/journey-pace.test.mjs` ·
  `npm test -- tests/sim/journey-faults.test.mjs` ·
  `npm test -- tests/sim/fault-marks.test.mjs` ·
  `npm test -- tests/sim/fault-marks-kept.test.mjs` ·
  `npm test -- tests/sim/journey-run.test.mjs` ·
  `npm test -- tests/sim/player-map-run-pace.test.mjs`
- **Depends on:** Slice 2 · rows 3, 7, 8 (Slice 1)
- **Can run beside:** Slices 4, 5, 11–15, 17

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Okno końca podróży mówi po powrocie i po śmierci, jak daleko od obozu postać zaszła, a po śmierci także, gdzie zginęła. — D-368 (entry)
- Settlements to record, row 7 — W podróży znak reguły, która na pewno nie ruszy, ma tylko dwa powody: sprzeczne warunki i zasłaniające „Wędruj”. — D-1475, with D-305 (entry)
- Settlements to record, row 8 — Podróż ma własny przełącznik „1×” i „2×”, a gra pamięta wybór w zapisie. — D-130 (entry)

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-368 — D-368 — D-368 (entry)
- Foundation entries, row 7 — D-1475, with D-305 — D-1475 — D-1475, with D-305 (entry)
- Foundation entries, row 8 — D-130 — D-130 — D-130 (entry)

## Passages of the task that your section names

task.md lines 44-49:

4. **Ekran podróży** pod adresem `#/postac/{n}/podroz` jest taki jak ekran przejścia mapy, z tymi różnicami:
   - nagłówek: „← {imię}”, „Podróż”, minuta, a w miejscu paska warunku rozwiązania kraina i odległość kafelka postaci od obozu: „Las · 4 kafelki od obozu”, z odmianą „1 kafelek”, „2 kafelki”, „5 kafelków”, „0 kafelków”;
   - przełącznik tempa ma tylko „1×” i „2×” i nie zmienia tempa map. Gra pamięta wybór w zapisie, także przy następnej podróży; zaczyna od „1×”. Zachowują go nowa wersja gry i każde wyzerowanie poza „Wszystko”;
   - linii o wprawie nie ma, a panel reguły nie mówi, że zmiana zeruje passę;
   - pierwsza podróż rusza od razu, bez pauzy i bez kroków samouczka o pierwszej wyprawie. Podpowiedzi z późniejszych chwil, na przykład przy odkryciu, działają jak na mapie;
   - kiedy podróż stoi po odkryciu, scena, wstęga odkrycia, kronika i plecak zachowują się jak na mapie. Kronika podróży jest osobna od kroniki przejścia mapy.
task.md lines 64-64:

9. **Znak przy regule, która na pewno nie ruszy**, stoi w podróży tylko z dwóch powodów: warunki reguły i jej grupy przeczą sobie nawzajem albo zasłania ją „Wędruj” stojące wyżej. Powodu z liczbą rzeczy do zebrania w podróży nie ma. Czas 15 sekund, zdania i znikanie znaku są takie jak na mapie, a znaki podróży są osobne od znaków przejścia mapy. Na mapach nic się nie zmienia.
task.md lines 65-71:

10. **Koniec podróży** otwiera okno takie jak po przejściu mapy, bez najdłuższej passy:
    - nad tytułem „Koniec podróży”, a przycisk w nagłówku, który otwiera okno ponownie, też nazywa się „Koniec podróży”;
    - po powrocie tytuł „Postać wróciła do obozu” w roli `positive`, pod nim „Najdalej w tej podróży: 14 kafelków od obozu” i „Do skrzynki: …”;
    - po śmierci przyczyna jak dziś, pod nią miejsce „Pustkowie, 16 kafelków od obozu, minuta 213”, potem „Najdalej w tej podróży: …” i zdanie o wskrzeszeniu ze słowem „podróży”;
    - „Najdalej” to największa odległość od obozu kafelka, na którym postać stała w tej podróży; gra trzyma ją w zapisie razem z podróżą;
    - sekcja „Podróż i teren” z linią „odsłonięto {n} kafelków”, bez „z {m}” i z odmianą liczby; „Teraz” po powrocie mówi „Postać wróciła do obozu”;
    - „Restart” i „Zakończ”; „Zakończ” prowadzi na ekran Postać.
task.md lines 81-86:

### Acceptance criteria

- W prawdziwej grze, na komputerze i na telefonie 360 × 740, postać wyrusza z ekranu Mapy, przechodzi granicę krain i wraca z łupem w skrzynce, a inna podróż kończy się śmiercią. Żaden ekran podróży nie przewija się w bok i żaden napis nie wychodzi poza swoje miejsce.
- Podróż z 1800 minut da się oglądać: rysunek, „Powiększ” i tabela kafelków otwierają się i nadążają za minutami w tempie 2×.
- Ekran przejścia mapy, karta wysyłania na mapę i okno po przejściu mapy wyglądają i działają jak przed zmianą, poza przyciskiem „Otwarte: podróż →”, linią kafelka postaci w podróży, odnośnikiem „Wróć do podróży · …” w górnym pasku i czynnością „Idź — obóz” w wyborze.
- Test pokazuje, że po wejściu postaci na kafelek krainy, która wycisza inne umiejętności, znaki reguł z punktu 9 są liczone od nowa w tej samej minucie. Zadanie zasady-z-kafelka (PR 329) zostawiło to przeliczanie bez testu.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-130: foundations/decisions.md:6474-6494
- D-305: foundations/decisions.md:12411-12481
- D-368: foundations/decisions.md:14321-14344
- D-1475: foundations/decisions.md:17739-17753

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
