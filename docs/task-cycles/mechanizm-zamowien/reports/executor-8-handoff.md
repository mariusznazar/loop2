# Handoff: executor of slice 8

The person who requested this task cycle has delegated intermediate choices to the orchestrator.

- Worktree (work from its root): the worktree's root, base of your slice: 7669b61e
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; your variant is "a slice, or the retry of a slice".
- Your section of the plan stands below, word for word; its *Read* is your selection. Line ranges of code, tests and guidelines in it were measured before earlier slices: where they moved, find the passage by the name given. The current ranges of the foundation entries stand below and hold over the plan's.
- The frozen task, the spec and the plan lie in `docs/task-cycles/mechanizm-zamowien/` (`task.md`, `spec.md`, `plan.md`); read the passages your *Read* names, copied below.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/executor-8-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-8/`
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

### Slice 8 — a piece that leaves a map run is an ordinary piece

- **Goal:** After slice 5 a piece finished on an order (a map whose condition asks for pieces made there) carries `madeHere: true` in the map run; slice 7 gave `src/browser/sim/pieces.ts` the function that gives a piece without that mark. Now no piece keeps the mark outside a map run. The mark goes in the two functions through which every piece of a run reaches the team, not in their callers: `movedToChest` in `src/browser/sim/pieces.ts` puts every piece into the chest without it, and `teamAtRunEnd` in `src/browser/sim/gear.ts` takes it off in both its copies of a piece, to the gear of the character and, for a slot the player changed meanwhile, to the chest. The ended run itself keeps its marks and counts, so that its bar still reads as at the last minute. The new `tests/sim/made-here-leaves.test.mjs`, which starts red, shows on laid orders: no mark in the chest or on a character after a completion of a manual run and of a run of a loop, „Zakończ”, „Restart”, a death with a use of the resurrection left, and the stop of a loop; the ended run still holding its marks and counts; a next run on the order that takes those pieces in, by the trip plan and in the gear, starting with nothing counted; a changed slot; and a reset with „Mapy” and without „Postacie” while an unfinished manual run and a loop hold marked pieces in the backpack and the gear: no mark in the chest or on a character, the saved document of the state loading, and the next run on the order starting at zero.
- **Change:** `src/browser/sim/pieces.ts` · `src/browser/sim/gear.ts` · `tests/sim/made-here-leaves.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-simulation-module.md` · `docs/task-cycles/mechanizm-zamowien/task.md:31-31` To do, point 1, where the mark belongs · `docs/task-cycles/mechanizm-zamowien/task.md:347-347` Settlements to record, the mark belongs to the map run · `docs/task-cycles/mechanizm-zamowien/spec.md:116-126` Decision 8 · `docs/task-cycles/mechanizm-zamowien/spec.md:212-219` Left to the maker, the ends of a run · `foundations/decisions.md:10179-10201` D-183 · `foundations/decisions.md:14683-14696` D-460 · `foundations/decisions.md:4562-4578` D-546 · `foundations/invariants.md:987-995` trip-run-end · `foundations/invariants.md:226-234` simulation-inputs · src/browser/sim/made-here.ts, whole, which slice 5 creates · `src/browser/sim/closed-outings.ts` · `src/browser/sim/reset-scope.ts` · `tests/sim/closed-outings.test.mjs:1-135` the setup of an ended outing · `tests/sim/reset-scope.test.mjs:1-90` the setup of a reset
- **Model:** same — the orchestrator of this cycle runs on Sonnet, so the class below it is Haiku; the slice carries rules of its own that a failed retry would stop the cycle on
- **Risk:** none
- **Checks:** `npm test -- tests/sim/made-here-leaves.test.mjs` · `npm test -- tests/sim/gear-transfer.test.mjs` · `npm test -- tests/sim/pieces-transfer.test.mjs` · `npm test -- tests/sim/closed-outings.test.mjs` · `npm test -- tests/sim/reset-scope.test.mjs` · `npm test -- tests/sim/loop.test.mjs` · `npm test -- tests/sim/simulation-inputs.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 4, 5 and 7 · Foundation entries, row 3

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-136: whole, from the definition, without the two pieces left to tasks 9 and 12; *Verification* names this task's tests — D-136

## Current ranges of the foundation entries

- D-183: `foundations/decisions.md:10197-10220`
- D-460: `foundations/decisions.md:14705-14719`
- D-546: `foundations/decisions.md:4562-4579`
- trip-run-end: `foundations/invariants.md:987-996`
- simulation-inputs: `foundations/invariants.md:226-235`

## Passages of the task and the spec your *Read* names

### docs/task-cycles/mechanizm-zamowien/task.md:31-31 — To do, point 1, where the mark belongs

   - Gra odróżnia sztukę zrobioną tutaj od przyniesionej. Sztuka rzeczy trzymanej po egzemplarzu (toporek, ubranie, nóż) nosi znak, że powstała w tym przejściu, i zachowuje go w plecaku i na postaci. Sznury są samą liczbą, więc gra pamięta, ile z nich powstało tutaj, a gdy sznur ubywa, najpierw ubywa niepoliczony. Znak i liczba należą do przejścia. Zakończone przejście trzyma je dalej, więc pasek po rozwiązaniu albo śmierci pokazuje stan ostatniej minuty (D-133). Nie przechodzą do skrzynki ani do wyposażenia postaci poza przejściem: tam sztuka jest zwykłą rzeczą.
### docs/task-cycles/mechanizm-zamowien/task.md:347-347 — Settlements to record, the mark belongs to the map run

| 10 (16) | Znak sztuki i liczba sznurów należą do przejścia: nie przechodzą z niego do skrzynki ani do wyposażenia postaci, a czytnik starszego zapisu je pomija. | data or code: `src/browser/sim/saved-game.ts` | lista „Co robi autor zmiany kształtu zapisu”; punkt 5 *To do* | sztukę ze skrzynki, która liczy się na następnej wyprawie |
### docs/task-cycles/mechanizm-zamowien/spec.md:116-126 — Decision 8

### 8. When the count ends

- A change of the copy that sets the streak to zero, the discard of changes included, and every switch to another program give the run with nothing counted. These are the two places in `programs.ts` where the streak falls today, under the same condition: a run that has ended keeps its count. A change of the trip plan alone, a save of the copy, cold and hunger leave it.
- A „Wytwórz” under way at the change counts when it finishes after the change: the reset takes what was made before it (D-136).
- A piece that leaves the run is unmarked in the two functions through which every piece of a run reaches the team, not in their callers:
  - `movedToChest`, which puts every deposited piece into the chest without the mark. All deposits go through it: a completion of a manual run and of a run of a loop, and `closedOutings`, which puts the whole backpack of an unfinished manual run and of every loop into the chest at a reset with „Mapy” and without „Postacie”, and the gear of a character the team no longer lists.
  - `teamAtRunEnd`, in both its copies of a piece: to the gear of the character and, for a slot changed meanwhile, to the chest.
- The ended run itself keeps its marks and counts, so the bar still reads as at the last minute.
- The result of the last combat kept in the run is history. Its copies of pieces may keep a mark after a reset; nothing counts from it.

Rejected: unmarking in the settlement of a completion — the reset of the maps ends a live run with no completion, and marked pieces would reach the chest, count on the next order and make the load refuse the save. Unmarking at the start of the next map run — until then the chest and the gear of the character would hold marks, and the load would have to accept them there. Cost if wrong: low.
### docs/task-cycles/mechanizm-zamowien/spec.md:212-219 — Left to the maker, the ends of a run

## Left to the maker

- Names inside the module and the helper, the split into functions and files, and the order of the slices. The names `madeHere`, `madeHereCounts` and `keepsOut` are the contract of the data and the save; change one only everywhere.
- Which existing test files take the new cases. The tests must show at least:
  - every criterion of the task on laid maps, for a kind kept piece by piece, for cords partly brought and partly made, and for a kit partly worn;
  - the mark living through each copy: a combat with and without a loss, wear, „Załóż” and taking off, repair, sharpening and patching; and none of these marking a piece brought in;
  - the mark gone from the chest and from the gear of the character after a completion and at each other end of a run with gear, while the ended run keeps it, and a next run starting at zero;
  - a reset with „Mapy” and without „Postacie” while an unfinished manual run and a loop on an order hold marked pieces in the backpack and the gear: no mark in the chest or on a character, the saved document of the state loading, and a next run on the order that takes those pieces starting at zero;
