# Handoff — the executor of slice 1, task `przedmioty-jako-egzemplarze`

You make one slice of a planned change in a task cycle of the-way, dispatched by the orchestrator
of `implement-task`. The person who requested the cycle delegated every intermediate choice to the
orchestrator; nothing you write is that person's approval. You never ask the human; your questions
go back to the orchestrator in your report.

## Where you work and what you make

- The task's worktree, the root from which you work: `the task's worktree root`
  (branch `task/przedmioty-jako-egzemplarze`). The slice's base commit is `3c6082520d005283aaf40288ee8897cdc3d1dccd`: your range
  runs from it to your head. The branch head when you start is `a3512c15a36fcf397e2fd44677f48a32f6620a81` (for slice 1 it is the commit of the foundation entries, which the slice's range includes); measure on that commit a test that fails when you start. `.the-way` there is pinned at `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`;
  scripts run from that root as `.the-way/<path>`. `node_modules` is already installed in the worktree.
- Your stage: **a slice** of the plan. Read whole `.the-way/task-cycle/change/SKILL.md`, and, as its
  table of variants says for "a slice, or the retry of a slice", `.the-way/task-cycle/change/slice.md`;
  a file those name, one beside them included, only when the step that names it comes. You have no
  skill tool.
- Commit on the task branch, adding files by path (`git add <path> …`, never `git add -A`); commit
  messages in English in the style of the repository's log (`feat: :sparkles: …`, `test: :white_check_mark: …`,
  `refactor: :recycle: …`). Read `guidelines/coding.md` and the kind files below before you write code, and
  `guidelines/testing.md` before you write a test.
- **You run no full gate**: `npm test` with no file belongs to the orchestrator. Run the slice's
  *Checks* below, each as written (one file per `npm test -- <file>`), and any other focused check
  your change needs. Report each with its command and exit code; a failing test of the slice's *Checks*
  that fails on the slice's base too is measured on the base as `slice.md` gives.
- Your directory for working copies: `.runs/executor-1/`. Your report file:
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/executor-1-report.md`. The report file
  is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where your harness refuses
  the write all the same, return the report whole as your answer. The report's first line is yours
  alone: your status (`done`, `done with concerns`, `questions`, `returned`, `reserved` or `blocked`);
  it holds your commits, each check with its command and exit code, the names of the fields and
  functions you chose where the slice leaves the choice to you, your own-work check, the reach beyond
  this handoff (each file, entry or guideline you opened that it did not name, and why),
  **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and
  **Searches not found or unclear** (or `none`).
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports
  and findings — are not yours to read unless this handoff names them.

## Working copies (word for word from the cycle)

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

## The user's delegation and the answers of step 4

- The change touches a trust boundary (the load of a saved game, `src/browser/sim/saved-game.ts`,
  and the reader of previous programs, `src/browser/sim/previous-programs.ts`): **yes** — a change of
  either file is written to withstand crafted input and tested with it, as `guidelines/coding-saved-game.md`
  and `guidelines/testing.md` give. It holds no operation that cannot be undone. No spec was written.
- The cycle's model for the slice: same (sonnet).
- The task, whole, is `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md` (the source where the plan
  and the code disagree; `slice.md` says what to do then). The plan is
  `.runs/task-cycles/przedmioty-jako-egzemplarze/plan.md`, of which you are given your slice's section
  below word for word and nothing else of it except the *Foundation entries* the section names.

## The foundation entries the slice's plan section names

The foundation entries of the plan were written before the slices, at commit `a3512c15` of the
branch (`foundations/decisions.md`). The plan names them by the task's words; here is where they
stand now, by number, and their current line ranges in the log (a range may differ from the one the
section's *Read* gives: the ones here hold):

| Settlements row or projected entry | The decision that holds it |
|---|---|
| projected „Which items are single pieces with numbers of their own?" | D-469 |
| projected „Where do the numbers of an item's piece come from?" | D-470 |
| row 2 | D-471 |
| row 3 (with question 8) | D-472 |
| row 4 | D-473 |
| row 5 | D-474 |
| row 6 | sentence of D-461 (changed) |
| row 7 | D-475 |
| row 8 | sentences of D-311 and D-467 (changed) |
| row 9 | D-476 |
| row 1 | data, no entry |

Current ranges of the decisions the section's *Read* names (`foundations/decisions.md`, each entry
from its heading to the next heading):

- D-18: `foundations/decisions.md:319-344`
- D-22: `foundations/decisions.md:5664-5726`
- D-200: `foundations/decisions.md:7614-7637`
- D-379: `foundations/decisions.md:7702-7746`

## Your slice, copied word for word from the plan

### Slice 1 — the mark of keeping and the draw of a piece's numbers

- **Goal:** Every row of the items' data carries the mark that its kind is counted or kept piece by piece: the club kept piece by piece, the stone, the rope, the stick, the berry, the moss, the fiber and the bandage counted (row 1); the club's row also carries, for each of its numbers (the damage of a strike and the blows it withstands), the width of the draw and the bonus for each level above the first of the skill its making grows, as starting values this slice chooses and names in its report, since the cycle shows them in the request (*To do* 4). A new module `src/browser/sim/pieces.ts` holds: the type of a piece (its kind, its numbers and its wear, the blows it has lost); whether a kind is kept piece by piece, read from the mark only, never from an item's name; the piece of a kind with the kind's numbers and no wear (for a piece named by its kind alone, as the instrument's flags will name one); and the one function of chance that gives the numbers of a new piece from a generator state and gives the next state — for a made piece from the maker's skills at that moment (the level of the skill the making grows, from the data's pairs, shifting by the bonus for each level above the first; the ranks of a branch of that tree that raises the number, „Mocne wiązanie” on a kind marked for binding, added to the blows at making), and for a won piece from chance alone; the same function serves both (row 9, question 5). `src/browser/sim/random.ts` gains the kind of draw of a piece's numbers as a stream of its own (D-22 change), and the description of „Mocne wiązanie” in the skills' data says that the branch adds its blows to a piece at its making (D-379 change). No state of the game changes shape and no caller uses the module yet.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/random.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/pieces.ts` · `tests/sim/pieces.test.mjs` · `tests/sim/random.test.mjs`
- **Read:** `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md:27-37` To do · `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md:53-98` Questions to settle · `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md:139-155` Questions to settle · `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md:171-184` Context · `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md:195-242` Decisions in play · `foundations/decisions.md:319-344` D-18 · `foundations/decisions.md:5664-5715` D-22 · `foundations/decisions.md:7590-7613` D-200 · `foundations/decisions.md:7678-7717` D-379 · `foundations/invariants.md:165-186` map-run-repeatability · simulation-randomness · `foundations/invariants.md:214-247` simulation-isolation · simulation-inputs · content-identifiers · `foundations/part_map.md:34-65` simulation · the plan's Foundation entries „Which items are single pieces with numbers of their own?”, „Where do the numbers of an item's piece come from?”, rows 1, 3, 4 and 9, and the changes of D-22 and D-379 · `src/browser/sim/skills.ts:24-215` · `src/browser/sim/wear.ts` · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md`
- **Model:** same — it designs the draw of a piece's numbers and the shape of the data's marks, which every later slice reads (orchestrator's change of the plan, step 8)
- **Risk:** none (the plan marked it as a trust boundary because the load reads the rows it extends; the orchestrator unmarked it: no file of the slice is a trust boundary, and the load's reading of the rows is checked in slices 2 and 8)
- **Checks:** `npm test -- tests/sim/pieces.test.mjs` written first and failing (a piece of a maker at level 1 drawn around the kind's numbers, at levels 2 and 3 shifted by one and two bonuses, the blows of a binding kind raised by the maker's ranks at making, two draws from one state alike, a won piece drawn by the same function, every row marked and only the club kept piece by piece) · `npm test -- tests/sim/random.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/invariants/test_simulation_randomness.py` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Tłuk jest trzymany egzemplarzami, a kamień, sznur, patyk, jagoda, mech, włókno i opatrunek zostają liczone w sztukach; kolejny rodzaj trzymany egzemplarzami dochodzi samą zmianą znacznika w danych. — data, no entry (slice 1 writes the mark)
- row 3 — Liczba rodzaju w danych gry jest środkiem przedziału, z którego los wybiera liczbę egzemplarza, o szerokości zapisanej w danych, a każdy poziom ponad pierwszy umiejętności, którą rośnie wytworzenie przedmiotu, przesuwa przedział w górę o premię zapisaną w danych, więc wytwórca na pierwszym poziomie losuje wokół liczby rodzaju; szerokość i premię na start ustala cykl i pokazuje w opisie prośby o scalenie. — D-472
- row 4 — Gałąź drzewa, którą rośnie wytworzenie przedmiotu, a która podnosi jego liczbę — jak „Mocne wiązanie” — działa przy wytworzeniu: egzemplarz dostaje ją w swojej liczbie na zawsze, stopień kupiony później nie zmienia egzemplarzy już zrobionych, a postać, która używa egzemplarza zrobionego przez inną, korzysta z gałęzi wytwórcy; gałęzie walki działają przy ciosie, z postaci, która uderza. — D-473
- row 9 — Zadanie 10 nie wnosi drogi zdobycia egzemplarza; los jest wspólny dla wytworzenia i zdobycia, sprawdzony testem. — D-476
