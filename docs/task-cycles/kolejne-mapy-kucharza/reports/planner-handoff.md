# Handoff: planner

The user delegated this cycle; you plan, you write no code. Worktree (your root): 
Method: .the-way/task-cycle/plan/SKILL.md — read it whole.
Stage boundary: write docs/task-cycles/kolejne-mapy-kucharza/plan.md and docs/task-cycles/kolejne-mapy-kucharza/plan-size.md, then return. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md (read it whole). Task source in the author's notes: its mockups are at the absolute paths it names.
Base commit: 822823192 (main). No spec. Checks carried by a pin move: none.
Trust boundary: yes (src/browser/sim/saved-game.ts and carried-*.ts). Irreversible operation: no.
Your directory for working copies: .runs/planner/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/planner.md (it is the input of the cycle's script task-cycle/remarks_check.py, so write the file even where a note says subagents should return text).
cycle.md and other files of the record are not yours to read.

## Working copies (copied from the cycle's rules)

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

## First question carried to the cycle

Before planning, compare the task's "Context" and "Decisions in play" with main at 822823192: decision numbers, saved-game version, the pairs of time of day and weather already taken, and the code places it names. Report every difference; say whether any changes how the game behaves.

## Second question carried to the cycle

Does the balance instrument give the cook pemikan on "Pustkowie — rozbity wóz" (does the stock of the maps standing in the data before it hold meat, and the carry frame)? If not, the cycle widens the stock rule only for that.

## Constraints from the person who requested the cycle

- New decisions take numbers D-1350 to D-1369 only.
- Saved game: another session (pierwsza-podroz) merges first and takes saved-game version 52; if this change needs a version, it is 53, and the branch merges the newest main before the request.
- Parts independent of each other (drawings, map data, dishes) are to be made in parallel when they change no common file. Mark in the plan which slices can run side by side (no common file, foundation files included) and which must follow which.
- Drawings follow the ready patterns in the mockups' `rysunki` directory the task names.
- Both maps need screenshots from desktop and phone, fed and hungry, for the request.
- Never run the whole tests/sim or tests/view directories or the whole suite locally, subagents included: order them on GitHub (`gh workflow run tests.yml -R mariusznazar/loop2 --ref <branch>`); locally only the test files of the change. Short map measurements: `gh workflow run measure-progression.yml -R mariusznazar/loop2 --ref <branch> -f flags=...`; split sweeps and comparisons into parts of seeds run side by side.
- Before any tests or build: at least 5 GB free (disk and memory), tests in 2 processes, wait in a loop, not a fixed sleep. tests/quality, npm ci and larger test batches always in the background through the shared queue: python .runs/heavy/heavy.py -- <command>. Break code on purpose only with the test meant to catch it. No full gate locally (CI on the PR suffices). One browser at a time, headless, at least 6 GB free.
- Class of model: the strongest allowed in this session is opus. Give each slice its class by the method's measure.

## Foundation

Select by "Reading the foundation" in .the-way/elements/common/way_of_working.md: the decisions of the task's "Decisions in play" (D-1092, D-187, D-1290, D-1291, D-136, D-1090, D-22, D-1091, D-1093, D-1095, D-1094, D-1097, D-1023, D-1006, D-1027, D-1028, D-387, D-448, D-438, D-477, D-982, D-1098, D-1292, D-449, D-485, D-466, D-621, D-314, D-622, D-620, D-1300, D-1029, D-27, D-271, D-415, D-1060) and those of the parts the change touches. Guidelines by the header of each file in guidelines/ and foundations/part_map.md. Project skills: .claude/skills/loop2-balance, loop2-scene-art, loop2-play.
