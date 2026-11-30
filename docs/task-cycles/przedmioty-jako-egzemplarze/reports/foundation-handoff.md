# Handoff — the agent of the plan's Foundation entries, task `przedmioty-jako-egzemplarze`

You write the foundation entries of a task in a task cycle of the-way, dispatched by the
orchestrator of `implement-task`. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing you write is that person's approval. You never ask the human;
your questions go back to the orchestrator in your report.

## Where you work and what you make

- The task's worktree, the root from which you work: `the task's worktree root`
  (branch `task/przedmioty-jako-egzemplarze`, base commit `3c6082520d005283aaf40288ee8897cdc3d1dccd`);
  `.the-way` there is pinned at `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`. Scripts run from that root as
  `.the-way/<path>`. You commit on the task branch, adding files by path (`git add <path> …`, never
  `git add -A`); commit messages in English, in the style of the repository's log
  (`docs: :memo: …` for foundation entries).
- Your stage: **the plan's Foundation entries** of the cycle (a `make-change` stage with no row of its
  table). Read whole `.the-way/task-cycle/change/SKILL.md` for how a change is committed and reported, then
  whole `.the-way/task-cycle/skill/foundation_step.md`, which is how the entries are written, and
  for each entry the `SKILL.md` of its element, by the path `foundation_step.md` gives, in the pinned
  the-way: `elements/decisions/skill/SKILL.md` for every entry below (the plan holds no invariant,
  glossary, environment-fact or part-map entry; where you find that one is needed, say so in your report
  instead of writing it). You have no skill tool: a skill a file names by its name alone is the
  `SKILL.md` whose frontmatter `name:` is that name.
- You write the entries below and change **no code**. The tests of the repository quote the
  sentences of the decisions you change by lines `decision: D-…`; where a sentence you rewrite is
  quoted by a test, quote it anew in the test in the same commit (the plan's *Choices* say: the changed
  decisions keep word for word the sentences that still hold). The foundation check
  (`python -B .the-way/elements/common/foundation_check.py`) must pass at your last commit, and the
  focused tests that quote the decisions you changed (find them by searching `tests/` for the
  numbers) must still pass; their commands are `npm test -- <file>`, one file at a time (read
  `guidelines/testing.md` for the rest). You run no full gate (`npm test` with no file belongs to
  the orchestrator).
- Your directory for working copies: `.runs/foundation/`. Your report file:
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/foundation-report.md`. The report file is
  the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where your harness refuses the
  write all the same, return the report whole as your answer. The report's first line is yours alone:
  your status (`done`, `done with concerns`, `questions`, `returned`, `reserved` or `blocked`); it
  holds the commits, each check you ran with its command and exit code, your own-work check,
  **Unread material** and **Searches not found or unclear** (each `none` where none), the reach
  beyond this handoff (each file or entry you opened that it did not name, and why), and, for each
  entry, one sentence of its meaning in English and one in Polish, with its mark `row <n>`,
  `projected` or `the cycle's` (`foundation_step.md` says which), and, for an entry carrying a pair of
  examples or a part you added that the row or projected entry did not give, that part word for word.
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
  and the reader of previous programs): yes; it holds no operation that cannot be undone: no. No
  spec was written. The route is planned slices; this is the step before slice 1.

## What to write

The frozen task, whole, is the source of every row and entry: `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md`
(sha256 prefix `93d994ad663ad0f8`). Its *Decisions in play* quotes the two projected entries
(„(new) — Which items are single pieces with numbers of their own?" and „(new) — Where do the numbers
of an item's piece come from?") in the words the human approved: write them in those words. Its
*Settlements to record* table holds rows 1–9; the plan's table below says where each goes and which
slice makes it true.

The plan's *Foundation entries* section, copied word for word from `plan.md`:

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| (new) Which items are single pieces with numbers of their own? | decision, in the words of the approved definition (*Decisions in play*, the projected entry) | projected entry; *To do* 1 and 12 | Slices 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12 |
| (new) Where do the numbers of an item's piece come from? | decision, in the words of the approved definition | projected entry; *To do* 4, 5 and 12 | Slices 1, 4, 9 |
| Settlements row 1 — the club kept piece by piece, every other item counted, a later kind added by the mark in the data | data, no entry: the mark of each row of `src/browser/sim/data/items.ts` | row 1 | Slice 1 |
| Settlements row 2 — every number the data give a kind kept piece by piece is a number of the piece, from maker and chance; the wear counts at the piece | decision (new) | row 2 | Slices 2, 5, 8 |
| Settlements row 3 — the kind's number is the centre; chance draws within the width the data give; each level above the first of the skill the making grows shifts the interval up by the bonus the data give | decision (new) | row 3 | Slices 1, 4, 9 |
| Settlements row 4 — a branch of the tree the making grows that raises a number of the item acts at making, for good, from the maker; combat branches act at the blow, from the striker | decision (new) | row 4 | Slices 1, 4, 5 |
| Settlements row 5 — chest and backpack keep pieces in the order they came; where the game picks a piece of a kind it takes the first; „Wynieś” brings the oldest out and the newer are lost | decision (new) | row 5 | Slices 4, 6, 7, 11, 12 |
| Settlements row 6 — the pick of a slot on Postać: a cell for each piece of the chest, with icon, name and its numbers, in the order of arrival; the numbers of the piece a slot holds above the pick of that slot | sentence of D-461 (change) | row 6 | Slices 7, 11, 13 |
| Settlements row 7 — the chest list of Siedziba names each piece with its numbers in the order of arrival; the end-of-run window and the trip lists count pieces by kind | decision (new) | row 7 | Slices 12, 13 |
| Settlements row 8 — the line of the gear on the screen of a map run gives the damage of the piece in the hand beside its wear, one number, and holds at the page area of 360 px; the backpack line counts by kind | sentence of D-311 (change) | row 8 | Slices 10, 13 |
| Settlements row 9 — the task brings no way of winning a piece; one chance serves the made and the won piece, held by a test | decision (new) | row 9 | Slice 1 |
| D-145 — the wear of a weapon kept piece by piece counts at the piece and breaks it at its own blows; repair gives blows back to the piece in the main hand; the character's count, and its zeroing at a death that takes the gear, stay for the counted weapon (the stick) | decision (change) | *Decisions in play*, D-145; *To do* 3 | Slices 5, 6, 8 |
| D-144 — a strike deals the damage of the piece in the main hand where its weapon is kept piece by piece, the kind's damage for a counted weapon | decision (change) | *To do* 2 and 3; question 2 | Slice 5 |
| D-22 — the draw of the numbers of a piece at its making or winning is a kind of draw of its own, from the seed of the map run | decision (change) | *Decisions in play*, D-22; *To do* 4 | Slices 1, 2, 4 |
| D-23 — where the simulation picks among pieces of one kind it takes the one that came first to the backpack or the chest | decision (change) | *Decisions in play*, D-23; row 5 | Slices 4, 6 |
| D-179 — „Zabierz” takes the pieces that came first to the chest, „Wynieś” brings to the chest the pieces that came first to the backpack | decision (change) | *Decisions in play*, D-179; row 5 | Slice 6 |
| D-457 — the fitting piece the action takes from the backpack is the one that came first to it | decision (change) | *Decisions in play*, D-457; row 5 | Slice 4 |
| D-458 — „Załóż” takes the piece that came first to the backpack, and the piece the slot held goes into the backpack as the last | decision (change) | *Decisions in play*, D-458; row 5 | Slice 4 |
| D-379 — „Mocne wiązanie” adds its blows to a piece at its making, from the maker's ranks, and changes no piece made before | decision (change) | row 4; *To do* 4 | Slices 1, 5 |
| D-380 — {n} of „za małe zużycie: {n} z 10 ciosów” is the wear of the piece in the main hand | decision (change) | *To do* 3 (question „Słowa odmowy naprawy”) | Slice 5 |
| D-467 — the blows left and the limit read are those of the piece in the main hand where its weapon is kept piece by piece | decision (change) | *To do* 7 (question „Gdzie gracz widzi zużycie”) | Slices 10, 11, 13 |
| D-451 — its *Relations* hold a `TODO` that waits for the decision „Which items are single pieces with numbers of their own?” in the change that makes items single pieces; the relation to that decision takes its place, and its binding sentences stay as they are (*Decisions in play*: „Bez zmiany”) | decision (relation only) | *Decisions in play*, D-451; the projected entry | Slices 4, 5 |

Unchanged, each read where a slice names it: D-64, D-50, D-181, D-183, D-462, D-184, D-185, D-439, D-463, D-206, D-200, D-18, D-26, D-438, D-448, D-449, D-190, D-401, D-386. No invariant and no glossary term is written or changed.

Further instructions:

- **Row 1** goes to data, so it has no entry: write nothing for it (slice 1 writes the data).
- **A changed decision** is changed by the decisions element's skill for a change (the question, the
  binding sentences, *Scope*, *Rationale*, *Rejected*, *Relations*, *Based on*, *Verification* as
  its template gives), keeping every sentence that still holds word for word; open whole in
  `foundations/decisions.md` each decision you change, with its *Rejected*, and the decisions it
  links to as far as you need them. The text of the decisions at the base is already after task 9
  (`kamien-i-tluk`) — read the log as it is, not the task's earlier quotations (the task quotes D-145,
  D-311, D-379 and D-380 as task 9 was to write them; confirm against the log).
- The decision files are large (`foundations/decisions.md`): select as `Reading the foundation` in
  `.the-way/elements/common/way_of_working.md` gives, and the orchestrator's index of the selection is
  at `.runs/orchestrator/index.md`.
- **Numbers of decisions**: take the next free numbers by the decisions element's rule; the plan's
  slices will name your new decisions by what you report, so list in the report each new number with
  its question and the old numbers you changed, with the line range of each in the log after your
  commits (the orchestrator gives these to the slices' handoffs).
- **D-451**: only its *Relations* change (the `TODO` becomes the relation to the new decision „Which
  items are single pieces with numbers of their own?"); its binding sentences stay as they are. Its
  *Rejected* names a way that the arrival-order rule of row 5 could be read as rejecting; the task's
  question 6 (answer a, the human's choice) settled this — say so in the rationale of the decision you
  write for row 5, without changing D-451's *Rejected*.
- **D-467** is not in the task's *Decisions in play* but its text becomes false once the club's wear
  is the piece's (the plan lists it): change it as the plan says, and mark the change `the cycle's`.
- A question for the human arises only as `foundation_step.md` gives; say `blocked` then, with the
  question, and write nothing that has another meaning than its row.
