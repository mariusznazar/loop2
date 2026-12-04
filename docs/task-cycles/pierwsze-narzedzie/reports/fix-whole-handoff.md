# Handoff: the fix of the review of the whole change, task pierwsze-narzedzie

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human, and never label an answer as the human's approval. You are a fresh agent on the task's branch; you made none of the slices.

- Worktree: `the task's worktree` — work from its root. Branch `task/pierwsze-narzedzie`.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant: "the fix of a review's findings", and `.the-way/task-cycle/change/fix.md`.
- Findings: `docs/task-cycles/pierwsze-narzedzie/reports/fix-whole-findings.md`. Read it whole. Fix each, or contest it with evidence.
- The fix's range starts at the reviewed head `a7c0ecef45a01fb269c493d27c3b8ced162a03e2`, the head now. The task's base is `f56b65ba595d01ba4d472c4479e0fe13dbf6bb3f`.
- Frozen task: `docs/task-cycles/pierwsze-narzedzie/task.md` (sha256 8e29635210a1200e), read whole. Plan: `docs/task-cycles/pierwsze-narzedzie/plan.md`.
- Evidence kept beside the findings, which you may read: `reports/review-whole-probe-practice.mjs` and `.out`, `reports/review-whole-probe-pockets.mjs` and `.out`, `reports/review-whole-stryker-survivors.txt`, `reports/executor-12-report.md` (sections before its tables, and its tables where needed), `reports/executor-12-probe-hatchet.mjs` and `.out`, `reports/executor-10-report.md` and `reports/executor-10-click-probe.js`, `reports/executor-11-report-2.md`.
- Trust boundary of the task: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`. Operation that cannot be undone: none.
- Report: `docs/task-cycles/pierwsze-narzedzie/reports/fix-whole-report.md`; the report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/fix-whole/`.
- `cycle.md` and the other files of the record directory are not yours to read.
- This computer is low on memory: one check or measurement at a time, never the whole suite (`npm test` with no file). The mutation tool only narrowed, one run at a time.
- The dependencies of the worktree are installed.

## Orchestrator's answers and choices that bind the change

1. The words of wear take the form {n}/{limit} with the unit „użyć” (D-467). The identifier of the item is `stoneHatchet`; the icon is `hatchet`. D-23 records `narrows D-474`. D-311 stays unchanged.
2. Blocking finding 3 (no map run of the measurement of *To do* 14 holds a toporek). The task asks no change of the reference programs of the other maps, no change of a map's numbers where the measurement of D-448 and D-438 loses nothing, and no change of the rule of the balance instrument. Check first whether any take list of the program with the toporek, under the instrument's rule of the stock (D-477), lets it make a toporek in the mode `progression`; where one does, that is the fix of the program *To do* 13 asks, which does not tune a threshold to a result — change it and measure Zbocze and every map again. Where none does, show the evidence, and make beside the measurement of *To do* 14 an informative measurement of every map with a toporek held from the start (`--gear pocket1=stoneHatchet`), with every reference program and the seeds 1-500, changing no number on it; put its tables in your report, with no text of any program, for the description of the request, and say what they show against the tables of slice 12. Split it into groups of maps with `--maps` and run each in the background so that no run passes 30 minutes. No result enters the repository (D-429).
3. Minor findings 11 and 14: fix each as small as it asks, or contest it with evidence; a walk through the running product, where you make one, follows `.claude/skills/loop2-play/SKILL.md`, and you stop the local start and close the browser when it ends.

## Foundation and guidelines

Read whole the foundation entries your fixes touch, by identifier: D-193, D-66, D-23, D-451, D-458, D-380, D-293, D-363, D-425, D-427, D-438, D-448, D-469, D-471, D-477, D-374 (`foundations/decisions.md`), and the invariants `save-version`, `previous-save-programs-reader`, `instrument-game-agreement`, `function-and-file-size`, `content-identifiers` (`foundations/invariants.md`). Read the guideline files of the files you change whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-balance-instrument.md`, `src/browser/AGENTS.md`. Read before the first change. For the measurement, `.claude/skills/loop2-balance/SKILL.md`.

## Checks

Run the focused checks of the files you change, one at a time, and `python -B .the-way/elements/common/foundation_check.py`, which exits 0 at the head. Add a new test file to `testFiles` of `stryker.config.json` where you make one of the simulation. Commit by path.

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
