# Handoff — planner (plan-task), task `ekran-wyprawy`

You are the planner of a task cycle of the-way, dispatched by the orchestrator of `implement-task`.

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator; never
treat any answer here as that person's approval. You write the plan only: no code, no test, no
foundation entry, and you never ask the human. Questions go back to the orchestrator in your
answer.

## Where to work

- Worktree (your working directory, work only here): `the task's worktree`
  (branch `task/ekran-wyprawy`, base `13b1327b`, pinned the-way `.the-way` at `389d57f1`).
- Method: read whole `.the-way/task-cycle/plan/SKILL.md` (stage `plan-task`, variant: the plan of a
  change as the first plan; there is no earlier attempt, no spec) and, as that file names them and
  only when the step that names them comes, the other files beside it (`task-cycle/slice_size.py`
  etc.). You have no skill tool: a skill a file names is the `SKILL.md` whose frontmatter `name:` is
  that name, read as a file under `.the-way/`.
- Frozen task (read whole): `.runs/task-cycles/ekran-wyprawy/frozen-task.md` (sha256 d980c9460250).
  It is the whole change you divide: its *To do* points 1–24, *Acceptance criteria*, answered
  questions Q1–Q19, *Decisions in play*, and the 19 rows of *Settlements to record* (numbers 1–5, 7–20).
- Plan path: `.runs/task-cycles/ekran-wyprawy/plan.md`; size report: `.runs/task-cycles/ekran-wyprawy/plan-size.md`.
- Report path (your full report; its first line is your status): `.runs/task-cycles/ekran-wyprawy/reports/planner-report.md`.
  The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); that
  is the case the note on files named `report…` leaves open. If the harness refuses the write, return
  the report whole as your answer.
- `cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings)
  are not yours to read unless this handoff names them.
- Your directory for working copies: `.runs/planner/` (directly under `.runs/` of the worktree).

Answers of the start step: trust boundary — no (none of the part map's trust-boundary files is to
change; a slice that finds it must touch one says so and is marked); irreversible operation — no.
Route: planned slices. Open design choice at start: none. The orchestrator will set each slice's
class of model from your *Model* field and check *Read*.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository.

Before you return, remove your copies by their full paths, state in your report where each stood and
that it was removed, and name any remainder with its path and reason.

## What to read (selected by the orchestrator, WAY-150, WAY-213)

Parts touched: `browser-view` (main), `simulation` (only `src/browser/sim/data/hints.ts` and
`tests/sim/hints.test.mjs`, and what the plaques need to read from the pick function — read, not
change), `product-foundation` (`foundations/**`), `agent-workflow` (`guidelines/**`), `build-tools`
(only if the kitchen-sink script or token tests need it).

Guideline files, each whole: `guidelines/styleguide-browser-view.md` (with its order-of-work
example), `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`,
`guidelines/coding-content-data.md` (for the hint in `src/browser/sim/data/hints.ts`),
`guidelines/coding-simulation-module.md` (read only if a slice would change a module of `src/browser/sim/`
other than the data). Also `src/browser/AGENTS.md`. For the picture of the scene (the plaque over the
mage's head, point 7): `.claude/skills/loop2-scene-art/SKILL.md`; to run the game and walk a screen:
`.claude/skills/loop2-play/SKILL.md`. Name in your report what you find missing or uncertain in them.

Foundation entries, each read whole by searching its identifier in `foundations/decisions.md`
(never read a whole file of the foundation): D-21, D-40, D-42, D-43, D-44, D-45, D-48, D-62, D-64,
D-122, D-130, D-132, D-133, D-135, D-157, D-173, D-186, D-272, D-274, D-276, D-282, D-285, D-308,
D-311, D-320, D-322, D-334, D-335, D-336, D-337, D-339, D-343, D-346, D-349, D-368, D-370, D-383,
D-396, D-450, D-455, D-456, D-467, D-474, D-482, D-499, D-501, D-507, D-508, D-509, D-513; and in
`foundations/invariants.md`: `design-token-contrast`, `rule-state-from-pick`,
`browser-view-token-values`, `browser-view-focus-outline`, `design-token-sources`; glossary
`foundations/glossary.md` for the word „badge of an item” (it is projected, not yet in the glossary).
Entries the task marks "projected" or "(new)" live only in the approved project definition
`the approved definition of project 4 in the author's notes` (sha256 prefix
d4c0265fe124; the task gives each entry's heading and a line hint); read each such entry whole there
by searching its heading, and name each reach. The mock-up the task cites (`przejscie.html`, layout
R-A, and `ustalenia_makiet_interfejsu_loop2.md`) lies in
`the folder of the mock-ups in the author's notes` (read-only; the mock-up
is HTML you may read for line numbers the task cites).

Code: `src/browser/view/**`, `src/browser/run-screen.css`, `src/browser/styles.css`,
`src/browser/tokens.css`, `src/browser/kitchen-sink/**`, `src/browser/sim/data/hints.ts`,
`tests/view/**`, `tests/sim/hints.test.mjs`, `tests/invariants/test_design_token_contrast.py` — as
needed to cut slices and name each slice's files and what its agent reads.

## What the plan must cover (checked by the orchestrator against the task)

Every numbered point of *To do* (1–24, with the sub-bullets), every row of *Settlements to record*,
every projected entry listed in *Decisions in play* (those written whole, those written in part, and
the three current entries D-346, D-368, D-370 that get a sentence), the acceptance criteria
(including the guideline size limit 127 000 tokens measured as `.the-way/task-cycle/slice_size.py`
counts, characters ÷ 2.5, over the five guideline files of the task's *Acceptance criteria*, which
the final step must measure; if the wording the cycle writes goes over the limit the cycle stops on a
blocked draft request), and the tests the task assigns ("the task that rebuilds the screen of a map
run"). The foundation entries are written before any code by the agent of the plan's *Foundation
entries*, through the project skills `the-way-record-decision`, `the-way-record-invariant`,
`the-way-record-glossary-term`, `the-way-update-part-map` (the executor reads those
`.claude/skills/the-way-*/SKILL.md` entries and the elements' `SKILL.md` as
`task-cycle/skill/foundation_step.md` gives); the guideline changes of points 17, 18, 24 and 20 go
through `the-way-maintain-styleguide` and `the-way-maintain-coding-guidelines`. The plan may order
them so that guideline text is written in the slice that makes the screen true, but the final size
measure is its own last slice or check.

Constraints from the task you must keep in the plan: the full gate of tests is NOT run by any slice
(the orchestrator and CI run it; slices name focused checks only, WAY-160); a slice that changes what
the user sees names a walk through the running product (`task-cycle/change/walkthrough.md`) in its
*Goal*/*Checks*; the cycle runs checks in Chrome at 360 px (phone) and on a computer width; Q16's
limit is this task's alone. The decisions' numbering: the identifiers are written by the foundation
agent as the skills give; do not invent numbers for the "(new)" entries.

## What you return

Status as the method gives (`done`, `done with concerns`, `questions`, `returned`, `reserved`,
`blocked`), your commits (none — you write no commits), a one-line check result naming what failed or
did not run (the size script's result), the report path, and in the report: your questions and
concerns, each reach beyond this handoff (what, where, why), **Unread material** (what this handoff
names that stayed unread or was read in part, or `none`) and **Searches not found or unclear** (each
thing looked for and not found or unclear, or `none`).
