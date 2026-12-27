# Handoff — spec designer

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`, base `51590dde`.
- **Method:** `.the-way/task-cycle/spec/SKILL.md` in the worktree. You write the spec (you are the designer).
- **Stage and boundary:** write `.runs/task-cycles/wydobycie-rzemieslnika/spec.md` and your report. No plan, no code, no foundation entry, no commit.
- **Frozen task:** `.runs/task-cycles/wydobycie-rzemieslnika/task.md` — read it whole. It is in Polish; its original is a note of the author's backlog. No spec or plan exists yet.
- **Two questions at start:** trust boundary yes — the saved game (`src/browser/sim/saved-game.ts`, `carried-*.ts`; the change needs a new save version), `assets/icons/**`, `assets/sprites/**`, `assets/sprite-variants/**`. Irreversible operation: no.
- **Directory for working copies:** `.runs/spec-designer/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/spec-designer-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.

## The open choice

The task's section *Questions carried to cycle* names what it leaves open, and *Decisions in play* (the D-982 / D-477 item) points at it:

1. Which part of a map with ore becomes the map the balance instrument takes the mage's stock from, where things made of ore count (D-982, D-477): the ore alone with the rest of the loot dropped, or more; and whether such a map may be supplied by another map measured only with the craftsman. Read the instrument's stock code (`balance/stock.mjs`, `balance/progression.mjs` and what they call) before you design this; say what the chosen way costs in the instrument and in run time.
2. What the rule panel says on a map with ore (D-302).
3. Whether the count of extracted pieces extends today's count of made pieces (`src/browser/sim/made-here.ts`) or stands beside it, the saved game included.
4. When the player learns the pickaxe, „Odłup”, the tree „Wydobycie” and the whetstone (the task gives a starting point).

Settle also any further way the task leaves open that a plan could not settle by reading the task, such as the shape of the data marks („taken by extraction alone”, „things made of ore do not count here”). Do not reopen what the task settles: its *To do*, *Acceptance criteria*, *Settlements to record* and the answers under *Questions to settle* are given.

## Foundation and guidelines to read

Read each whole, in `foundations/decisions.md` (large — read by identifier, not whole): D-24, D-120, D-131, D-133, D-136, D-145, D-183, D-187, D-190, D-193, D-197, D-199, D-302, D-327, D-380, D-438, D-448, D-451, D-456, D-457, D-458, D-460, D-464, D-466, D-467, D-469, D-474, D-477, D-484, D-496, D-540, D-561, D-562, D-622, D-770, D-982. `python -B .the-way/elements/common/decision_index.py --output .runs/spec-designer/index.md --decision D-…` (see its docstring) may help you find entries the choice touches beyond this list.

Invariants in `foundations/invariants.md`: trip-plan-progress, streak-program-change, saved-game-reader, save-version, former-identifiers, instrument-game-agreement, balance-instrument-file-writes, balance-instrument-repeatability, first-map-stock, craftsman-first-maps, content-identifiers, program-closed-lists.

`foundations/glossary.md` whole. Guideline files whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-balance-instrument.md`, `guidelines/coding-browser-module.md`.

Decision numbers D-953 to D-969 are reserved for this task.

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

## Rules of the human for this cycle

- Never remove `node_modules`, or any directory you did not make; never touch `.runs/worktrees/martwa-strefa-proba` or `.runs/worktrees/pakowanie-proba`.
- Before any test or build, at least 5 GB of memory must be free; at most 2 test processes at once; `tests/quality`, `npm ci` and larger test batches always in the background through `python .runs/heavy/heavy.py -- <command>`; no full gate locally.
- Do not read `cycle.md` or other agents' files in the record directory, save those this handoff names.
