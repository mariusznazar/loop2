# Handoff: executor of slice 5, task pierwsze-narzedzie

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human, and never label an answer as the human's approval. Your stage is the executor of one slice: make this slice alone, commit it by path, and return before any review.

- Worktree: `the task's worktree` — work from its root. Branch `task/pierwsze-narzedzie`.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant: "a slice, or the retry of a slice".
- Slice 5. Base of the slice: `1f0b52f8a11f3f76d09ce7ef128136ba8a49e0cc`. Head you start from: `1f0b52f8a11f3f76d09ce7ef128136ba8a49e0cc`.
- Frozen task: `docs/task-cycles/pierwsze-narzedzie/task.md` (sha256 8e29635210a1200e). Plan: `docs/task-cycles/pierwsze-narzedzie/plan.md`. Spec: none. Read of both only what stands below or what *Read* names.
- Trust boundary of the task: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`. The plan marks no risk on this slice.
- Operation that cannot be undone: none.
- Report: `docs/task-cycles/pierwsze-narzedzie/reports/executor-5-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-5/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.
- This computer is low on memory. Run the focused checks of the slice, one command at a time; never the whole suite (`npm test` with no file), and no test in the background beside another.
- The dependencies of the worktree are installed.

## Notes of the orchestrator

- Slices 1 to 4 are made. The toporek's row stands in `src/browser/sim/data/items.ts` under the identifier `stoneHatchet`; its icon is `hatchet`. No code of the view changes in your slice.
- `tests/view/body-row-clothing.test.mjs` lists items too and no slice has run it: run it, and treat it as your section treats `tests/view/wearable-words.test.mjs`.
- At the head you start from, `python -B .the-way/elements/common/foundation_check.py` exits 1 with 6 errors, quotations in tests of slices 7 and 8; they are not yours.
- Failing at your head and not yours: the case of the targets of „Załóż” of `tests/sim/gear-wear.test.mjs` (slice 7) and the tests of the load of a saved game state of version 16 (slice 6).

## Your section of the plan, word for word (from `plan.md`)

### Slice 5 — the tests of the view that list the items

- **Goal:** Some tests of the view fail since Slice 3 only because the data hold the toporek: `tests/view/program-editor.test.mjs`, `tests/view/gear-rule-panel.test.mjs` and `tests/view/gear-editor.test.mjs`, where they list the items of the data, the targets of „Załóż”, „Wytwórz” or „Zapas poniżej”, or the cells of a pick.
  - They hold the toporek at its place in the order of the data. The cause of each change is the row of the data (`guidelines/testing.md`, „Changing an existing test”).
  - A test of the view that passes is left as it is, and no code of the view changes.
  - **Places a slice left:** slice 3 named `tests/view/wearable-words.test.mjs` as listing the items of the data and did not run it. Run it; where it fails because the data hold the toporek, it holds the toporek too, and where it passes it is left as it is.
  - **Places a slice left:** slice 4 named `tests/view/body-row-clothing.test.mjs` as listing items and did not run it; run it as `tests/view/wearable-words.test.mjs`.
- **Change:** `tests/view/program-editor.test.mjs` · `tests/view/gear-rule-panel.test.mjs` · `tests/view/gear-editor.test.mjs` · `tests/view/wearable-words.test.mjs` · `tests/view/body-row-clothing.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:30-30` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:36-36` To do ·
  `foundations/decisions.md:13501-13515` D-456 · `foundations/decisions.md:13529-13543` D-458 · `foundations/decisions.md:10457-10520` D-289 · `foundations/decisions.md:10884-10900` D-363 · `foundations/decisions.md:10175-10206` D-293 ·
  `foundations/invariants.md:236-247` content-identifiers · `src/browser/sim/data/items.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/gear-rule-panel.test.mjs` · `npm test -- tests/view/gear-editor.test.mjs` · `npm test -- tests/view/wearable-words.test.mjs` · `npm test -- tests/view/body-row-clothing.test.mjs`
- **Depends on:** Slice 4

## The plan's *Choices* your section names, word for word

none

## Read, with the current ranges

Where a range below differs from the one in the section above, the range below holds. A file marked whole is read whole.

- `guidelines/coding.md` — whole
- `guidelines/testing.md` — whole
- `src/browser/AGENTS.md` — whole
- `foundations/decisions.md:13513-13530` D-456
- `foundations/decisions.md:13549-13566` D-458
- `foundations/decisions.md:10466-10528` D-289
- `foundations/decisions.md:10893-10908` D-363
- `foundations/decisions.md:10184-10214` D-293
- `foundations/invariants.md:236-246` content-identifiers
- `src/browser/sim/data/items.ts` — whole

## Passages of the task, word for word (from `task.md`)

### `task.md:30-30` To do

4. Toporek pasuje do kieszeni pasa (D-456: dane przedmiotu mówią, do którego miejsca pasuje) i nie jest bronią: nie jest celem „Uderz — {rzecz}”, a cios, broń w ręce głównej i tarcza w drugiej ręce zostają bez zmiany (pytanie 2, punkt 3). „Zbierz — Patyk” bierze egzemplarz toporka z kieszeni (D-451). „Załóż — Toporek” wkłada toporek do pierwszej pustej kieszeni tylko wtedy, gdy żadna kieszeń toporka nie trzyma; gdy któraś trzyma, odmawia „już założone: toporek”, tak jak dziś przy miejscu jednej sztuki, także wtedy, gdy wszystkie kieszenie są zajęte, a program idzie do następnej reguły (D-23). „Kieszenie pełne” mówi tylko wtedy, gdy żadna kieszeń toporka nie trzyma i żadna nie jest pusta, a „brakuje 1 × toporek”, gdy kieszeń jest pusta, a toporka nie ma w plecaku. Reguła „Zawsze → Załóż — Toporek” trzyma więc w kieszeniach najwyżej jeden toporek, a zapas czeka w plecaku i wraca do kieszeni tą samą regułą, gdy toporek pęknie (pytania 6.1 i 8; *Settlements to record*, wiersz 18). Odmowa nie dotyczy rzeczy, które dane gry liczą w sztukach: „Załóż — Opatrunek” i „Załóż” okładu z zadania 11 dalej wypełniają kieszenie jedną po drugiej (D-459, *Verification*). Odmowę wskazuje znacznik „egzemplarzami” z zadania 10: dotyczy każdego przedmiotu kieszeni, którego sztuki mają własne liczby — dziś samego toporka — więc zdania D-458 i D-380 mówią ją ogólnie, „już założone: {rzecz}”, i następny taki przedmiot kieszeni dostaje ją z samych danych (pytanie 9). Na ekranie Postać gracz dalej może przed przejściem włożyć drugi toporek do innej kieszeni: ekran wkłada rzecz ze skrzynki osobną drogą, która odmów „Załóż” nie zna (fakt z kodu na 71cb1f1c: `putOnPiece` w `src/browser/sim/gear.ts`), i tak zostaje. Ten drugi toporek bierze się ze skrzynki, a toporek zrobiony w przejściu trafia do skrzynki tylko z listy „Wynieś” planu wyprawy przy domknięciu przejścia, gdy skrzynka ma wolne miejsce (D-179; fakty z kodu na 71cb1f1c: `putOnPiece` odmawia, gdy skrzynka nie ma sztuki, a „Wytwórz” kładzie wytworzoną sztukę do plecaka, `src/browser/sim/run.ts`). Gdy kieszenie trzymają kilka toporków, zbieranie bierze toporek z kieszeni najbliżej początku, która toporek trzyma, w kolejności kieszeni, w jakiej „Załóż” je wypełnia (D-458: „into the first empty pocket”), także wtedy, gdy gracz włożył nowy toporek do kieszeni bliżej początku niż kieszeń starszego; pozostałe czekają i działają same, gdy pierwszy pęknie (pytanie 2, punkt 3.1; pytanie 7).

### `task.md:36-36` To do

10. Toporek ma wiersz w danych przedmiotów z nazwą „toporek”, trzema formami nazwy przy liczbach, które wybiera cykl, ikoną i tytułem ikony (D-444); ikonę z game-icons.net, którą wybiera cykl, w `assets/icons/` z wpisem w sekcji „Autorzy grafiki” (D-27); i zdarzenie, które odsłania go graczowi — pierwszy zebrany kamień — w danych obok przedmiotu (D-128) (pytanie 2, punkty 1 i 8).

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
