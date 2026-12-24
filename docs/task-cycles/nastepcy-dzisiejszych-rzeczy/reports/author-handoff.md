# Handoff: author of part one

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only from its root): the task's worktree — branch task/nastepcy-dzisiejszych-rzeczy, base 6f6a61a5.
- Method: .the-way/task-cycle/change/SKILL.md. Your variant: "the whole change as the one author".
- Frozen task: .runs/task-cycles/nastepcy-dzisiejszych-rzeczy/task.md — read it whole. No spec, no plan.
- Report path: .runs/task-cycles/nastepcy-dzisiejszych-rzeczy/reports/author-report.md. The report file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it).
- Directory for your working copies: .runs/author/
- cycle.md and the other files of the record directory are not yours to read, save those named here.

## Boundary

Only part one of the task (items 1 to 4 of "To do"): the variants, three of each of the five things, under assets/sprite-variants/things/, and your checks of them. Nothing of part two: nothing in the game changes, no code of the drawings page changes, no foundation entry, no README line. Item 5 is the orchestrator's (the request). Do not push and do not open a request.

Only the human chooses a variant. In your report, commit messages and any caption: recommend no variant, rank none, single none out, and use no words of preference. Facts (sizes, frames, contrast numbers, what you corrected and why) are welcome, given for every variant alike.

Variants of one thing differ in shape or build, not only colour. Draw from nothing (grids), never from a pack's picture and never from cut or recoloured present pictures. A reviewer will compare each with the present picture.

## Where to read

- .claude/skills/loop2-scene-art/SKILL.md (whole), assets/sprite-variants/README.md.
- Foundation: D-271, D-315, D-316, D-317, D-349, D-366, D-373, D-415, D-600, D-601, D-720 and invariant scene-picture-coverage (foundations/decisions.md, foundations/invariants.md).
- guidelines/styleguide-browser-view.md: the sections "The screen of a map run", "The style of the mage and of the wolf" and "The drawings page". No product code changes, so no coding guidelines.
- .claude/skills/loop2-play/SKILL.md for the running game and the browser.
- The data: SCENE_PROPS, SCENE_DUST, SCENE_FIRE in src/browser/sim/data/scene.ts; scripts/drawing-variants.mjs and scripts/drawings.mjs; the bounds in tests/view/scene-props.test.mjs.

## The check of item 4

The landscapes are not merged. Try them on a throw-away merge of your branch with the local branch task/krajobrazy-map (f1462047; it has commits that origin lacks) in a separate worktree under .runs/author/. Never push that merge, remove it after, and change nothing of task/krajobrazy-map or of any other worktree under .runs/worktrees/ of the main checkout: those belong to other sessions, read only. Night is seen in the game (the drawings page shows only the day forest), also at phone width. Name in the report every landscape or map you could not check. Item 2 asks for numbers and an image for the dust, beside the prop and in today's fight between a character and an animal.

## Limits of this computer (binding)

- Memory is almost full. Before every test run and every build check that at least 5 GB of RAM is free (PowerShell: (Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory, in KB). If less, wait and check again.
- Tests: at most 2 processes at a time (node --test --test-concurrency=2). Never run the full gate (npm test) locally; CI on the request does. Run only the focused checks your files call for (the variants script and its tests, tests/invariants/test_sprite_file_content.py where it reaches them, the drawings tests).
- Browser: one at a time, only with at least 6 GB free, headless (no window). `npm run drawings` opens the default browser: use `npm run drawings -- --build-only` and serve the built folder yourself, or another way that opens no window. Stop every server and browser you start.
- Other sessions work on this computer at the same time: stop only processes you started.
- Python or other scripts: write UTF-8 to files, keep stdout ASCII.

## Git

Commit messages in English, in the form of the repository's log. Add files by path only. Questions go back to the orchestrator as your status `questions`.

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
