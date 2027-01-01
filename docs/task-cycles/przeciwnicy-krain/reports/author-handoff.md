# Handoff: author of "przeciwnicy krain" — the whole change as the one author

The person who requested this cycle has delegated it to you; no human answers during the work. Send questions back to the orchestrator.

- Worktree (work only here, run every command from its root): the task's worktree
- Method: .the-way/task-cycle/change/SKILL.md — your variant: "the whole change as the one author". Read it whole; read a file it names only when its step comes. Never use a skill tool; skills named by name are files.
- Foundation step: .the-way/task-cycle/skill/foundation_step.md (read whole; element SKILL.md when you write an entry of that element).
- Frozen task (read whole): .runs/task-cycles/przeciwnicy-krain/task.md (in Polish). Task branch task/przeciwnicy-krain, base 4cd1e2ac5. No spec, no plan.
- Your directory for working copies: .runs/author/ . Your report: .runs/task-cycles/przeciwnicy-krain/reports/author-report.md (the report file is the input of the cycle's script task-cycle/remarks_check.py; write it as a file). cycle.md and the other files of the record are not yours to read unless named here.

## Steps 4 of the cycle
- Trust boundary: YES — the saved game document (src/browser/sim/saved-game.ts and carried-*.ts). The new stored distance is crafted input: check it.
- Irreversible operation: no.

## What to read
- Decisions: .runs/task-cycles/przeciwnicy-krain/reports/author-decisions-index.md (index; open whole those the change alters: D-1161, D-1162, D-142, D-376, D-147, D-1264, D-416, D-1470 and the ones the method demands).
- Invariants in foundations/invariants.md: map-run-repeatability, simulation-randomness, simulation-isolation, simulation-inputs, content-identifiers, save-version (in guidelines/coding-saved-game.md), and any a test you change cites.
- Guidelines, each whole: guidelines/coding.md, coding-content-data.md, coding-simulation-module.md, coding-saved-game.md, coding-browser-module.md, testing.md, styleguide-browser-view.md; src/browser/AGENTS.md.
- .claude/skills/loop2-play/SKILL.md (to run and watch the game, and you change its journey text, task point 9).

## Facts and rulings binding you
- Save version: YOURS IS 55 (set SAVED_GAME_VERSION to 55, not "next"). The base holds 49. Versions 50-53 are landing on main from another branch (last cook maps, 53) and 54 belongs to another task; they are not on your base. Write the carrying and its tests so that the later merge of main is straightforward, and say in your report what you did about the missing versions.
- New decisions of this task take numbers D-1510 to D-1529; D-1161 and D-1162 keep theirs (add the sentences the task's "Decisions in play" quotes).
- One place in the game's rules gives the opponent's health and blows for a fight; combat, rule signs, opponent row and fight text only call it (the row of src/browser/sim/combat.ts and the fight view files in the table "Znane powtórzenia" of the author's private notes is due in this task). All start numbers of task points 1-3 stand in one place in the game's data.
- Maps must not change: the same program and seed gives the same map run as before (acceptance criterion 1; show it by a test, and compare runs of all maps against the base before and after, split by seeds and run side by side).
- Loot, move order, stamina, dodge: as on a map.

## Rules of this computer (binding, also for anything you start)
- Before every test run and build check that at least 5 GB of memory AND disk are free; tests in 2 processes.
- NEVER run the whole test suite nor the whole directories tests/sim or tests/view locally, and not the full gate. Locally run only the test files that concern the change. For the whole suite push the branch and run: gh workflow run tests.yml -R mariusznazar/loop2 --ref task/przeciwnicy-krain ; you need not wait for it if the orchestrator can (say in the report which run).
- tests/quality, npm ci and bigger batches of tests ALWAYS in the background through the shared queue: python .runs/heavy/heavy.py of the main checkout -- <command>. Wait for results with a loop that checks for the end, never a fixed sleep.
- Breaking code on purpose to prove a test: run only the test meant to catch it.
- The repository is PUBLIC: no path or title of a private note in commits, code, docs or messages. Before every push run python -B .the-way/task-cycle/tracked_private_paths_check.py (see its --help). Commit messages in English, in the repo's style; git add by path. Never force-push.
- One browser at a time, headless (no window), only with at least 6 GB free; other sessions share the machine. Close it when done. Do not kill processes you did not start.

## Browser check you must make (acceptance criterion 3 and the requester's words)
Nobody has yet seen a fight on a journey in the running game. Watch, on desktop AND phone 360x740 (touch), a journey fight won, a death in a fight with an opponent stronger than on a map, and a reload in the middle of a fight with the numbers agreeing; also once with reduced motion (prefers-reduced-motion). Look at the scene too: turns shown, figures, health bar, chronicle, end window. Screenshots from desktop and phone go to the place D-418 settles (they will be embedded in the pull request): report their addresses. Report anything that looks wrong, also when it is outside your change.

## Report
As your method gives it, with the sections "Unread material", "Searches not found or unclear", own-work check, working copies, and for each foundation entry one meaning sentence in English and one in Polish with its mark (row <n> / projected / the cycle's). Return status, commits, one-line check result, report path.

## Working copies (binding, word for word)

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
