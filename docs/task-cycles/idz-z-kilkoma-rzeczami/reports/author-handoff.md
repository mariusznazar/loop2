# Handoff — the one author

User's delegation: the person who requested this cycle delegated intermediate choices to the orchestrator; never label an answer as that person's approval. Send your questions back to the orchestrator.

- Worktree (work from its root): the task's worktree
- Method: .the-way/task-cycle/change/SKILL.md — your variant: "the whole change as the one author". Foundation step: .the-way/task-cycle/skill/foundation_step.md
- Frozen task (read whole): .runs/task-cycles/idz-z-kilkoma-rzeczami/task.md — base commit 691d0f6f676b63a2dea87eb3e7485f4982f99273, branch task/idz-z-kilkoma-rzeczami
- No spec, no plan. No pin move.
- Report path: .runs/task-cycles/idz-z-kilkoma-rzeczami/reports/author-report.md. The report file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it). Do not read other files of .runs/task-cycles/idz-z-kilkoma-rzeczami except those named here.
- Your directory for working copies: .runs/author/

Working copies (copied word for word):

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

## Answers of the start of the cycle
- Trust boundary: yes — src/browser/sim/saved-game.ts and the carried readers: the saved game comes from outside and will carry a list of things of „Idź”; check crafted input there (a list empty, too long, with repeats, unknown ids, wrong types, holes).
- Irreversible operation: no.

## Binding numbers
- SAVED_GAME_VERSION becomes 47. main has 45; version 46 belongs to a parallel task (combat) that is not merged yet. Make your change so that it merges cleanly with that: do not invent anything about 46, and say in your report what in your code or tests depends on 45 being the previous version.
- New decisions of foundations/decisions.md get numbers from D-1230 to D-1239.

## Foundation and guidelines to read
- Decisions (whole): D-26, D-131, D-206, D-289, D-306, D-310, D-340, D-547, D-988, D-989, D-1018, D-1140, D-1141, D-1200 to D-1209; beyond these select by "Reading the foundation" of .the-way/elements/common/way_of_working.md as your skills give.
- Invariants of foundations/invariants.md: walk-target, walk-feasibility, program-world-reference, program-rule-pick, program-functions-as-rules, program-closed-lists, save-version, saved-game-reader, saved-program-edit, function-and-file-size.
- Guidelines, each whole: guidelines/coding.md, coding-simulation-module.md, coding-saved-game.md, coding-content-data.md, coding-browser-module.md, testing.md, styleguide-browser-view.md; src/browser/AGENTS.md. For running the game in a browser: .claude/skills/loop2-play/SKILL.md.
- Mockups (outside git, read the images): .runs/refine/idz-kilka/m1a-komputer.png, m1a-telefon.png (the chosen variant), stan-dzis.png.
- Entry points: src/browser/sim/walk-targets.ts (walkTarget), program.ts (walkTo in worldRefusal), character.ts (unknownPlace), types.ts, program-check.ts (checkAction), understanding.ts, saved-game.ts, carried-*.ts, function-variables.ts and variable-*.ts; src/browser/view/rule-pick.tsx, rule-picks.ts, rule-sentence.ts, scene-picture.ts (badgeWords), end-window-lines.ts, scene-actions.ts.

## Rules of this computer (another session works beside you)
- Before every test run and build: at least 5 GB of memory free. Tests in 2 processes.
- tests/quality, npm ci and larger batches of tests always in the background through the shared queue: python .runs/heavy/heavy.py -- <command>. Wait for a result in a loop or on the completion, never with a fixed sleep.
- Break the code on trial (mutation) only running just the test that is to catch it.
- Do not run the whole gate (all of npm test) locally; CI on the request is the final gate.
- Browser: one at a time, only with at least 6 GB free, headless.
- The CLAUDE.md of the product: no measurement of maps before the merge (no map changes).
