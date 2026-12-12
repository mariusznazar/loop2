# Handoff — planner (`plan-task`), task `mapy`

You are the planner of a task cycle of the-way. The person who requested this cycle has delegated
intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's,
never the human's approval.

## Where and how

- Worktree: `the worktree of the task` (branch `task/mapy`, base `d88545cf`). Work from its root.
- Method: read `.the-way/task-cycle/plan/SKILL.md` whole and follow it. Read a file it names beside it only when the step that names it comes.
- Stage and boundary: you write `plan.md` and its size report `plan-size.md` in `.runs/task-cycles/mapy/` and return before any slice is made. You write no code and run no test of the product. You return `done`, `done with concerns`, `questions`, `returned` (an open design choice) or `reserved`.
- Frozen task, to read whole: `.runs/task-cycles/mapy/task.md` (the document of the task; its `Project relation:` makes it a plan item; its dependency, task 2, is merged in the base). No spec exists: the orchestrator judged that the task leaves no design choice open (the seven *Questions carried to cycle* are choices of how to make what the task and its *Settlements to record* settle). Where you find a real open choice, return it as `plan-task` gives; where a question of the *Questions carried to cycle* needs an answer to write a slice, answer it in the plan's *Choices* by the smallest reversible reading that fulfils the task and the rules of the styleguide.
- Answers of step 4 of the cycle: trust boundary: **yes** — the part map names, for the part `browser-view`, `assets/sprites/**` (the task adds three PNG files), `src/browser/view/screen-address.ts` (the address of a locked map draws no page; invariant `page-address-fragment`) and `src/browser/view/judging-cache.ts` (the card reads the remembered judging; invariant `judging-cache-reading`): mark each slice whose files include one of them with that *Risk*; irreversible operation: no; reserved choice: none.
- Your directory for working copies: `.runs/planner/`.
- Report path: `.runs/task-cycles/mapy/reports/planner-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). Its **Unread material** and **Searches not found or unclear** sections are required.
- `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read, except `task.md` and the files this handoff names.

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

## Limits on running checks

The product's full gate (`npm test` with no file argument, the CI run, `task-cycle/gate_times.py`) is held back until the day advisor's start signal; no agent of this cycle runs it, and no slice's *Checks* names it. Focused checks (one test file, one invariant test, prettier, eslint, the typecheck, `foundation_check.py`, `check_instructions.py`) and a walk through the running game in a browser (`task-cycle/change/walkthrough.md`, `.claude/skills/loop2-play/SKILL.md`) are not held back.

## What to read (the orchestrator's selection)

- The foundation: the index of the decisions the orchestrator selected, `.runs/task-cycles/mapy/foundation-index.md` (made by `decision_index.py` for the part `browser-view`, the sections of the browser view, its look, maps, team/body/death/resurrection, and by `--decision` for every decision the task's *Decisions in play* names). Open whole each decision the plan's slices change, go against or quote. Read the invariants whose *Part* names `browser-view` or `every` and those the task names (`sprite-file-content`, `sprite-credits`, `loop2-container-sprites`, `design-token-contrast`, `page-address-fragment`, `judging-cache-reading`); the part map `foundations/part_map.md` whole; the glossary entries of the terms the task uses.
- The guidelines, each whole: `AGENTS.md`, `src/browser/AGENTS.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md` (the simulation functions of D-333 and the data of the regions), `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (2619 lines; its section „The screen Mapy” is the one the task rewrites, the rules the task's point 16 lists are the ones it amends). `.claude/skills/loop2-scene-art/SKILL.md` is read only for the slice that adds the three pictures.
- The mockup the task builds on, outside the repository: `the file mapy.html in the author's private notes` (362 lines) and the notes of the agreed look `ustalenia_makiet_interfejsu_loop2.md` beside it. Give each UI slice's *Read* the line ranges of the mockup it needs: an executor that has not read the mockup measures wrongly (the cycle of task 2 learned it). The sample pictures: `a folder of the author's private notes` (`region-las.png`, `region-zbocze.png`, `region-pustkowie.png` are copied into `assets/sprites/` byte for byte; `region-pustkowie-snieg.png` is not used).
- The code the task names: `src/browser/view/maps-screen.tsx`, `map-catalog.tsx`, `map-card.tsx`, `maps-choose-bar.tsx`, `catalog-lines.ts`, `map-lines.ts`, `judging-lines.ts`, `judging-result.tsx`, `screen-address.ts`, `judging-cache.ts`, `src/browser/maps-screen.css`, `src/browser/styles.css`, `src/browser/tokens.css`, `src/browser/sim/data/maps.ts` (`REGIONS`), `src/browser/sim/data/hints.ts` and the tests in `tests/view/` and `tests/invariants/` that touch them.
- A shape to calibrate by, an example and no pattern to copy: the plan of the earlier cycle of task 2, `git show 9c904493:docs/task-cycles/siedziba-i-postac/plan.md` (19 slices and the foundation entries; its two foundation agents and the late slice split taught that a slice's files grow while earlier slices are made, so give a slice a margin below the size limit).

## Notes from the orchestrator's reading of the task

- The task's point 18 and *Decisions in play* make the plan's *Foundation entries* large: the entries listed under „Wpisy rzutowane, które zadanie realizuje i zapisuje” are written whole, those under „realizuje w części” only in the part this change makes true, and rows 1–18 of *Settlements to record* each go to the place the table names. Group them so that no agent writes more than it can hold, and give every row an owner.
- A foundation entry's text must keep the sentences that task 2's cycle wrote into D-217, D-287, D-39, D-282 (point 18, point 19, and the sub-item of point 18); the entries are in the base's `foundations/decisions.md`, read them there, not from the task's quotations, which are the definition's wording.
- Point 14 puts three PNG files into `assets/sprites/` with entries in `tests/view/icons.test.mjs` and `README.md` (invariants `sprite-credits`, `loop2-container-sprites`, `sprite-file-content`); point 16–17 name the styleguide and the coding example, which are written through the project skills `the-way-maintain-styleguide` and `the-way-maintain-coding-guidelines` (read as files by the executor of the slice, `.claude/skills/the-way-maintain-styleguide/SKILL.md`; the agent types of the cycle have no skill tool).
- The tests that cite a changed decision by a `decision:` line break when the foundation step rewrites the entry (the foundation check `foundation_check.py` lists the broken quotations); the plan gives each such test an owner.
- Several statements of the task are checked in a real browser at 1280 × 720 and 360 × 740 (the sticky card with its own scroll, the strip scroll with arrows and drag, the vertical places after „← Mapy”, the counter „jeszcze {n} →”); the slice that makes each says so in its *Goal*, as `task-cycle/plan/SKILL.md` requires for a walk.
