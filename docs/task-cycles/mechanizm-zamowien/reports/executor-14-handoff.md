# Handoff: executor of slice 14

The person who requested this task cycle has delegated intermediate choices to the orchestrator.

- Worktree (work from its root): the worktree's root, base of your slice: ff014613
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; your variant is "a slice, or the retry of a slice".
- Your section of the plan stands below, word for word; its *Read* is your selection. Line ranges of code, tests and guidelines in it were measured before earlier slices: where they moved, find the passage by the name given. The current ranges of the foundation entries stand below and hold over the plan's.
- The frozen task, the spec and the plan lie in `docs/task-cycles/mechanizm-zamowien/` (`task.md`, `spec.md`, `plan.md`); read the passages your *Read* names, copied below.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/executor-14-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-14/`
- `cycle.md` and the other files of the record directory are not yours to read unless named here.
- Limits on running checks, set by the person who started the cycle: do not run the full gate (`npm test` with no argument). One test file is `npm test -- <path>`. Run one test run at a time and at most 3 test processes (`--test-concurrency=3` where you call `node --test` yourself); run long commands in the background. No `progression` measurement. A browser only one at a time, headless, with at least 6 GB of memory free. Never run anything that opens a window on the screen.
- `node_modules` is installed in the worktree. Commit your work by path, in English, in the form of the repository's history.
- Other agents and sessions work in other worktrees: write only in yours.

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

## Your slice

### Slice 14 — the saved game has its next version, and the document of the version before is kept whole

- **Goal:** `SAVED_GAME_VERSION` in `src/browser/sim/saved-game.ts` rises by one, once in the whole change, because slice 4 added to the shape the mark `madeHere` of a piece of a map run and its field `madeHereCounts`. The number is 28: task 5 (version 27) merges first, and whichever of this task and „czary” has a green request first takes 28; should „czary” merge before this task, the number becomes 29 when `main` is merged in. Keep the number, and whatever in the tests names it or the step from the version before, in as few places as the existing pattern allows, so that the later change to 29 is small. The full document of the version that stops being current is kept whole in `tests/sim/carried-documents.mjs`, written out and not built from the fixture, as `DOCUMENT_OF_26` stands there: the fixture of that version without the two new fields, taken from `git show` of `tests/sim/saved-game-fixture.mjs` at the commit before slice 4, or at the merged `main`. A document of that version already there from „czary” stays. `tests/sim/carried-versions.test.mjs` says what stays of it: the characters, the programs and the skills, a running manual map run and a loop ended, and their ready pieces in the chest, where the loaded game holds no mark. It also shows that a solved, not yet settled order of that version is settled first and does not perish. `tests/sim/carried-fields.test.mjs` checks the fields of that document under its version, as it does those of version 26. The numbers of the version in the other tests move. Neither the shape nor the reader changes here. The sentence above `DOCUMENT` in `tests/sim/saved-game-fixture.mjs` that says the document was rewritten without a raise of the version turns false with the raise and is removed. The report names the version taken and the commit it was read from, since the merge of `main` before the request may ask for this once more.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-documents.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-fields.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Behaviour, not implementation · `guidelines/testing.md:282-563` AI in tests to the end · `guidelines/testing.md:198-198` Trust boundaries, src/browser/sim/saved-game.ts · `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `docs/task-cycles/mechanizm-zamowien/task.md:47-51` To do, point 5 · `docs/task-cycles/mechanizm-zamowien/task.md:183-184` Context, the number of the version · `docs/task-cycles/mechanizm-zamowien/task.md:215-216` Questions carried to cycle, the reader and the version · `docs/task-cycles/mechanizm-zamowien/spec.md:140-149` Decision 10 · `docs/task-cycles/mechanizm-zamowien/spec.md:225-225` Left to the maker, the documents · `foundations/decisions.md:4033-4101` D-206 · `foundations/decisions.md:702-791` D-213 · `foundations/invariants.md:1047-1055` save-version · `foundations/invariants.md:1387-1395` saved-game-reader · `src/browser/sim/saved-game.ts:96-125` the version · `tests/sim/saved-game-fixture.mjs:55-62` the version of the manual document · `tests/sim/saved-game-fixture.mjs:1625-1632` the version of the second document · `tests/sim/carried-documents.mjs:1-60` the head of the documents · `tests/sim/carried-documents.mjs:3040-3110` the head of DOCUMENT_OF_26 · `tests/sim/saved-game-pieces.test.mjs:272-300` the number of the version · `tests/sim/saved-game-spells.test.mjs:222-300` the versions refused · `tests/sim/saved-game-spells.test.mjs:625-640` no second raise
- **Model:** same — the orchestrator of this cycle runs on Sonnet, so the class below it is Haiku; the slice carries rules of its own that a failed retry would stop the cycle on
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/carried-versions.test.mjs` · `npm test -- tests/sim/carried-fields.test.mjs` · `npm test -- tests/sim/carried-save.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs` · `npm test -- tests/sim/saved-game-made-here.test.mjs` · `npm test -- tests/view/page-carried-save.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 4, 8 and 9

The plan's measure gave this slice `fits by ranges of tests/sim/carried-documents.mjs`: read that file by the ranges named, not whole; the two tests where only the number of the version moves (`saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs`) and `saved-game.ts` by search and the ranges around the hits, you change one constant there. The base of the plan is older than your base: take the fixture of the version before from the commit before slice 4 (99628910). Never write outside your worktree; give every path you write as one under it.

## Current ranges of the foundation entries

- D-206: `foundations/decisions.md:4033-4102`
- D-213: `foundations/decisions.md:702-792`
- save-version: `foundations/invariants.md:1047-1056`
- saved-game-reader: `foundations/invariants.md:1387-1396`

## Passages of the task and the spec your *Read* names

### docs/task-cycles/mechanizm-zamowien/task.md:47-51 — To do, point 5

5. Zapis gry dostaje dla trwającego przejścia znak przy egzemplarzu zrobionym na mapie i liczbę zrobionych na niej sznurów, a wersja zapisu rośnie o jeden. Zmiana idzie według listy „Co robi autor zmiany kształtu zapisu” w `guidelines/coding-saved-game.md`. Dla tego zadania wynika z niej:
   - Pełny zapis bieżącej wersji w teście dostaje trwające przejście i pętlę z oznaczoną sztuką i z policzonymi sznurami. Zapis wersji, która przestaje być bieżąca, zostaje w teście w całości, z tym, co ma z niego zostać.
   - Czytnik starszego zapisu wymienia znak i liczbę jako **pomijane**, w przejściu ręcznym i w pętli. Przy zmianie wersji trwające przejście i pętla się kończą, więc nie ma czego liczyć dalej. Gotowe sztuki z plecaka idą do skrzynki, ile się zmieści, a na następnej wyprawie są rzeczami przyniesionymi i do zamówienia się nie liczą.
   - Rozwiązane zamówienie nie przepada: przejście, które skończyło się rozwiązaniem mapy, najpierw się rozlicza, a do tego znak nie jest potrzebny.
   - Wiersza ze starą nazwą nie ma, bo zadanie niczego z danych gry nie usuwa ani nie przemianowuje.
### docs/task-cycles/mechanizm-zamowien/task.md:183-184 — Context, the number of the version

- **Zadanie 7 (czary) idzie w tym samym czasie, z tej samej gałęzi**, i też podnosi wersję zapisu. Na gałęzi wytwarzania wersja to 27 (`SAVED_GAME_VERSION`, `src/browser/sim/saved-game.ts`), a każde z obu zadań podnosi ją o jeden. Oba cykle biorą numer z `main` tuż przed scaleniem, a to, które scala się później, wciąga `main` i poprawia swój zapis testowy.
- **Przerwy dla graczy.** Wytwarzanie, czary i mechanizm zamówień podnoszą wersję zapisu, a każde takie wejście kończy graczom trwające przejście i pętlę. Mariusz prosił o jak najmniej takich przerw, więc doradca dnia scala czary i mechanizm w miarę możliwości jedno po drugim. Źródło: human — doradca dnia dla Mariusza, 2026-12-23: „czary i mechanizm scalę w miarę możliwości jedno po drugim. Oba cykle biorą numer wersji z main tuż przed scaleniem.”
### docs/task-cycles/mechanizm-zamowien/task.md:215-216 — Questions carried to cycle, the reader and the version

- Czy czytnik starszego zapisu pomija trwające przejście i pętlę w całości. Gdy tak, znak i liczba nie potrzebują osobnego wpisu na liście pomijanych w `tests/sim/carried-fields.test.mjs`.
- Wersja zapisu na `main` tuż przed scaleniem: z niej cykl bierze swój numer, także wtedy, gdy zadanie 7 podniosło ją w tym czasie (*Context*).
### docs/task-cycles/mechanizm-zamowien/spec.md:140-149 — Decision 10

### 10. The saved game state

- The version rises by one.
- The mark is read only on the pieces of a map run, manual and in a loop: its backpack, its gear and the same two of its last combat's result. There the key is absent or `true`; `false` and every other value refuse the document. On a piece of the chest or of a character's gear the key is a foreign one and refuses it.
- `madeHereCounts` is a required key of a map run. Its keys are counted items of the game's data, its values whole numbers from 1 up to the number of that item in the backpack of the same run. More than the backpack holds is a document at odds with itself and is refused as a shape the game does not admit (D-213). A key of a kind kept piece by piece is refused, as in the counts of blows.
- The load does not ask whether the map asks for the item: a map's data may change under a save, and such a document loads as it stands. A count or a mark the condition does not ask for is read by nobody.
- The reader of older and damaged documents passes over both. It already builds a piece from its own fields and starts no run, so it gains no code; both fields are named as passed over, for the manual run and for the loop, in the backpack, the gear and the counts. This answers the task's question: the run is not passed over whole, since its pieces are carried, so the two rows are needed.

- Rejected: the marked pieces saved as a list beside the pieces — two shapes for one thing, and an index out of range to check. The mark accepted on every piece — the load would admit a chest the game never makes and must never count. The counts omitted where empty — a missing key and an empty one would mean the same.
- Cost if wrong: one more raise of the version, which ends the runs of every player.
### docs/task-cycles/mechanizm-zamowien/spec.md:225-225 — Left to the maker, the documents

- The full document of the current version with a marked piece and counted cords in the manual run and in the loop, and the document of the version that stops being current kept whole. The version's number and these documents are settled again after `main` with „czary” is merged in.
