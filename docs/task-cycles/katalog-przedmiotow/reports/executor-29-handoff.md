# Handoff — executor of slice 29 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `588701a0`; the head now: `588701a0526b2aabc0510f5610585f5d1b1dddcb`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 29 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 29 — The guidelines of the simulation and of the saved game name what the change added

- **Goal:** The table *Files of this kind* of `guidelines/coding-simulation-module.md` holds a row, with its status judged against the exemplar `src/browser/sim/game.ts`, for each module of `src/browser/sim/` outside `data/` and `saved-game.ts` that it lacks: `gear.ts`, `wear.ts`, `judging.ts` and `judging-record.ts`, which task point 13 names, the new `loot.ts` and `worn.ts`, and `spells.ts`, `combat-spells.ts` and `solving.ts`, found missing too. `guidelines/coding-saved-game.md` says that the load reads the numbers of a piece as its kind names them — the damage and the blows of a weapon, the insulation and the minutes of clothing, the reduction and the blows of a shield — each from its least, and its wear below its limit number (Foundation entries row 22). No other text of the two guidelines changes.
- **Change:** `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:52-56` To do · `src/browser/sim/game.ts` · `src/browser/sim/gear.ts` · `src/browser/sim/wear.ts` · `src/browser/sim/judging.ts` · `src/browser/sim/judging-record.ts` · `src/browser/sim/spells.ts` · `src/browser/sim/combat-spells.ts` · `src/browser/sim/solving.ts` · Foundation entries, row 15 · `foundations/decisions.md:13401-13514` Items kept piece by piece · `foundations/part_map.md:34-65` simulation · `foundations/part_map.md:140-158` agent-workflow
- **Model:** same — it judges nine modules against the exemplar for the status of each
- **Risk:** none
- **Checks:** `npm test -- tests/quality/test_quality_invariants.py` · `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slice 28

## The rows of the plan's *Foundation entries* your slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 15. D-469 — clothing and shields are pieces with numbers of their own, and loot, food, fuel and poultices are counted; its *Verification* no longer saying the club alone is kept piece by piece, and naming the numbers each kind of piece carries (Choice C10) | decision (changed) | Settlements row 4; Choice C10 | Slices 17, 19, 21 |
  - written as: D-469
| 22. `guidelines/coding-simulation-module.md` — rows for the files of `src/browser/sim/` the table lacks; `guidelines/coding-saved-game.md` — the numbers and the wear of a piece of each kind | guidelines: coding | task point 13 (fourth item); the reading of guidelines (`.the-way/product-guidelines/reading.md`, extension) | Slice 29 |
  - written as: guidelines, no entry

## Passages of the task your *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:52-56` To do

13. Uwagi z przeglądu poprawki zadania 10 (przedmioty jako egzemplarze; opis prośby o scalenie https://github.com/mariusznazar/loop2/pull/190, *Findings outside the task's scope*), dopisane przez doradcę dnia 2026-11-30:
   - drugi rodzaj trzymany egzemplarzami wchodzi samymi danymi tylko wtedy, gdy jest bronią; rodzaj bez liczby obrażeń wymaga kodu (`src/browser/sim/pieces.ts:45-54`, egzemplarz w zapisie gry czyta dokładnie `damage` i `blows`, `tests/sim/data.test.mjs:927-951`, `pieceWords`, wiersz nad wyborem ręki głównej w `src/browser/view/character-gear.tsx:111-116`);
   - broń liczona w sztukach, którą dane znaczą do wiązania, nie dostaje nic z „Mocnego wiązania” (`src/browser/sim/wear.ts:104-113`, `src/browser/sim/pieces.ts:105`), a żaden test danych nie zabrania takiej pary — dziś znak niesie tylko tłuk, trzymany egzemplarzami; gdy katalog doda broń wiązaną, cykl rozstrzyga, czy liczy się ją egzemplarzami, czy test danych zabrania pary;
   - lista skrzynki w Siedzibie: gdy dojdzie drugi rodzaj trzymany egzemplarzami, cykl rozstrzyga kolejność między rodzajami (dziś rodzaje w kolejności danych, w obrębie rodzaju kolejność przybycia);
   - tabela wytycznych symulacji nie ma wierszy dla `gear.ts`, `wear.ts`, `judging.ts` i `judging-record.ts` — cykl je dopisuje.

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- Items kept piece by piece: `foundations/decisions.md:13681-13797`
- simulation: `foundations/part_map.md:34-65`
- agent-workflow: `foundations/part_map.md:140-158`
- D-469 (written for row 15): `foundations/decisions.md:13685-13696`

Files:

- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `src/browser/sim/game.ts` (whole)
- `src/browser/sim/gear.ts` (whole)
- `src/browser/sim/wear.ts` (whole)
- `src/browser/sim/judging.ts` (whole)
- `src/browser/sim/judging-record.ts` (whole)
- `src/browser/sim/spells.ts` (whole)
- `src/browser/sim/combat-spells.ts` (whole)
- `src/browser/sim/solving.ts` (whole)

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-29/` of the worktree. The rule, word for word:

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

## Report

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-29-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
