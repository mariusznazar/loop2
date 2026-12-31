# Handoff — author of the whole change (nowe-mapy-maga)

The person who requested this cycle delegated intermediate choices to the orchestrator. Your answer
is never that person's approval.

- Worktree (work only here, run every command from its root): `the task's worktree`
- Branch: `task/nowe-mapy-maga`; base commit `fb26985828655d36cbdae013e6d2fc764928cc7a` (main with PR 319 and PR 320). You may push this branch (needed for measurements); no force push, never push main, open no pull request.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow your variant **"the whole change as the one author"**; read a file it names only when its step comes.
- Stage: the whole change and its foundation entries, returned before review.
- Frozen task: `.runs/task-cycles/nowe-mapy-maga/task.md` (read whole). Source path outside the repository: the task's note in the author's backlog. Status ready for cycle. It is in Polish.
- Spec and plan: none.
- Start answers: trust boundary — no; irreversible operation — no.
- Directory for your working copies: `.runs/author/`. Report path: `.runs/task-cycles/nowe-mapy-maga/reports/author-report.md` (the report file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; write it as a file). Do not read `cycle.md` or other files of the record directory except the frozen task and this handoff.

## Changes since the task was written (they override the task's numbers)

The task was written before the new combat (PR 319: rounds, announced blows, reactions, stamina and nature energy paid for blows).

- Attack numbers and reference programs in the task are only a starting point: choose them anew by measurement.
- "Pustkowie — głusza" gets a **wolf instead of foxes**, together with its sentences (solving, goal, completion).
- "Kopnij w łapę" no longer exists; "Szron", "Rzuć" and "Odskocz" work differently: D-1240 to D-1264 in `foundations/decisions.md`. Context numbers in the task about creatures and spells are outdated.
- New decisions, if any, are numbered from D-1340.
- The saved game is at version 47; 48 is the next free. Change it only if really needed.

## What to read

- Decisions: every identifier under *Decisions in play* of the task, D-1240 to D-1245, D-1260 to D-1264, D-314, D-464, D-620, D-1292.
- Invariants: content-identifiers, map-run-tiles, map-run-layout, map-run-repeatability, program-rule-pick, program-closed-lists, program-world-reference, walk-target, terrain-drawing-numbers.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/testing.md`; `guidelines/styleguide-browser-view.md` and `src/browser/AGENTS.md` if you touch a file of the part browser-view; `guidelines/coding-saved-game.md` only if you change the save.
- Skills, read as files: `.claude/skills/loop2-balance/SKILL.md`, `.claude/skills/loop2-scene-art/SKILL.md` (before the landscape layouts), `.claude/skills/loop2-play/SKILL.md` (screenshots).

## Rules of the person for this work (binding)

- Measurement: the main measurement of maps runs on GitHub: `gh workflow run measure-progression.yml -R mariusznazar/loop2 --ref <branch> -f flags="--maps <ids> --tuning-seeds 1-100"` (commit and push first). When several maps need measuring separately, order the runs in parallel. You pick numbers by the result, so you wait for your runs yourself. `sweep` and other cheap local tools are fine for tuning.
- A full measurement of **all** maps (`--full`) at the end is ordered by the orchestrator, not by you; name it in your report as left to the orchestrator.
- Before every test run and build check that at least 5 GB is free; tests in 2 processes; wait for results with a loop or blocking watch, never a fixed sleep. `npm ci`, `tests/quality` and larger test batches always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`; the same applies to any child you start.
- Breaking the code on trial (to see a test fail) is run only with the test that should detect it.
- Do not run the full gate locally; CI on the request is enough.
- Browser: one at a time, only with at least 6 GB free, headless.
- Screenshots: each of the five new maps, desktop and phone (10 pictures). Put them where the foundation settles screenshots (ui_check of the method), and also name in your report a local absolute path or a link per picture, so the orchestrator can send them to the person's day advisor before the request opens. Say which place each is in and keep them until then.

## Things the task asks for that the request's description needs from your report

- For each map: share of its program's wins with and without the craftsman's things, same seeds, as *Acceptance criteria* defines it (on łowisko only without the carrier; the campfire stays).
- For each map whose program carries an enchanted weapon: the trial with „żar" in the weapon beside the „płomyk" result on the same draws, run on a copy of the game that does not enter the repository.
- The short check of the five maps: both tables as the instrument prints them, any tries made under *Acceptance criteria*, and which numbers you changed from the task and why.

## Working copies (copied word for word)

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
