# Handoff: executor of slice 11, task pierwsze-narzedzie

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human, and never label an answer as the human's approval. Your stage is the executor of one slice: make this slice alone, commit it by path, and return before any review.

- Worktree: `the task's worktree` — work from its root. Branch `task/pierwsze-narzedzie`.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant: "a slice, or the retry of a slice".
- Slice 11. Base of the slice: `3fb55267f3d1885915451c46b2af45185c9ca8b4`. Head you start from: `3fb55267f3d1885915451c46b2af45185c9ca8b4`.
- Frozen task: `docs/task-cycles/pierwsze-narzedzie/task.md` (sha256 8e29635210a1200e). Plan: `docs/task-cycles/pierwsze-narzedzie/plan.md`. Spec: none. Read of both only what stands below or what *Read* names.
- Trust boundary of the task: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`. The plan marks no risk on this slice.
- Operation that cannot be undone: none.
- Report: `docs/task-cycles/pierwsze-narzedzie/reports/executor-11-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-11/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.
- This computer is low on memory. Run the focused checks of the slice, one command at a time; never the whole suite (`npm test` with no file), and no test in the background beside another.
- The dependencies of the worktree are installed.

## Notes of the orchestrator

- **Read before you edit.** Read every file and range under *Read* before the first change of a file; earlier slices that skipped it were sent back.
- Slices 1 to 10 are made. The toporek's row stands in `src/browser/sim/data/items.ts` under the identifier `stoneHatchet`. A program's rules put it on with „Załóż — Toporek” and gather with „Zbierz — Patyk” (`{ kind: "gather", resource: "stick" }`); the actions and conditions of a program are written as the reference programs of `tests/sim/reference-programs.mjs` write them.
- The program is written once, with reasonable thresholds, and you tune none of them to a result of a measurement (*To do* 13, question 5).
- At the head you start from, `python -B .the-way/elements/common/foundation_check.py` exits 0 with 0 errors; keep it so. `stryker.config.json` lists the test files of the simulation; add a new one there if you make one (`tests/quality/test_mutation_test_selection.py`).
- This computer is low on memory: one check at a time, never the whole suite.

## Your section of the plan, word for word (from `plan.md`)

### Slice 11 — a reference program with the toporek

- **Goal:** At the end of `REFERENCE_PROGRAMS` in `tests/sim/reference-programs.mjs` stands one program that makes a toporek and gathers sticks with it.
  - **The program:**
    - it puts the toporek on with the rule „Zawsze → Załóż — Toporek”, standing under the rules of combat. The rule puts it into a free pocket while no pocket holds one and is refused „już założone: toporek” otherwise, so the spare toporki wait in the backpack;
    - it is written once, from an existing reference program of the maps that hold the stone (such as `slopeStoneKeeper`), with reasonable thresholds and no tuning of them to a result (Choices, row 12).
  - **Agreement test:** `tests/balance/agreement.test.mjs` holds a case of one seed with that program, on which a toporek is made, put on and used. The map run ends in the same game minute, with the same outcome, cause and practice, through the game's functions and through the balance instrument (*To do* 12).
  - **Other tests:** the tests that list the reference programs by count or label still pass with it as the last.
- **Change:** `tests/sim/reference-programs.mjs` · `tests/balance/agreement.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:30-30` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:38-39` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:90-94` Questions to settle ·
  `foundations/decisions.md:13177-13191` D-427 · `foundations/decisions.md:13192-13208` D-428 · `foundations/decisions.md:13248-13274` D-477 · `foundations/decisions.md:8532-8587` D-23 ·
  `foundations/invariants.md:1438-1447` instrument-game-agreement · `foundations/invariants.md:1458-1467` balance-instrument-repeatability ·
  `foundations/part_map.md:128-138` balance-tools · `.claude/skills/loop2-balance/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/balance/agreement.test.mjs` · `npm test -- tests/balance/cli.test.mjs` · `npm test -- tests/balance/check-map.test.mjs` · `npm test -- tests/balance/pieces.test.mjs`
- **Depends on:** Slice 7 · Slice 8

## The plan's *Choices* your section names, word for word

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| 12. The reference program with the toporek is built from an existing program of the maps that hold the stone | written from nothing | the program measures a variant, not a new idea; D-427 keeps it in one file |

## Read, with the current ranges

Where a range below differs from the one in the section above, the range below holds. A file marked whole is read whole.

- `guidelines/coding.md` — whole
- `guidelines/coding-balance-instrument.md` — whole
- `guidelines/testing.md` — whole
- `foundations/decisions.md:13190-13203` D-427
- `foundations/decisions.md:13205-13220` D-428
- `foundations/decisions.md:13261-13286` D-477
- `foundations/decisions.md:8541-8595` D-23
- `foundations/invariants.md:1438-1446` instrument-game-agreement
- `foundations/invariants.md:1458-1466` balance-instrument-repeatability
- `foundations/part_map.md:128-138` balance-tools
- `.claude/skills/loop2-balance/SKILL.md` — whole

## Passages of the task, word for word (from `task.md`)

### `task.md:30-30` To do

4. Toporek pasuje do kieszeni pasa (D-456: dane przedmiotu mówią, do którego miejsca pasuje) i nie jest bronią: nie jest celem „Uderz — {rzecz}”, a cios, broń w ręce głównej i tarcza w drugiej ręce zostają bez zmiany (pytanie 2, punkt 3). „Zbierz — Patyk” bierze egzemplarz toporka z kieszeni (D-451). „Załóż — Toporek” wkłada toporek do pierwszej pustej kieszeni tylko wtedy, gdy żadna kieszeń toporka nie trzyma; gdy któraś trzyma, odmawia „już założone: toporek”, tak jak dziś przy miejscu jednej sztuki, także wtedy, gdy wszystkie kieszenie są zajęte, a program idzie do następnej reguły (D-23). „Kieszenie pełne” mówi tylko wtedy, gdy żadna kieszeń toporka nie trzyma i żadna nie jest pusta, a „brakuje 1 × toporek”, gdy kieszeń jest pusta, a toporka nie ma w plecaku. Reguła „Zawsze → Załóż — Toporek” trzyma więc w kieszeniach najwyżej jeden toporek, a zapas czeka w plecaku i wraca do kieszeni tą samą regułą, gdy toporek pęknie (pytania 6.1 i 8; *Settlements to record*, wiersz 18). Odmowa nie dotyczy rzeczy, które dane gry liczą w sztukach: „Załóż — Opatrunek” i „Załóż” okładu z zadania 11 dalej wypełniają kieszenie jedną po drugiej (D-459, *Verification*). Odmowę wskazuje znacznik „egzemplarzami” z zadania 10: dotyczy każdego przedmiotu kieszeni, którego sztuki mają własne liczby — dziś samego toporka — więc zdania D-458 i D-380 mówią ją ogólnie, „już założone: {rzecz}”, i następny taki przedmiot kieszeni dostaje ją z samych danych (pytanie 9). Na ekranie Postać gracz dalej może przed przejściem włożyć drugi toporek do innej kieszeni: ekran wkłada rzecz ze skrzynki osobną drogą, która odmów „Załóż” nie zna (fakt z kodu na 71cb1f1c: `putOnPiece` w `src/browser/sim/gear.ts`), i tak zostaje. Ten drugi toporek bierze się ze skrzynki, a toporek zrobiony w przejściu trafia do skrzynki tylko z listy „Wynieś” planu wyprawy przy domknięciu przejścia, gdy skrzynka ma wolne miejsce (D-179; fakty z kodu na 71cb1f1c: `putOnPiece` odmawia, gdy skrzynka nie ma sztuki, a „Wytwórz” kładzie wytworzoną sztukę do plecaka, `src/browser/sim/run.ts`). Gdy kieszenie trzymają kilka toporków, zbieranie bierze toporek z kieszeni najbliżej początku, która toporek trzyma, w kolejności kieszeni, w jakiej „Załóż” je wypełnia (D-458: „into the first empty pocket”), także wtedy, gdy gracz włożył nowy toporek do kieszeni bliżej początku niż kieszeń starszego; pozostałe czekają i działają same, gdy pierwszy pęknie (pytanie 2, punkt 3.1; pytanie 7).

### `task.md:38-39` To do

12. Przyrząd balansu prowadzi zbieranie z toporkiem tak jak gra: przejście jednego ziarna kończy się tak samo w grze i w przyrządzie (niezmiennik `instrument-game-agreement`).
13. Na koniec listy programów wzorcowych w `tests/sim/reference-programs.mjs` (D-427) dochodzi jeden program, który robi toporek, zakłada go regułą „Zawsze → Załóż — Toporek” postawioną pod regułami walki — wkłada ona toporek do wolnej kieszeni, gdy żadna kieszeń go nie trzyma, a gdy trzyma, odmawia „już założone: toporek” i program idzie dalej, więc zapasowe toporki czekają w plecaku (*To do* 4) — i zbiera nim patyki; program jest pisany raz, z rozsądnymi progami, bez dobierania progów pod wynik (pytanie 5).

### `task.md:90-94` Questions to settle

- Pytanie 5. Czy zadanie dopisuje program wzorcowy, który robi toporek i go używa?
  - Answer: a — na koniec listy dochodzi jeden program, który robi toporek, zakłada go regułą „Zawsze → Załóż — Toporek” pod regułami walki i zbiera nim patyki; pisany raz, z rozsądnymi progami, bez dobierania progów pod wynik, jak programy z czarami w zadaniu 12. Co ta reguła robi, wynika z pytania 6.1: wkłada toporek do wolnej kieszeni, gdy żadna go nie trzyma, a zapas czeka w plecaku; przy drodze pokazanej w turze 11 wkładała „każdy zrobiony toporek do wolnej kieszeni, a zbieranie bierze pierwszy”.
  - Not chosen:
    - b) bez nowego programu — koszt żaden; czego brakuje celowi: pomiar z pytania 4 nie widzi zmiany tego zadania, więc mapa, którą toporek ułatwia bardziej niż mapę, która ją otwiera, wchodzi niezauważona, a ściany i stopnie zadań 14 i 16 mierzy się bez narzędzia.
  - Source: Mariusz przez doradcę dnia, 2026-11-29, rozmowa `.runs/project-refinement/pierwsze-narzedzie.md` (tura 13): „5 a — jeden program wzorcowy z toporkiem, pisany raz, bez dobierania progów pod wynik.”; pytanie: tamże, tura 11, Q5.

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
