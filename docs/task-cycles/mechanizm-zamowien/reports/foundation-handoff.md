# Handoff: agent of the plan's Foundation entries

The person who requested this task cycle has delegated intermediate choices to the orchestrator. Your stage: write the foundation entries of the plan, before slice 1. You write no product code.

- Worktree (work from its root): the worktree's root, base of your range: bf4a94ca (also the base of slice 1)
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; and `.the-way/task-cycle/skill/foundation_step.md` — read it whole. You take none of the variants of the table of make-change; your stage is the foundation step for the plan's *Foundation entries*.
- Frozen task: `docs/task-cycles/mechanizm-zamowien/task.md` — the wording is in *Decisions in play* (lines 222–329) and *Settlements to record* (lines 330–352); read those and *Need* and *To do* (lines 16–57).
- Reviewed spec: `docs/task-cycles/mechanizm-zamowien/spec.md` — section *Foundation entries* (and what it rests on). One note of the plan: the function that takes the mark off a piece stands in `pieces.ts`, not in `made-here.ts`; no entry names either.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/foundation-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer. The report gives each entry its row in the table below.
- Your directory for working copies: `.runs/foundation/`
- New decisions, only where a split is needed: D-730 to D-749. The parallel task „czary” changes none of these entries; its numbers are D-580 to D-599.
- `cycle.md` and the other files of the record directory are not yours to read unless named here.
- Do not run the product's gate (`npm test`). Commit by path; commit messages in English in the form of the repository's history.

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

## Foundation entries

The wording stands in `docs/task-cycles/mechanizm-zamowien/task.md`, lines 226–295 (*Decisions in play*); an entry that reads otherwise at the base than quoted there keeps its text and gets the change alone. All are written before slice 1 by the agent of the foundation step.

| No. | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 1 | D-131: an edit, discard or switch that ends the streak ends the count of pieces made on the map | decision, changed | *Settlements to record*, row 7; spec | slice 7 |
| 2 | D-133: one bar „Zrobione tutaj: …” after the others, one for a kit | decision, changed | *Settlements to record*, row 3; spec | slices 9, 10 |
| 3 | D-136: whole, from the definition, without the two pieces left to tasks 9 and 12; *Verification* names this task's tests | decision, changed | projected entry D-136, the part this task makes true; spec | slices 1, 5, 6, 7, 8, 9 |
| 4 | D-179: what the map's list keeps out does not go into the backpack | decision, changed | *Settlements to record*, row 1; spec | slice 2 |
| 5 | D-187: a map's list of items that do not go in; *Rationale* and *Rejected* on the entry cap | decision, changed | *Settlements to record*, rows 1 and 12; spec | slices 1, 2, 10 |
| 6 | D-188: the clipped plan counted without the listed items; the sentence of the list | decision, changed | *Settlements to record*, row 5; spec | slices 2, 10, 11 |
| 7 | D-302: the sentence of the rule panel on an order | decision, changed | *Settlements to record*, row 6; spec | slice 13 |
| 8 | D-327: „Cel”, „Odbiera” and the warning of a character that cannot make the thing | decision, changed | *Settlements to record*, rows 1, 3 and 4; spec | slices 10, 12 |
| 9 | D-329: the warnings of D-188 and D-327 in the card | decision, changed | *Settlements to record*, rows 4 and 5; spec | slices 11, 12 |
| 10 | D-439: a judging's take list is cut by the map's list too | decision, changed | *Settlements to record*, row 1; spec | slice 2 |
| 11 | D-448: work done on the map as a new rule of a condition; that one clause alone | decision, changed | *Settlements to record*, row 8; spec | none |
| 12 | D-469: the number of pieces made there beside the count of a counted item | decision, changed | *Settlements to record*, row 9; spec | slices 4, 5 |
| 13 | D-474: „Wyrzuć” takes a piece that does not count first | decision, changed | *Settlements to record*, row 2; spec | slice 6 |
| 14 | D-484: the same, and every action that takes a counted item | decision, changed | *Settlements to record*, rows 2 and 9; spec | slices 5, 6 |
| 15 | invariant `trip-transfer`: the take list passes over the items kept out; check: `tests/sim/trip.test.mjs`, `tests/sim/loop.test.mjs`, `tests/sim/catch-up.test.mjs` and the new `tests/sim/kept-out-items.test.mjs` | invariant, changed | *Settlements to record*, row 1; spec | slice 2 |
| 16 | invariant `trip-plan-progress`: a change of the trip plan alone leaves the count too; check: `tests/sim/trip.test.mjs` | invariant, changed | *Settlements to record*, row 7; spec | slice 7 |
| 17 | glossary term „zamówienie”, the order | glossary term, new | *Settlements to record*, row 11; spec | slices 9 to 13 |
| 18 | a part of D-327 or D-329 split off with no change of meaning, from D-730; only where the entry passes 600 words | decision, new | spec | slices 10, 11, 12 |

Rows 10, 13 and 14 of *Settlements to record* have no entry: slices 8 and 14 (and 4) hold the first, slice 3 the second, slice 10 the third, in the styleguide.

Notes for the agent of the foundation step:

- The entries say what holds once the change is made, so they stand ahead of the code.
- Tests quote sentences of decisions in lines `decision:`. The agent moves each quotation of a changed sentence to the new wording and changes nothing else of a test. At the base, changed sentences are quoted at least in `tests/sim/completion.test.mjs`, `data.test.mjs`, `encounters.test.mjs`, `held-items.test.mjs`, `streak.test.mjs` (D-136), `judging.test.mjs`, `pieces-transfer.test.mjs` (D-439, D-179), `trip.test.mjs` (D-188), and `tests/view/` `map-lines.test.mjs`, `map-page.test.mjs` (D-327), `send-card.test.mjs`, `trip.test.mjs` (D-188, D-329), `program-panel.test.mjs`, `rule-editing.test.mjs`, `rule-editor.test.mjs` (D-302). The check of the foundation finds the rest.
- *Verification* of an entry names what the new tests will show; the new test files are named in the slices below.
- It ends with `python -B .the-way/elements/common/foundation_check.py`.
