# Handoff — planner

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, base 98a2a30c38d7b41a444fdfddad954bd25a556c5b
- Method: read `.the-way/task-cycle/plan/SKILL.md` whole and follow it.
- Stage: the plan of the whole task. No slice is made by you; no code.
- Frozen task: `docs/task-cycles/pierwsza-mapa-kucharza/task.md` — read it whole. The icon grids: `ikony_mapa_kucharza_rysunki.json` beside it.
- Spec: none (no open design choice was found at the start).
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` — saved-game.ts and the carried-*.ts readers — and `assets/icons/**`); irreversible operation no.
- Plan path: `docs/task-cycles/pierwsza-mapa-kucharza/plan.md` (size report `plan-size.md` beside it). Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/planner-report.md`. This report file is the input of the cycle's scripts, so write it as a file.
- Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Order imposed by the human

Three other tasks will be merged into main BEFORE this one is finished, and main will then be merged into this branch:
1. `loop2-krotsze-testy-zapisu` — changes how old saved games are tested;
2. then `loop2-latarenka-na-uzycia` — changes the saved game, and the lamp lights 20 times instead of 360 minutes (this changes how many campfires the cook can light, so the difficulty of the map for the cook);
3. `loop2-duza-mapa` — changes the screen of a map run.
Their task documents are in `the author's private notes) Loop/_zadania/` (`a note of the author's backlog`, `a note of the author's backlog`, the large-map one found by name); read only what you need to cut slices.
So: point 14 of the task (the new save version and its tests) and the difficulty measurement of point 15 (and of the acceptance criteria, with any change of the map's numbers it brings) are the LAST slice or slices, made after that merge. Mark them plainly in the plan as "after the merge of main". Every earlier slice must be makeable now, on the present main, and should avoid needless conflicts with those three tasks. Say in the plan what the earlier slices leave failing until the saved game is done, if anything.

The request must carry screenshots of the map, of the wanderers fed and hungry, and of the header on a phone; give the walk that takes them to the slice that can show them.

## What to read

- Foundation: the decisions of the task's *Decisions in play* and of its *Settlements to record*; an index of them is `.runs/orch-index.md` (binding sentences; open an entry whole from `foundations/decisions.md` where you need it).
- Part map `foundations/part_map.md`: the entries simulation, browser-view, balance-tools, agent-workflow, build-tools.
- Invariants of `foundations/invariants.md`: save-version, saved-game-reader, former-identifiers, map-run-repeatability, simulation-randomness, action-in-progress, content-identifiers, program-closed-lists, walk-target, walk-feasibility, action-duration-minimum, trip-transfer, trip-run-end, streak-program-change, solved-map-manual-run, catch-up-state, loop-run-knowledge, instrument-game-agreement, balance-instrument-file-writes, balance-instrument-repeatability, new-mechanic-entries, simulation-import-cycles, scene-picture-coverage, rule-state-from-pick, icon-file-content, function-and-file-size.
- Glossary `foundations/glossary.md`: the terms the task uses.
- Guidelines, each whole: `guidelines/coding.md`, `coding-simulation-module.md`, `coding-content-data.md`, `coding-saved-game.md`, `coding-browser-module.md`, `coding-balance-instrument.md`, `styleguide-browser-view.md` (with its order-of-work example), `testing.md`; and `src/browser/AGENTS.md`.
- Skills of the product as files: `.claude/skills/loop2-scene-art/SKILL.md`, `.claude/skills/loop2-balance/SKILL.md`.
- The sketch of the wanderers: `<main checkout>/.runs/project-refinement/pierwsza-mapa-kucharza/wedrowcy-wybrani.png`, with `wedrowcy.py` and `wedrowcy_wybrani.py` beside it (the scripts that made it; read, do not run them there).

## Return

Status, a one-line note, and the report path, as the method gives.

## Working copies

Your directory for working copies is `.runs/planner/`.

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

## Rules of this computer and this task (from the human)

- Before every run of tests or of a build, check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result in a loop that looks at it, never with a fixed sleep.
- `tests/quality`, `npm ci` and every larger batch of tests run in the background through the shared queue: `python <the shared queue's script> -- <command>`. This holds for your own subagents too.
- Break code on trial (to see a test fail) only while running the test that is to catch it, not a whole batch.
- Never run the full gate (`npm test`) on this computer; CI on the request is the gate.
- One browser at a time, headless, and only with at least 6 GB of memory free.
- New decisions of this task are numbered from D-1090.
- Do not use bare `git stash`. Commit by explicit paths, never `git add -A` or `git add .`. Commit messages are in English, in the form of the existing ones.
- Scripts that rewrite a file keep its line endings.
