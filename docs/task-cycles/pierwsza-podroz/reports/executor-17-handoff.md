# Handoff — slice 17 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 17.
- Worktree (work from its root and commit there, on its branch): .runs/slice-17
- Base of the slice: 55c95576e21a2909b3054e7c8fce889760afbe28
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-17-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-17/.runs/executor-17/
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

### Slice 17 — A journey has its chronicle

- **Goal:** `createChronicle` makes a memory for one kind of outing, the map run or the journey, and each takes only the events of its own, so the two chronicles stay apart in the page's memory and outside the saved game. A journey's chronicle begins at its start and at its „Restart” and ends with „Postać wróciła do obozu” at the return or with the death. It makes no entry of a streak and its row of filters has no „Passa”. The module reads the run through `shownRun` and `mapRun` of `outing.ts`, and a parameter that takes a map run takes a `ShownRun`; its branch for a journey stands only where data of a map were read. Nothing changes on a map. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/chronicle.ts` ·
  `src/browser/view/chronicle-entries.ts` ·
  `src/browser/view/tabs-area.tsx` ·
  `tests/view/journey-chronicle.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/view/chronicle-entries.ts:1-120` the kinds of an entry ·
  `src/browser/view/chronicle-entries.ts:400-700` entriesOf ·
  `docs/task-cycles/pierwsza-podroz/task.md:44-49` To do 4 ·
  `docs/task-cycles/pierwsza-podroz/task.md:65-71` To do 10 ·
  Foundation entries, rows 16 and 17 ·
  `foundations/decisions.md:14632-14657` D-338 ·
  `foundations/decisions.md:14659-14705` D-339 ·
  `foundations/decisions.md:14888-14923` D-344
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-chronicle.test.mjs` ·
  `npm test -- tests/view/chronicle.test.mjs` ·
  `npm test -- tests/view/chronicle-entries.test.mjs` ·
  `npm test -- tests/view/tabs-area.test.mjs`
- **Depends on:** Slices 2, 4 · rows 16, 17 (Slice 1)
- **Can run beside:** Slices 3, 5–16, 18–21, 23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 16 — Podróż ma własną kronikę, osobną od kroniki przejścia mapy, w pamięci strony i poza zapisem. — D-338, D-339, term „chronicle” (entry)
- Settlements to record, row 17 — Powrót do obozu daje w kronice wpis „Postać wróciła do obozu”, tymi samymi słowami co „Teraz”. — D-344 (entry)

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 16 — D-338, D-339, term „chronicle” — D-338 — D-338, D-339, term „chronicle” (entry)
- Foundation entries, row 17 — D-344 — D-344 — D-344 (entry)

## Passages of the task that your section names

task.md lines 44-49:

4. **Ekran podróży** pod adresem `#/postac/{n}/podroz` jest taki jak ekran przejścia mapy, z tymi różnicami:
   - nagłówek: „← {imię}”, „Podróż”, minuta, a w miejscu paska warunku rozwiązania kraina i odległość kafelka postaci od obozu: „Las · 4 kafelki od obozu”, z odmianą „1 kafelek”, „2 kafelki”, „5 kafelków”, „0 kafelków”;
   - przełącznik tempa ma tylko „1×” i „2×” i nie zmienia tempa map. Gra pamięta wybór w zapisie, także przy następnej podróży; zaczyna od „1×”. Zachowują go nowa wersja gry i każde wyzerowanie poza „Wszystko”;
   - linii o wprawie nie ma, a panel reguły nie mówi, że zmiana zeruje passę;
   - pierwsza podróż rusza od razu, bez pauzy i bez kroków samouczka o pierwszej wyprawie. Podpowiedzi z późniejszych chwil, na przykład przy odkryciu, działają jak na mapie;
   - kiedy podróż stoi po odkryciu, scena, wstęga odkrycia, kronika i plecak zachowują się jak na mapie. Kronika podróży jest osobna od kroniki przejścia mapy.
task.md lines 65-71:

10. **Koniec podróży** otwiera okno takie jak po przejściu mapy, bez najdłuższej passy:
    - nad tytułem „Koniec podróży”, a przycisk w nagłówku, który otwiera okno ponownie, też nazywa się „Koniec podróży”;
    - po powrocie tytuł „Postać wróciła do obozu” w roli `positive`, pod nim „Najdalej w tej podróży: 14 kafelków od obozu” i „Do skrzynki: …”;
    - po śmierci przyczyna jak dziś, pod nią miejsce „Pustkowie, 16 kafelków od obozu, minuta 213”, potem „Najdalej w tej podróży: …” i zdanie o wskrzeszeniu ze słowem „podróży”;
    - „Najdalej” to największa odległość od obozu kafelka, na którym postać stała w tej podróży; gra trzyma ją w zapisie razem z podróżą;
    - sekcja „Podróż i teren” z linią „odsłonięto {n} kafelków”, bez „z {m}” i z odmianą liczby; „Teraz” po powrocie mówi „Postać wróciła do obozu”;
    - „Restart” i „Zakończ”; „Zakończ” prowadzi na ekran Postać.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-338: foundations/decisions.md:14664-14688
- D-339: foundations/decisions.md:14690-14734
- D-344: foundations/decisions.md:14917-14954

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
