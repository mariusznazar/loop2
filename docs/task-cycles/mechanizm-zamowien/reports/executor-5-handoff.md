# Handoff: executor of slice 5

The person who requested this task cycle has delegated intermediate choices to the orchestrator.

- Worktree (work from its root): the worktree's root, base of your slice: f78dae27
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; your variant is "a slice, or the retry of a slice".
- Your section of the plan stands below, word for word; its *Read* is your selection. Line ranges of code, tests and guidelines in it were measured before earlier slices: where they moved, find the passage by the name given. The current ranges of the foundation entries stand below and hold over the plan's.
- The frozen task, the spec and the plan lie in `docs/task-cycles/mechanizm-zamowien/` (`task.md`, `spec.md`, `plan.md`); read the passages your *Read* names, copied below.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/executor-5-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-5/`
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

### Slice 5 — what a finished „Wytwórz” makes on an order is marked or counted, and cords that go take the uncounted first

- **Goal:** Slice 1 gave the solving condition of a map the field `madeHere` (the items asked for, with counts) and the tests the helper `tests/sim/laid-map.mjs`; slice 4 gave `Piece` the optional key `madeHere: true` and the map run the field `madeHereCounts`. An order is a map whose condition asks for pieces made there. A new module `src/browser/sim/made-here.ts` answers: which items a map asks for (a list, empty where the map is no order); how many pieces of an item count now in a run (for a kind kept piece by piece the marked ones in the backpack and the gear, for a counted item the number kept); and the counts after pieces went: each number the smaller of itself and the pieces of that item left in the backpack, an item at 0 leaving the record. A finished „Wytwórz” of an asked kind kept piece by piece puts the mark on the made piece; of an asked counted item it takes the recipe's pieces, then applies the rule of the counts, then adds one. The rule of the counts is applied once, where the end of an action lands (`finishUse` in `src/browser/sim/landing.ts`), so that every action that takes the item obeys it; an action whose effect does not take hold still gives back the very value it got. The landing gets the asked items as an argument from the caller that has the map (*Choices*, 3), and looks no map up. On a map that is no order, and for an item not asked for, no piece has the key and the counts stay empty. A piece brought in, repaired („Napraw”), sharpened („Naostrz”) or patched („Załataj”) gets no mark. The new module gets its line in the table of `guidelines/coding-simulation-module.md`. The new `tests/sim/made-here.test.mjs`, which starts red, shows all of this on laid maps: a made hatchet and a made cord; 2 cords made, both used and 2 others received counting 0; brought cords going first under the recipe of the club; those three actions marking nothing; a map that is no order; a failed making.
- **Change:** `src/browser/sim/made-here.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/run.ts` · `guidelines/coding-simulation-module.md` · `tests/sim/made-here.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `src/browser/AGENTS.md` · `docs/task-cycles/mechanizm-zamowien/task.md:29-31` To do, point 1, what counts · `docs/task-cycles/mechanizm-zamowien/task.md:38-38` To do, point 3 · `docs/task-cycles/mechanizm-zamowien/task.md:346-346` Settlements to record, uncounted first · `docs/task-cycles/mechanizm-zamowien/spec.md:68-90` Decisions 4 and 5 · `docs/task-cycles/mechanizm-zamowien/spec.md:99-114` Decision 7 · `foundations/decisions.md:6519-6554` D-136 · `foundations/decisions.md:14844-14863` D-469 · `foundations/decisions.md:7562-7575` D-484 · `foundations/decisions.md:14972-14991` D-561 · `foundations/decisions.md:299-323` D-18 · `foundations/invariants.md:226-234` simulation-inputs · `foundations/invariants.md:236-245` content-identifiers · `src/browser/sim/pieces.ts` · `src/browser/sim/types.ts:360-505` the run's character and the map run · `src/browser/sim/mending.ts:60-131` sharpening and patching · `tests/sim/craft-and-tend.test.mjs:1-140` the setup of the tests of making
- **Model:** same — the orchestrator of this cycle runs on Sonnet, so the class below it is Haiku; the slice carries rules of its own that a failed retry would stop the cycle on
- **Risk:** none
- **Checks:** `npm test -- tests/sim/made-here.test.mjs` · `npm test -- tests/sim/craft-and-tend.test.mjs` · `npm test -- tests/sim/mending.test.mjs` · `npm test -- tests/sim/flint.test.mjs` · `npm test -- tests/sim/simulation-inputs.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 1 and 4 · Foundation entries, rows 3, 12 and 14

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-136: whole, from the definition, without the two pieces left to tasks 9 and 12; *Verification* names this task's tests — D-136
- Foundation entries, row 12 — D-469: the number of pieces made there beside the count of a counted item — D-469
- Foundation entries, row 14 — D-484: the same, and every action that takes a counted item — D-484

## Current ranges of the foundation entries

- D-136: `foundations/decisions.md:6523-6571`
- D-469: `foundations/decisions.md:14866-14886`
- D-484: `foundations/decisions.md:7578-7594`
- D-561: `foundations/decisions.md:14996-15016`
- D-18: `foundations/decisions.md:299-324`
- simulation-inputs: `foundations/invariants.md:226-235`
- content-identifiers: `foundations/invariants.md:236-246`

## Passages of the task and the spec your *Read* names

### docs/task-cycles/mechanizm-zamowien/task.md:29-31 — To do, point 1, what counts

1. Warunek rozwiązania mapy umie prosić o sztuki przedmiotu zrobione na tej mapie w tym przejściu, na przykład o 3 toporki. Rzecz przyniesiona gotowa się nie liczy, a naprawa, naostrzenie i załatanie nie są zrobieniem sztuki. Warunek nazywa przedmiot i liczbę, nigdy czynność, narzędzie ani archetyp (D-136). Gra kończy przejście w minucie, w której warunek jest spełniony.
   - Na koniec postać musi mieć wszystkie policzone sztuki, w plecaku albo na sobie (Q8 b). Sztuka zużyta, złamana albo wyrzucona przestaje się liczyć i licznik spada, na przykład z 3/4 na 2/4; gdy to było spełnione wymaganie, przestaje być spełnione.
   - Gra odróżnia sztukę zrobioną tutaj od przyniesionej. Sztuka rzeczy trzymanej po egzemplarzu (toporek, ubranie, nóż) nosi znak, że powstała w tym przejściu, i zachowuje go w plecaku i na postaci. Sznury są samą liczbą, więc gra pamięta, ile z nich powstało tutaj, a gdy sznur ubywa, najpierw ubywa niepoliczony. Znak i liczba należą do przejścia. Zakończone przejście trzyma je dalej, więc pasek po rozwiązaniu albo śmierci pokazuje stan ostatniej minuty (D-133). Nie przechodzą do skrzynki ani do wyposażenia postaci poza przejściem: tam sztuka jest zwykłą rzeczą.
### docs/task-cycles/mechanizm-zamowien/task.md:38-38 — To do, point 3

3. Zamówienie może prosić o rzecz trzymaną po egzemplarzu, bo ta nosi znak, a z rzeczy, które gra trzyma jako samą liczbę, tylko o sznur. Nosidła mechanizm nie obejmuje, bo gra trzyma je jako samą liczbę i nosi na plecach; opatrunku, okładu, suszonej jagody, szczapy i pochodni też nie. Zadanie nie dodaje przedmiotów, umiejętności, gałęzi ani map i nikomu nie odmawia wejścia na mapę.
### docs/task-cycles/mechanizm-zamowien/task.md:346-346 — Settlements to record, uncounted first

| 9 (13) | Rzeczy liczonej samą liczbą, jak sznur, ubywa najpierw z niepoliczonych, przy każdej czynności, która ją zużywa. | sentence of D-484 i D-469 | Q15 (a); punkt 1 *To do* | sznury policzone zużyte przed przyniesionymi |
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
### docs/task-cycles/mechanizm-zamowien/spec.md:99-114 — Decision 7

### 7. One module for what is made here

A new module of the simulation, `src/browser/sim/made-here.ts`, holds the rules below. Its row goes into the table of `guidelines/coding-simulation-module.md`.

| It answers | From | Unit |
| --- | --- | --- |
| which items a map asks for | the map's definition | list of items, empty where the map is no order |
| how many pieces of an item count now | the run's character and the run's counts | pieces: marked ones in backpack and gear for a kind kept piece by piece, the kept number for a counted item |
| the run with nothing counted | the run | the same run, its pieces unmarked in backpack and gear, its counts empty |
| the counts after pieces went | the counts and the backpack | pieces, by the rule of decision 5 |
| a piece as it stands outside a map run | the piece | the piece without the mark |

The landing of an action learns the asked items from its caller, which has the map; it does not look a map up.

- Rejected: the rules spread over `pieces.ts`, `landing.ts`, `programs.ts` and `solving.ts` — a rule in four files, two of them near the threshold of size.
- Cost if wrong: low.
