# Handoff: executor of slice 4

The person who requested this task cycle has delegated intermediate choices to the orchestrator.

- Worktree (work from its root): the worktree's root, base of your slice: 99628910
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; your variant is "a slice, or the retry of a slice".
- Your section of the plan stands below, word for word; its *Read* is your selection. Line ranges of code, tests and guidelines in it were measured before earlier slices: where they moved, find the passage by the name given. The current ranges of the foundation entries stand below and hold over the plan's.
- The frozen task, the spec and the plan lie in `docs/task-cycles/mechanizm-zamowien/` (`task.md`, `spec.md`, `plan.md`); read the passages your *Read* names, copied below.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/executor-4-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-4/`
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

### Slice 4 — a map run and its saved document can hold the mark of a made piece and the number of made cords

- **Goal:** `Piece` in `src/browser/sim/pieces.ts` has an optional key `madeHere` whose only value is `true`: the piece was made by „Wytwórz” in this map run on a map that asks for its item. `MapRun` has a required field `madeHereCounts`: for each counted item made here that still counts, its number, at least 1; every new map run starts with it empty. Nothing sets either yet; slice 5 does. `samePiece` stays blind to the mark, and its description says why: it compares pieces where the mark is no part of what the piece is. The strict load of `src/browser/sim/saved-game.ts` reads the mark only on the pieces of a map run, manual and in a loop: its backpack, its gear and the same two of its last combat's result; there the key is absent or `true`, and `false` or any other value refuses the document as `shape`. On a piece of the chest or of a character's gear the key is a foreign one and refuses it. `madeHereCounts` is a required key; its keys are counted items of the game's data, its values whole numbers from 1 up to the number of that item in the backpack of the same run; more, 0, a fraction, a kind kept piece by piece or an unknown item refuses the document as `shape`. The load does not ask whether the map asks for the item. The reader of older and damaged documents (`carried-*.ts`) passes over both and gets no code: it builds a piece from its own fields and starts no run. `tests/sim/carried-fields.test.mjs` names both as passed over, for the manual run and the loop, in the backpack, the gear and the counts. The full documents of the tests get a marked piece and counted cords in the manual run and in the loop, on pieces and cords they already hold where that is possible. The new `tests/sim/saved-game-made-here.test.mjs`, which starts red, shows each acceptance and each refusal above, a marked and counted manual run and loop loading and saving back alike, and the same documents, carried by the reader under version 26 and as a damaged one, ending both runs with the ready pieces in the chest without the mark. `SAVED_GAME_VERSION` stays as it is: the shape changes under a version that no server holds yet, and slice 14 raises it; do not raise it here. The comment near line 605 of `src/browser/sim/types.ts` that says what a run takes in is cut by names the backpack and the entry cap alone: add the map's list of items that do not go in (D-187). The parallel task „czary” changes `saved-game.ts`, `types.ts` and the fixture too, so the additions stay small and nothing is moved.
- **Change:** `src/browser/sim/pieces.ts` · `src/browser/sim/types.ts` · `src/browser/sim/run.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/saved-game-documents.mjs` · `tests/sim/carried-fields.test.mjs` · `tests/sim/saved-game-made-here.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Behaviour, not implementation · `guidelines/testing.md:282-563` AI in tests to the end · `guidelines/testing.md:198-198` Trust boundaries, src/browser/sim/saved-game.ts · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `docs/task-cycles/mechanizm-zamowien/task.md:47-51` To do, point 5 · `docs/task-cycles/mechanizm-zamowien/task.md:347-347` Settlements to record, the mark and the reader · `docs/task-cycles/mechanizm-zamowien/spec.md:68-90` Decisions 4 and 5 · `docs/task-cycles/mechanizm-zamowien/spec.md:140-149` Decision 10 · `foundations/decisions.md:4033-4101` D-206 · `foundations/decisions.md:702-791` D-213 · `foundations/decisions.md:14844-14863` D-469 · `foundations/invariants.md:1047-1055` save-version · `foundations/invariants.md:1387-1395` saved-game-reader · `src/browser/sim/saved-game.ts:150-325` the reading helpers · `src/browser/sim/saved-game.ts:588-650` the team · `src/browser/sim/saved-game.ts:684-826` the pieces and their holders · `src/browser/sim/saved-game.ts:1047-1097` the result of a combat · `src/browser/sim/saved-game.ts:1239-1430` the keys and the reading of a map run · `tests/sim/saved-game-fixture.mjs:1-60` the head of the fixture · `tests/sim/saved-game-fixture.mjs:680-760` the character of the manual run · `tests/sim/saved-game-fixture.mjs:870-925` the result of its last combat · `tests/sim/saved-game-fixture.mjs:1385-1445` the character of the loop · `tests/sim/saved-game-fixture.mjs:2025-2076` the helpers of the fixture · `src/browser/sim/carried-team.ts:135-160` how the reader builds a piece
- **Model:** same — the orchestrator of this cycle runs on Sonnet, so the class below it is Haiku; the slice carries rules of its own that a failed retry would stop the cycle on
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/saved-game-made-here.test.mjs` · `npm test -- tests/sim/carried-fields.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game-admitted.test.mjs` · `npm test -- tests/sim/carried-save.test.mjs` · `npm test -- tests/sim/carried-outings.test.mjs` · `npm test -- tests/sim/carried-versions.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Foundation entries, row 12

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 12 — D-469: the number of pieces made there beside the count of a counted item — D-469

## Current ranges of the foundation entries

- D-206: `foundations/decisions.md:4033-4102`
- D-213: `foundations/decisions.md:702-792`
- D-469: `foundations/decisions.md:14866-14886`
- save-version: `foundations/invariants.md:1047-1056`
- saved-game-reader: `foundations/invariants.md:1387-1396`

## Passages of the task and the spec your *Read* names

### docs/task-cycles/mechanizm-zamowien/task.md:47-51 — To do, point 5

5. Zapis gry dostaje dla trwającego przejścia znak przy egzemplarzu zrobionym na mapie i liczbę zrobionych na niej sznurów, a wersja zapisu rośnie o jeden. Zmiana idzie według listy „Co robi autor zmiany kształtu zapisu” w `guidelines/coding-saved-game.md`. Dla tego zadania wynika z niej:
   - Pełny zapis bieżącej wersji w teście dostaje trwające przejście i pętlę z oznaczoną sztuką i z policzonymi sznurami. Zapis wersji, która przestaje być bieżąca, zostaje w teście w całości, z tym, co ma z niego zostać.
   - Czytnik starszego zapisu wymienia znak i liczbę jako **pomijane**, w przejściu ręcznym i w pętli. Przy zmianie wersji trwające przejście i pętla się kończą, więc nie ma czego liczyć dalej. Gotowe sztuki z plecaka idą do skrzynki, ile się zmieści, a na następnej wyprawie są rzeczami przyniesionymi i do zamówienia się nie liczą.
   - Rozwiązane zamówienie nie przepada: przejście, które skończyło się rozwiązaniem mapy, najpierw się rozlicza, a do tego znak nie jest potrzebny.
   - Wiersza ze starą nazwą nie ma, bo zadanie niczego z danych gry nie usuwa ani nie przemianowuje.
### docs/task-cycles/mechanizm-zamowien/task.md:347-347 — Settlements to record, the mark and the reader

| 10 (16) | Znak sztuki i liczba sznurów należą do przejścia: nie przechodzą z niego do skrzynki ani do wyposażenia postaci, a czytnik starszego zapisu je pomija. | data or code: `src/browser/sim/saved-game.ts` | lista „Co robi autor zmiany kształtu zapisu”; punkt 5 *To do* | sztukę ze skrzynki, która liczy się na następnej wyprawie |
### docs/task-cycles/mechanizm-zamowien/spec.md:68-90 — Decisions 4 and 5

### 4. The mark on a piece

`Piece` gets an optional key `madeHere` whose only value is `true`. It is present only on a piece that „Wytwórz” finished in this map run, of an item this map's condition asks for. On any other map, and for any other item, no piece ever has the key, so an existing run stays equal to today's in every value.

The mark lives by the copies the game already makes: `copyPiece` and the functions of wear, mending, sharpening, patching, strengthening and renewal copy a piece with all its keys, and „Załóż”, the refill of the hand and taking off move the piece itself. The combat result and its copy back into the run therefore keep it with no change of the combat. The maker adds no list of keys to any of these places; a test holds each of them (*Left to the maker*).

`samePiece` stays blind to the mark. It compares pieces outside a map run and the gear left by a run with the gear of the character, and in both the mark is not part of what the piece is. Its description says so.

- Rejected: a required boolean on every piece — every chest, every gear and every document grows by a key that means nothing there, and a chest could then claim a made piece. A list of indices or identities beside the pieces — each filter, wear and move would have to renumber it. A mark on every map — it would change the runs and saves of today's maps for no reader. The number of the map run on the piece instead of a mark — the reset at a change of the program would need a second number.
- Cost if wrong: medium. The key is in the saved shape, so another form costs one more raise of the version.

### 5. The count of a counted item

A map run, manual or in a loop, gets a required field `madeHereCounts`: for each counted item made here that still counts, its number, at least 1. A run starts with it empty, and an item whose number falls to 0 leaves it.

„Uncounted go first” is one rule: after an action has taken pieces, the number is the smaller of itself and the pieces of that item left in the backpack. The rule is applied once, where the end of an action lands (`finishUse`), so „Wyrzuć”, a recipe and every later action that takes the item obey it with nothing of their own. For „Wytwórz” the recipe's pieces go first, then the rule, then the made piece adds one, if the map asks for it. An action whose effect does not take hold still hands back the very value it got, as its caller expects today.

The number is lowered when the pieces go and not when the count is read. Read late, a character that made 2 cords, used both and received 2 others would show 2.

No action of combat takes the orderable counted item, which fits no slot. The description of the type of decision 1 says that a counted item that combat can take needs the same rule at the combat's result before it is added there.

- Rejected: a count of the cords brought in, lowered first — it has to grow with every other source of cords, and a source forgotten shows as a made one. A rule in each action — „Załataj” or a later action forgets it. Splitting the backpack into two counts — every reader of the backpack changes.
- Cost if wrong: medium, for the same reason as decision 4.
### docs/task-cycles/mechanizm-zamowien/spec.md:140-149 — Decision 10

### 10. The saved game state

- The version rises by one.
- The mark is read only on the pieces of a map run, manual and in a loop: its backpack, its gear and the same two of its last combat's result. There the key is absent or `true`; `false` and every other value refuse the document. On a piece of the chest or of a character's gear the key is a foreign one and refuses it.
- `madeHereCounts` is a required key of a map run. Its keys are counted items of the game's data, its values whole numbers from 1 up to the number of that item in the backpack of the same run. More than the backpack holds is a document at odds with itself and is refused as a shape the game does not admit (D-213). A key of a kind kept piece by piece is refused, as in the counts of blows.
- The load does not ask whether the map asks for the item: a map's data may change under a save, and such a document loads as it stands. A count or a mark the condition does not ask for is read by nobody.
- The reader of older and damaged documents passes over both. It already builds a piece from its own fields and starts no run, so it gains no code; both fields are named as passed over, for the manual run and for the loop, in the backpack, the gear and the counts. This answers the task's question: the run is not passed over whole, since its pieces are carried, so the two rows are needed.

- Rejected: the marked pieces saved as a list beside the pieces — two shapes for one thing, and an index out of range to check. The mark accepted on every piece — the load would admit a chest the game never makes and must never count. The counts omitted where empty — a missing key and an empty one would mean the same.
- Cost if wrong: one more raise of the version, which ends the runs of every player.
