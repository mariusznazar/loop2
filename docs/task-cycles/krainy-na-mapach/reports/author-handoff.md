# Handoff: author of task krainy-na-mapach

The person who requested this cycle delegated the intermediate choices to the cycle. Your variant under `make-change`: **the whole change as the one author**.

- Worktree (work from its root): the worktree root — branch task/krainy-na-mapach, base 41339c38bb9069d641334a831165bf981af6c45c
- Method: .the-way/task-cycle/change/SKILL.md (read whole). Foundation step: .the-way/task-cycle/skill/foundation_step.md (read whole).
- Frozen task (read whole): .runs/task-cycles/krainy-na-mapach/task.md
- Product rules: AGENTS.md of the worktree, src/browser/AGENTS.md, .claude/skills/loop2-scene-art/SKILL.md, .claude/skills/loop2-play/SKILL.md
- Guidelines (each whole): guidelines/coding.md, guidelines/coding-content-data.md, guidelines/coding-browser-module.md (if you touch a view module), guidelines/testing.md, guidelines/styleguide-browser-view.md
- Decisions (foundations/decisions.md, each whole): D-24, D-149, D-271, D-272, D-325, D-327, D-331, D-415, D-418, D-466, D-601, D-1161
- Glossary: `region`, `land`, `page of a map`. Invariants and part map: entries of parts browser-view and simulation as your change reaches them (icon-file-content, icon-credits and the browser-view token invariants among them where they apply).
- Cycle answers: trust boundary yes (assets/sprites/**: the picture is a PNG with pixels alone, written by the skill's scripts or checked to be so); no irreversible operation; no open design choice; no spec; no plan. A new decision, if needed, takes a number from D-1390.
- Your working directory for copies and probes: .runs/author/
- Report: .runs/task-cycles/krainy-na-mapach/reports/author-report.md (it is the input of the cycle's script task-cycle/remarks_check.py, so write it as a file).
- Other files of .runs/task-cycles/krainy-na-mapach/ are not yours to read.

## The drawing is the first step

1. Draw **two versions** of the region picture of „Martwa strefa” (672 × 100 px, tiles sideways without a visible seam), as the task's To do 2 says. Look at how the game scales and darkens the region picture before you settle sizes.
2. Put each version into the **real screen Mapy and the real page of a map „Martwa strefa”** (the running game, not a mockup), in the computer and the phone layout, with at least one open and one locked map on the strip. A temporary data change of your own for this is fine. Save these images under .runs/previews-krainy/ in the worktree (that directory stays; it is not a working copy you remove).
3. At once send the human's day adviser the **full absolute paths** of the images, naming the version you recommend and in a sentence why, in Polish with diacritics, plain words: SendMessage to `Pętla /doradca-dnia` (load the tool with ToolSearch "select:SendMessage"). Then **do not wait**: go on with the recommended version. Put the message text and paths in your report.
4. In git, commit the other version of the picture file first and the recommended one over it in a later commit, so that history holds both for a later choice.

The request will need screenshots from the running game with the final picture (task, To do 5): take and push them as loop2-play „Show a screenshot to the human” gives, cycle name krainy-na-mapach, and put the links in your report.

## Rules of this computer (binding, for your own subagents too)

- Before every test run and every build check that at least 5 GB of memory is free.
- Tests run in 2 processes (e.g. `node --test --test-concurrency=2`).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python the shared queue script of this computer -- <command>`. Wait for a result in a loop that checks for it, never with one fixed sleep.
- Do not run the full gate (`npm test` with no file) locally: CI on the request is the full run.
- Break code on purpose only together with the test that is to catch it, running that test alone.
- One browser at a time, headless, only with at least 6 GB free. Other sessions work on this computer at the same time (tasks tusze-i-mieso, reguly-bez-skakania, zakladka-mapa-na-telefonie): do not touch their worktrees or processes, and stop only the local game you started yourself.

## Working copies (word for word from the cycle's skill)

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

Your directory for working copies: .runs/author/
