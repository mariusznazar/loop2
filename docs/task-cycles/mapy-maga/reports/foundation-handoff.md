# Handoff — the agent of the plan's *Foundation entries*, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval. A question for the human arises only where the foundation step below says one does.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`, base `0f1152a84ec842d7822184526f4aff871ba999fb` (also the base of slice 1: your commits lie in slice 1's range).
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`); your stage is the agent of the plan's *Foundation entries* (none of the rows of its table of variants). Read `.the-way/task-cycle/skill/foundation_step.md` whole; the `SKILL.md` of each element, at the path it gives, when you write an entry of that element; read a skill named by its name alone as a file, as the foundation step says.
- Write the entries of the plan's *Foundation entries* (below) into `foundations/`, with the meaning sentences and marks your report needs. You write no product code and no tests; the tests' lines that quote a decision's sentence you change are requoted as the foundation step and the foundation check require, and no assertion changes. Commit your work by path on the task branch.

## Sources, each at its address

- The frozen task (read it whole where a row or entry needs it): `.runs/task-cycles/mapy-maga/task.md`; its *Decisions in play* (lines 167–213), its *Settlements to record* (lines 215–231) and Q1–Q4 (lines 49–79).
- The reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`, its *Decisions* and *Foundation entries* (for D-468 and the new decision of balance-tools).
- The plan: `.runs/task-cycles/mapy-maga/plan.md`, its *Foundation entries* (lines of the table), which hold, besides the task's and the spec's entries, the verification of D-466 widened and D-327's verification widened (the orchestrator's answer to the planner).
- Rows 6 to 10 of *Settlements to record* go to the data of the maps with a comment; slice 2 writes them in the code, not you.

The plan's *Foundation entries*, word for word:

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| D-120, changed: on a map whose data list a character skill as suppressed, the character uses neither the actions nor the branches of that skill, though it has them, as if the skill did not stand among the predispositions of its archetype; a rule with such an action is passed over as one outside the repertoire (D-126) | decision | Settlements row 1; *Decisions in play*, „Obecne decyzje, które zadanie zmienia” | Slices 4, 5, 9 |
| D-310, changed: the reason of a rule whose action belongs to a skill suppressed on the map of the map run is „wygaszone na tej mapie”; where a rule has several reasons they stand in the order „jeszcze nieodkryte: {name}”, „gałąź niewykupiona”, „wygaszone na tej mapie” | decision | Settlements rows 2 and 11 | Slices 6, 7 |
| D-289, changed: in the rule panel of a map run an action of a skill the map of the map run suppresses stands greyed with „wygaszone na tej mapie”, and one that is also a branch not bought with „gałąź niewykupiona”, in the order D-310 gives | decision | Settlements row 3 (order: row 11) | Slice 7 |
| D-308, changed: a rule with an action of a skill suppressed on the map of the map run shows as a rule outside the repertoire, with „wygaszone na tej mapie” | decision | Settlements row 4 | Slice 6 |
| D-327, changed: „Odbiera” holds also a line „gasi: {umiejętność}” for each skill the map suppresses, named from the data, in `warning`, after the lines of the caps, and stands also on a map without caps that has such lines; „„Odbiera” has no „gasi: {umiejętność}”” leaves the list of departures, and the rationale's sentence on the missing field goes; its *Verification*, which says „Odbiera” holds the caps „and nothing else”, widened to the lines „gasi:” | decision | Settlements row 5 | Slice 8 |
| D-466, changed: its *Verification*, which lists the order of the game maps' data, names the order with Pustkowie right after Las — głębiej IV and Martwa strefa right after Las — jar | decision | plan, *Choices* (orchestrator's answer to the planner's questions 1 and 2) | Slice 2 |
| Row 6 — Las opens Pustkowie, Las — jar opens Martwa strefa (`opensAfter` of both maps) | data | Settlements row 6 | Slice 2 |
| Row 7 — both maps in the new region „Pustkowie”, last on the list of regions | data | Settlements row 7 | Slice 2 |
| Row 8 — Pustkowie asks for Otul: frost, no stick, a cap of what is carried in; without Otul it is passed with wood carried in (comment at the values) | data | Settlements row 8 | Slices 2, 14 |
| Row 9 — Martwa strefa suppresses all six spell trees of the mage and is warm enough to live without fire (comment at the values) | data | Settlements row 9 | Slices 2, 14 |
| Row 10 — Martwa strefa is solved by a streak together with beaten wolf attacks, three at the start; the streak's length is free (comment at the values) | data | Settlements row 10 | Slices 2, 14 |
| D-468, changed: both rows take their stock by the same function as the check, which gathers a candidate's supply by manual runs of the map that supplied it where one map cannot complete the list; the row without the thing is the best of the programs other than the thing program and those the caller names as holding the thing; its *Rationale* loses the accepted cost that the row with the club holds no club; its *Rejected* gains the ways of the spec's decisions 1 and 2 that were weighed and not taken | decision | spec, *Foundation entries* | Slices 11, 12, 13, 14 |
| New decision (balance-tools): how the mode `progression` brings out the stock of a program's take list — the one-map attempt from an empty chest and, only where none completes the list and a candidate's map lays a missing item, the attempt fed by manual runs of that candidate's own supplier, one level deep, ending with a closing fill, within the existing bound of runs | decision | spec, *Foundation entries* | Slices 11, 13, 14 |

The decisions D-438, D-448, D-449 and the glossary entry `wall` are realized, not written (*Decisions in play*, „Zadanie urzeczywistnia”); D-449 stays as it stands (Q6).

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (a later slice); your entries change no code.
- Irreversible operation: no.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/foundation/`.
- Report: `.runs/task-cycles/mapy-maga/reports/foundation-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method and the foundation step give it, with your own-work check, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path.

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

## A rule of this session

Never run `npm test` or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. A focused test runs with `npm test -- <one file>`; the foundation check runs with `python -B .the-way/elements/common/foundation_check.py`.
