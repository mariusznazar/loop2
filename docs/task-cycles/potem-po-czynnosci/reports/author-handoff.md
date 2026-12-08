# Handoff — author

The user has delegated the intermediate choices of this task cycle to its orchestrator. You are the one author. Variant of your method: "the whole change as the one author".

- Worktree (work only here, from its root): `the task's worktree`, branch `task/potem-po-czynnosci`, base `f38cb91e8e5c00f40d5262aa69ae13dfecfb385f`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole; read a file it names only when the step or variant that names it comes. The foundation step is yours: read `.the-way/task-cycle/skill/foundation_step.md` whole.
- Stage and boundary: the whole change of the task, its code, tests and foundation entries, committed. You stop before review; you open no request and push nothing.
- Frozen task, read whole: `.runs/task-cycles/potem-po-czynnosci/task.md`. No spec and no plan exist.
- Answers at the start: no trust boundary is touched; the task holds no operation that cannot be undone.
- Directory for working copies: `.runs/author/`.
- Report path: `.runs/task-cycles/potem-po-czynnosci/reports/author-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, save this handoff and the frozen task.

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

## What to read

Foundation entries, each whole (`foundations/decisions.md`, by heading line; `foundations/invariants.md`, by `##` heading):

- D-335 (line 11788) — you rewrite it, by the settlements of the task
- D-334 (line 11732), D-308 (line 10820), D-309 (line 10905), D-336 (line 11821)
- D-20 (line 8633), D-22 (line 5712), D-71 (line 5845), D-118 (line 8079), D-122 (line 8301), D-04 (line 59)
- Invariants: rule-state-from-pick (line 1228), simulation-inputs (226), simulation-isolation (214), minute-span-split (548)

Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/testing.md`. If you change a file of the part `browser-view` (a comment included), also `guidelines/coding-browser-module.md` and `guidelines/styleguide-browser-view.md`.

Code to start from: `src/browser/sim/game.ts` (`ruleSigns`, `nowAndNext`, `nowLine`, `advanceMinutes`), `src/browser/sim/run.ts` (`minuteBeforePick`, `finishMinute`, `pickActivity`, `newMapRun`), `tests/sim/rule-signs.test.mjs` (the tests from line 879 on; several cite sentences of D-335 by a line `decision:`), `src/browser/view/now-lines.ts`, `src/browser/view/now-rows.tsx`.

## Notes that bind you

- The panel of the program (`ruleSigns`, the background `rule-winning`, D-308) stays on the current game minute. Only what „Potem” names changes.
- The task's *To do* 2 lists what falls back to today's behaviour: an attack, a discovery, the character's death or the map's completion between the current minute and the end of the action, the end minute included.
- `nowAndNext` is called while the screen draws (see its callers). Keep an eye on what the forecast costs, and say in your report what you saw.
- The tests must cover each of the task's *To do* 1–4 and the acceptance criterion. For *To do* 1, a case where the forecast differs from the rule that wins now (such as gathering that fills the backpack or changes a count a condition reads) and a case with a random draw; show too that the game state is unchanged.
- Do not run the full `npm test` and no full gate: the final gate is CI's. Run only focused checks, such as `npm test -- <test file>`, and the foundation check `python -B .the-way/elements/common/foundation_check.py`. A fresh worktree needs the dependencies installed as the product's rules give (`npm ci`).
- Commit by path (`git add <file> …`), never `git add -A` or `git commit -a`; commit messages in English, in the form of the repository's log.
