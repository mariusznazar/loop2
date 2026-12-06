# Handoff — screenshots of the completion texts (correction 1, remark 5; task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no answer here is that person's approval.

Worktree (work from its root, change no tracked file): the task's worktree, branch task/sciany-drabiny, head a8e0f6223af6393bc61ac093a51373496b00d234.
Method: `.the-way/task-cycle/change/SKILL.md` is not yours; you are a checker. Read `.claude/skills/loop2-play/SKILL.md` whole (running the game, composing a state and sending it to the game, the screenshot and the publishing to `github.com/mariusznazar/screenshots`, branch `loop2/sciany-drabiny`, the clone in `.runs/screenshots`, D-418/D-419).

## The remark you serve (word for word)

„Fix or let through, item 5 (checks that did not run) — (b) only, and only if it is cheap: if the game can be put into the end of a solved run of a wall without playing it (a prepared save or an existing test hook), take screenshots of the completion texts of the three walls and of Las — matecznik and add them to the description. If that needs new code or hours of play, let it through and say so in one line.”

## What to do

Put the game into the end of a solved run of each of Las — wyręb, Pustkowie — legowisko, Zbocze — grań and Las — matecznik without playing it: compose the saved game from the simulation code (the way the earlier walks of this cycle did: `reports/executor-21-walk-compose.mjs`, `executor-17-probe-walk-compose.mjs`, `executor-7-walk-compose.mjs` are examples) with a finished run of the map that completed (a seed on which the map's best reference program solves it, run by the simulation's own functions; the program and seed from `tests/sim/reference-programs.mjs` and the balance instrument), send it to the running game as the skill says, reload, and take a screenshot of the screen that shows the completion text of the map (`completionText` in `src/browser/sim/data/maps.ts`, shown by the end window and the chronicle — find which screen and read it before you shoot). **Time-box: 60 minutes of your time.** If the state cannot be composed without new product code or without playing, stop, take no screenshot, and say in one line why (the remark lets it through then); do not write product code and do not change a tracked file.

Look at each screenshot yourself before you push it: it may show only the made-up account of this start (no real address, password or token). Then push as the skill says (the clone and the branch of the cycle: `loop2/sciany-drabiny`; the branch exists, so switch to it; the repository holds the screenshots of other checks of this cycle, keep them), read the commit that holds each file, and give for each the line `![<what the screen shows>](https://github.com/mariusznazar/screenshots/blob/<commit>/loop2/sciany-drabiny/<name>.png?raw=true)`. Names: `done-wyreb.png`, `done-legowisko.png`, `done-ridge.png`, `done-matecznik.png`. Stop the game you started, close the browser, remove your clone and working files (by full literal paths).

Put no file into the session's scratch directory or the system's temporary directory (your directory: `.runs/shots/`). Do not run the full gate. Report `reports/correction-1-shots-report.md`: for each map the seed and program you ran, the screen, what the screenshot shows (the text, as read), the embed line; or the one line of why not; **Unread material**, **Searches not found or unclear**, working copies, the commands and exit codes.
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
