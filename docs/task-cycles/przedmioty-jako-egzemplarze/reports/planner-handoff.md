# Handoff — the planner of the task `przedmioty-jako-egzemplarze`

You are the planner of one task's change in a task cycle of the-way, dispatched by the orchestrator
of `implement-task`. The person who requested this cycle delegated every intermediate choice to the
orchestrator; nothing you write is that person's approval. You never ask the human: your questions
go back to the orchestrator in your report.

## Where you work

- The task's worktree, the root from which you work: `the task's worktree root`
  (branch `task/przedmioty-jako-egzemplarze`, base commit `3c6082520d005283aaf40288ee8897cdc3d1dccd`).
  Read the product's `AGENTS.md` there, and `.the-way` there is pinned at
  `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1` (the gitlink); every script is run from that root as
  `.the-way/<path>`. Never use another copy of the-way.
- Your stage: **plan the change** (`plan-task`). Read whole
  `.the-way/task-cycle/plan/SKILL.md` and follow it; a file it names, one beside it included, only
  when the step that names it comes. Where it names a skill by name alone, read the `SKILL.md`
  whose frontmatter `name:` is that name under `.the-way/`. You have no skill tool.
- Your boundary: you write only `.runs/task-cycles/przedmioty-jako-egzemplarze/plan.md` and its
  size report `.runs/task-cycles/przedmioty-jako-egzemplarze/plan-size.md`, and your report. You write no
  code, no test and no foundation entry. You return before any slice is made.
- Your directory for working copies: `.runs/planner/` (directly under the ignored `.runs/` of the
  worktree).
- Your report file: `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/planner-report.md`.
  The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); this
  is the case the harness's refusal of a write of a file named `report…` leaves open, and the name
  of this file begins with the role, as the cycle requires. Where your harness refuses the write all
  the same, return the report whole as your answer. The report's first line is yours alone; it
  holds your status (`done`, `done with concerns`, `questions`, `returned` or `reserved`), the
  commits (there are none), a one-line check result naming what failed or did not run, **Unread
  material** (what this handoff names that stayed unread or was read in part, or `none`) and
  **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`).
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

- The user asked for the cycle of this task with the strongest model allowed in the session (opus).
- Does the change touch a trust boundary? **yes** — `src/browser/sim/saved-game.ts` and
  `src/browser/sim/previous-programs.ts` (the part map's trust boundary of the part `simulation`)
  take in the new shape of the game state: mark each slice that changes either of them (or the
  data they read) with *Risk* naming the trust boundary, so that it gets a review of its own that
  checks crafted input.
- Does it hold an operation that cannot be undone? **no**.
- Open design choice at the start: none. The route is **planned slices** (the change crosses the
  simulation, the saved game, three screens, the balance instrument with the progression
  measurement, the foundation entries and the styleguide).
- No spec was written. If you meet an open design choice that the task, the foundation and the code
  leave open, return `returned` with the choice, where it shows and the ways open — do not settle it
  yourself.
- Probe fixed the strongest class: `claude-opus-5-5`. Set each slice's *Model* by the measure of
  `plan-task`; a class other than `cheaper` carries its reason.
- **No slice's *Checks* runs the product's full gate** (`npm test` stays with the orchestrator and
  CI). A slice names focused checks only (a single test file, `tsc` of one configuration, one
  invariant's test), each as a command that can run on this machine. The test commands and levels:
  read `guidelines/testing.md`.

## What to read

The frozen task, whole (it is the source of every requirement, question, answer and settlement):
`.runs/task-cycles/przedmioty-jako-egzemplarze/task.md` (sha256 prefix `93d994ad663ad0f8`). It
names its sources by quotation; the approved project definition and the plan are in the author's
private notes and are not for you to read: the task quotes what it needs.

Foundation (the product's `foundations/`, selected by "Reading the foundation" in
`.the-way/elements/common/way_of_working.md`). The orchestrator wrote the index of the selection —
the decisions of the sections *Gathering, campfire and backpack*, *Trip plan, chest and items*,
*Gear of a character*, *Character skills and nature energy*, *Saving the game state and the
previous save*, *Balance measurement* and *Combat*, of the parts `simulation` and `balance-tools`,
and of every decision of the task's *Decisions in play* — at
`.runs/orchestrator/index.md` (read it; open whole in `foundations/decisions.md` each decision the
change changes, goes against or needs to settle what to do, with its *Rejected*):

- decisions named by the task: D-451, D-145, D-23, D-22, D-64, D-50, D-179, D-181, D-183, D-457,
  D-458, D-461, D-311, D-462, D-184, D-185, D-439, D-463, D-206, D-200, D-18, D-26, D-438, D-448,
  D-449; decisions the task's *To do* names besides: D-144, D-190, D-380, D-379, D-401, D-340.
  The task says that task 9 (`kamien-i-tluk`, merged into the base) changed D-144, D-145, D-311,
  D-379, D-380 and others: read their current text in `foundations/decisions.md`, not the task's
  quotation of their earlier text.
- invariants (`foundations/invariants.md`): `trip-transfer`, `simulation-randomness`,
  `map-run-repeatability`, `program-world-reference`, `save-version`, `instrument-game-agreement`,
  `function-and-file-size`, and every invariant whose *Part* names `simulation`, `browser-view` or
  `balance-tools` that the slices' tests will touch.
- the part map (`foundations/part_map.md`) whole; the glossary (`foundations/glossary.md`) entries of
  the words the change uses ("piece", "item", "gear", "chest", "backpack", "wear" and the like).
- the task's two projected entries "Which items are single pieces with numbers of their own?" and
  "Where do the numbers of an item's piece come from?" and its *Settlements to record* are the
  foundation entries the plan must put in its *Foundation entries* (see `plan-task`).

Guidelines, each file whole (WAY-150, WAY-213): `guidelines/coding.md`,
`guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`,
`guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`,
`guidelines/coding-balance-instrument.md`, `guidelines/testing.md`,
`guidelines/styleguide-browser-view.md` (with its order-of-work example, as `plan-task` says), and
`src/browser/AGENTS.md`. Name in your report what you find missing or uncertain in the guidelines.

The code you need to know to divide the change: the files named in the task's *Context* and
*Decisions in play* at the base commit — `src/browser/sim/` (types, data/items.ts, run.ts, skills.ts,
saved-game.ts, previous-programs.ts, the gear and the trip plan), `src/browser/view/` (body-row,
headquarters, the screen Postać), `balance/` (engine, progression) and `tests/`. Read as much as
you need to size each slice; the size script gives the verdict, not a guess. The task's *Context*
says the repository's earlier state at 71cb1f1c: the base has task 9's change on top of it.

## What to return

The plan and its size report at the paths above, then your report. The orchestrator reviews the
plan for coverage of every item of the task (*To do* 1–13), every row of *Settlements to record*
(1–9), the projected entries, fidelity to the task, no code, runnable focused checks, announced
failing tests standing in the *Checks* of the slice that makes them pass (WAY-136) and a size
report in which every slice fits.
