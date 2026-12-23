# Handoff: executor of slice 6

The person who requested this task cycle has delegated intermediate choices to the orchestrator.

- Worktree (work from its root): the worktree's root, base of your slice: f200aad6
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; your variant is "a slice, or the retry of a slice".
- Your section of the plan stands below, word for word; its *Read* is your selection. Line ranges of code, tests and guidelines in it were measured before earlier slices: where they moved, find the passage by the name given. The current ranges of the foundation entries stand below and hold over the plan's.
- The frozen task, the spec and the plan lie in `docs/task-cycles/mechanizm-zamowien/` (`task.md`, `spec.md`, `plan.md`); read the passages your *Read* names, copied below.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/executor-6-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-6/`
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

### Slice 6 — a counted piece stays counted while the character has it, and „Wyrzuć” takes one that does not count first

- **Goal:** After slice 5 a hatchet, a knife or a piece of clothing finished on an order (a map whose condition asks for pieces of it made there) carries the key `madeHere: true`, and `src/browser/sim/made-here.ts` says how many pieces of an item count now. „Wyrzuć” of a kind kept piece by piece takes the first piece of the kind without the mark, and where all are marked the first; with no marks this is today's order, so no question about the map is asked. The change is in `dropped` of `src/browser/sim/landing.ts`. „Wyrzuć — sznur” takes an uncounted cord first by the rule slice 5 put in `finishUse`. „Załóż”, the refill of an empty slot and „Wynieś” keep taking the piece that came first. The mark lives through every copy the game makes, by the copies as they are: the agent adds no list of keys anywhere, and where a test finds a copy that drops the mark it mends that copy. The new `tests/sim/made-here-kept.test.mjs`, whose cases of „Wyrzuć” start red, shows on laid maps: the pick of „Wyrzuć” with a brought and a made piece in both orders, with only made ones, and for cords partly brought and partly made; „Załóż” and the refill taking the first that came; the mark after a combat with and without wear, after wear in a map minute and in gathering, after „Załóż” and taking off, after repair, sharpening, patching and „Odnów”; a made piece that breaks counting no more; a piece brought in unmarked after each of them.
- **Change:** `src/browser/sim/landing.ts` · `tests/sim/made-here-kept.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-simulation-module.md` · `docs/task-cycles/mechanizm-zamowien/task.md:30-33` To do, point 1, what stops counting and what „Wyrzuć” takes · `docs/task-cycles/mechanizm-zamowien/task.md:167-171` Questions to settle, Q15 · `docs/task-cycles/mechanizm-zamowien/spec.md:68-77` Decision 4 · `docs/task-cycles/mechanizm-zamowien/spec.md:92-97` Decision 6 · `docs/task-cycles/mechanizm-zamowien/spec.md:212-226` Left to the maker · `foundations/decisions.md:14927-14940` D-474 · `foundations/decisions.md:7562-7575` D-484 · `foundations/decisions.md:14634-14649` D-457 · `foundations/decisions.md:14651-14666` D-458 · `foundations/decisions.md:14878-14897` D-471 · `foundations/invariants.md:226-234` simulation-inputs · src/browser/sim/made-here.ts, whole, which slice 5 creates · `src/browser/sim/wear.ts` · `src/browser/sim/pieces.ts:318-352` putOn · `tests/sim/drop.test.mjs`
- **Model:** same — the orchestrator of this cycle runs on Sonnet, so the class below it is Haiku; the slice carries rules of its own that a failed retry would stop the cycle on
- **Risk:** none
- **Checks:** `npm test -- tests/sim/made-here-kept.test.mjs` · `npm test -- tests/sim/drop.test.mjs` · `npm test -- tests/sim/pieces-run.test.mjs` · `npm test -- tests/sim/gear-combat-wear.test.mjs` · `npm test -- tests/sim/made-here.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Foundation entries, rows 13 and 14

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 13 — D-474: „Wyrzuć” takes a piece that does not count first — D-474
- Foundation entries, row 14 — D-484: the same, and every action that takes a counted item — D-484

## Current ranges of the foundation entries

- D-474: `foundations/decisions.md:14949-14965`
- D-484: `foundations/decisions.md:7578-7594`
- D-457: `foundations/decisions.md:14656-14672`
- D-458: `foundations/decisions.md:14673-14689`
- D-471: `foundations/decisions.md:14900-14920`
- simulation-inputs: `foundations/invariants.md:226-235`

## Passages of the task and the spec your *Read* names

### docs/task-cycles/mechanizm-zamowien/task.md:30-33 — To do, point 1, what stops counting and what „Wyrzuć” takes

   - Na koniec postać musi mieć wszystkie policzone sztuki, w plecaku albo na sobie (Q8 b). Sztuka zużyta, złamana albo wyrzucona przestaje się liczyć i licznik spada, na przykład z 3/4 na 2/4; gdy to było spełnione wymaganie, przestaje być spełnione.
   - Gra odróżnia sztukę zrobioną tutaj od przyniesionej. Sztuka rzeczy trzymanej po egzemplarzu (toporek, ubranie, nóż) nosi znak, że powstała w tym przejściu, i zachowuje go w plecaku i na postaci. Sznury są samą liczbą, więc gra pamięta, ile z nich powstało tutaj, a gdy sznur ubywa, najpierw ubywa niepoliczony. Znak i liczba należą do przejścia. Zakończone przejście trzyma je dalej, więc pasek po rozwiązaniu albo śmierci pokazuje stan ostatniej minuty (D-133). Nie przechodzą do skrzynki ani do wyposażenia postaci poza przejściem: tam sztuka jest zwykłą rzeczą.
   - Zmiana programu, która zeruje passę, zeruje też licznik zamówienia, a przełączenie na inny program tak samo (Q7 a): sztuki zostają przy postaci bez znaku i się nie liczą. Zajmują miejsce w plecaku.
   - „Wyrzuć” bierze na takiej mapie najpierw sztukę, która się nie liczy, a wśród równych tę, która przyszła pierwsza; tak samo jest przy sznurach (Q15). Na innych mapach działa jak dziś. „Załóż” i dobranie do pustego miejsca biorą sztukę jak dziś, tę, która przyszła pierwsza (D-474).
### docs/task-cycles/mechanizm-zamowien/task.md:167-171 — Questions to settle, Q15

- Q15. Którą sztukę bierze „Wyrzuć” na mapie z zamówieniem? (dla doradcy dnia; zmienia D-474)
  - Answer: a — najpierw sztukę, która się nie liczy. Jedna zasada dla ubrań, toporków, noży i sznurów.
  - Not chosen:
    - b) jak dziś, tę, która leży w plecaku najdłużej — „przypadek rzadki, ale gracz nie zrozumie, czemu licznik spadł.”
  - Source: human — doradca dnia dla Mariusza, 2026-12-22: „I a, II a, III a, IV a, V a.”; paczka `.runs/project-refinement/runda-9-definicja-paczka-doradca.md`, część V
### docs/task-cycles/mechanizm-zamowien/spec.md:68-77 — Decision 4

### 4. The mark on a piece

`Piece` gets an optional key `madeHere` whose only value is `true`. It is present only on a piece that „Wytwórz” finished in this map run, of an item this map's condition asks for. On any other map, and for any other item, no piece ever has the key, so an existing run stays equal to today's in every value.

The mark lives by the copies the game already makes: `copyPiece` and the functions of wear, mending, sharpening, patching, strengthening and renewal copy a piece with all its keys, and „Załóż”, the refill of the hand and taking off move the piece itself. The combat result and its copy back into the run therefore keep it with no change of the combat. The maker adds no list of keys to any of these places; a test holds each of them (*Left to the maker*).

`samePiece` stays blind to the mark. It compares pieces outside a map run and the gear left by a run with the gear of the character, and in both the mark is not part of what the piece is. Its description says so.

- Rejected: a required boolean on every piece — every chest, every gear and every document grows by a key that means nothing there, and a chest could then claim a made piece. A list of indices or identities beside the pieces — each filter, wear and move would have to renumber it. A mark on every map — it would change the runs and saves of today's maps for no reader. The number of the map run on the piece instead of a mark — the reset at a change of the program would need a second number.
- Cost if wrong: medium. The key is in the saved shape, so another form costs one more raise of the version.
### docs/task-cycles/mechanizm-zamowien/spec.md:92-97 — Decision 6

### 6. „Wyrzuć” of a piece

„Wyrzuć” takes the first piece of the kind without the mark, and where all are marked the first. With no marks this is today's order, so there is no question about the map. „Załóż”, the refill of a slot and „Wynieś” keep taking the first that came.

- Rejected: asking the map before choosing — the mark already says it.
- Cost if wrong: low.
### docs/task-cycles/mechanizm-zamowien/spec.md:212-226 — Left to the maker

## Left to the maker

- Names inside the module and the helper, the split into functions and files, and the order of the slices. The names `madeHere`, `madeHereCounts` and `keepsOut` are the contract of the data and the save; change one only everywhere.
- Which existing test files take the new cases. The tests must show at least:
  - every criterion of the task on laid maps, for a kind kept piece by piece, for cords partly brought and partly made, and for a kit partly worn;
  - the mark living through each copy: a combat with and without a loss, wear, „Załóż” and taking off, repair, sharpening and patching; and none of these marking a piece brought in;
  - the mark gone from the chest and from the gear of the character after a completion and at each other end of a run with gear, while the ended run keeps it, and a next run starting at zero;
  - a reset with „Mapy” and without „Postacie” while an unfinished manual run and a loop on an order hold marked pieces in the backpack and the gear: no mark in the chest or on a character, the saved document of the state loading, and a next run on the order that takes those pieces starting at zero;
  - the count of cords after a recipe that takes cords, after „Wyrzuć”, and not growing when other cords come later;
  - each refusal of decision 10, the load of a marked and counted manual run and loop, and an older version ending both runs with the pieces going to the chest unmarked;
  - a run on a map that is no order holding no mark and an empty count;
  - the data: every map's order and list well formed, and each rung's equal to its opener's but for the counts;
  - the judging of a craftsman with „Energia natury poniżej”, whose result would differ if the character had nature energy.
- The full document of the current version with a marked piece and counted cords in the manual run and in the loop, and the document of the version that stops being current kept whole. The version's number and these documents are settled again after `main` with „czary” is merged in.
- The exact markup of two warnings in a row in the header and the menu, within the styleguide.
