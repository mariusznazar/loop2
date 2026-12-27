# Handoff — the one author

You work for the person who requested this task cycle; they delegated intermediate choices to the cycle. Never label an answer as their approval.

- Worktree (your root, run everything from it): `the task's worktree`, branch `task/znak-na-mapie`, base `0e9d3ced`. `.the-way` is populated at the pinned commit. Do not `cd` into the main checkout `the main checkout of the repository`; you only read from its `.runs/` as named below.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". Foundation step: `.the-way/task-cycle/skill/foundation_step.md` (read it whole).
- Frozen task: `.runs/task-cycles/znak-na-mapie/task.md` — read it whole. No spec, no plan.
- Your working-copy directory: `.runs/author/`. Report: `.runs/task-cycles/znak-na-mapie/reports/author-report.md`. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it even though it is a report file.
- Other files of `.runs/task-cycles/znak-na-mapie/` (cycle.md, other handoffs and reports) are not yours to read.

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

## Answers at the start

- Trust boundary: yes — `assets/icons/**`, `assets/sprites/**`, `assets/sprite-variants/**` take in files from outside.
- Irreversible operation: no.

## Read

- Foundation entries (open by identifier, `foundations/decisions.md` is large — do not read it whole; `python -B .the-way/elements/common/decision_index.py --output .runs/author/index.md --part browser-view --sections` and `--decision ID` as "Reading the foundation" in `.the-way/elements/common/way_of_working.md` gives): D-27, D-43, D-134, D-149, D-272, D-327, D-328, D-331, D-396, D-415, D-541, D-601, D-720.
- Invariants in `foundations/invariants.md`: icon-credits, icon-file-content, loop2-container-icons, sprite-file-content, sprite-credits, scene-picture-coverage, loop2-container-sprites, browser-view-token-values, browser-view-focus-outline, design-token-contrast, design-token-sources, function-and-file-size, browser-view-framework. `foundations/part_map.md`: browser-view (and simulation if you touch `src/browser/sim/`).
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (large: read it whole in parts; its example of the order of work is an example); `guidelines/coding-content-data.md` if you change game data; `guidelines/coding-simulation-module.md` if you change another module of simulation. Also `src/browser/AGENTS.md`, `.claude/skills/loop2-play/SKILL.md` before running the game, `.claude/skills/loop2-scene-art/SKILL.md` before touching pictures or a movement.

## Material outside the worktree (read only; copy what you need)

- Ready icons: `.runs/project-refinement/znak-postaci/ikony/` — `edge-crack.svg`, `pickaxe.svg`, `whetstone.svg`, `split-rock.svg`. `somebody-pixels.svg` was not chosen.
- The bust icon `character` (Delapouite, game-icons.net): a downloaded source stands at `.runs/project-refinement/znak-postaci/icons/character.svg`; bring it to the form of the repository's other icon files (see how they differ from their sources in `src/browser/view/credits.ts`).
- Mockup of the badge and the edge pill: `.../znak-postaci/mock.mjs` (version A and class `.edge.a`), pictures `sylwetka-do-wyboru.png`, `kilof-uderzenie.png` in the same directory.
- Decisions list behind question 7: `.runs/decisions-list/zadanie_loop2_znak_ze_ktos_czeka_na_mapie.md`.

## Foundation step

Write the four rows of the task's *Settlements to record* (sentences of D-331, D-327, D-272, D-328, D-27, and the invariant `icon-credits`, which follows D-27) and the environment facts the invariant needs for the added and removed icon files (game-icons title pages). Entries are written through the element skills' `SKILL.md` files as `foundation_step.md` gives.

## This machine (binding, from the person who requested the cycle)

- Before every test run or build, check that at least 5 GB of memory is free (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB`). Run tests in 6 processes when at least 10 GB is free (queue with `--free 10`), otherwise in 2.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py [--free GB] -- <command>`. Wait for a result with a loop that checks for it, not a fixed `sleep`.
- Do not run the full gate (`npm test`) locally; CI on the pull request runs it. Run focused tests for what you change.
- A browser: one at a time, only with at least 6 GB free, headless (no window).

## Questions

Do not contact anyone yourself. A question goes back to the orchestrator as your method gives; continue the rest of the work that does not depend on it.
