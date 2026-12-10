# Handoff — the one author

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator tells you is that person's approval.

## Stage

You make **the whole change as the one author** (its code, tests, skill files and foundation step), by the method `.the-way/task-cycle/change/SKILL.md` of this worktree. Read it, and a file it names only when the step that names it comes. You return before review.

- Worktree (work from its root, never in the main checkout): `the task's worktree`
- Branch: `task/wprawa-za-mape-dla-postaci`, base commit `432adf8d`; no spec, no plan, no slices.
- Frozen task (read it whole): `docs/task-cycles/wprawa-za-mape-dla-postaci/task.md`
- Your report: `docs/task-cycles/wprawa-za-mape-dla-postaci/reports/author-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it even if a rule of your harness says subagents return findings as text.
- Your directory for working copies: `.runs/author/`
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, apart from this handoff and the frozen task.

## Working copies (word for word)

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

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (and `src/browser/sim/previous-programs.ts`, the reader of the previous save, if the change of the save's shape reaches it). The review checks crafted saved game states there.
- Irreversible operation: yes — the raised version of the save's shape discards saved games after the merge deploys (D-206), as the definition accepts. Your change only prepares it; run no deploy and no command against the test server.
- Open design choice: none. How the character and the map run carry the maps is yours to choose and to name in your report. If you meet an open design choice or a reserved choice, return as your method gives.
- Base: no test fails before the change (the CI run on the same tree of files succeeded).

## Gate and heavy runs

- Do **not** run the product's gate (`npm test`) — neither whole nor "to see". Run focused tests, type checks and linters for what you touch. A fresh worktree needs `npm ci`; the quality environment `.runs/quality-venv` is needed only for the Python/shell checks.
- Do not start a full `progression` measurement of the balance instrument. This change alters none of what `AGENTS.md` lists as needing one; check *To do* 7 with focused tests and small measurements. If you find that only a full measurement can settle it, say so in the report.

## Foundation

Do the foundation step with your code: read `.the-way/task-cycle/skill/foundation_step.md` whole and follow it. The task is a plan member whose plan item assigns four projected entries: the two "(new)" decisions, D-347 and the invariant `solved-map-manual-run`; and two rows of *Settlements to record*. Its *Decisions in play* says which older decisions the new ones take sentences from.

The approved definition is `the approved project definition in the author's notes` (read only these): section "Touched parts and decisions" (lines 102–132) and in "Projected foundation changes" the entries "(new) — Whose first completion of a map pays practice?" (lines 157–173), "(new) — On which maps may a character run an earning loop?" (lines 174–190), "D-347" (lines 376–394, its *Rationale* and *Rejected* go in whole) and "solved-map-manual-run" (lines 431–442). The task asks that the invariant be written with `Method: test`, with tests that cite it checking its new sentence. The definition is a private note: do not copy its path or title into any tracked file.

## What to read

- Decisions, each whole: D-134, D-149, D-189, D-190, D-194, D-201, D-206, D-214, D-215, D-239, D-243, D-323, D-326, D-329, D-347, D-382, D-401. Select any further one you need through the index: `python -B .the-way/elements/common/decision_index.py --output .runs/author/index.md --sections`, then `--section "<heading>"`.
- Invariants: `solved-map-manual-run`, `instrument-game-agreement`, `loop-practice-payment`, `resurrection-renewal`, `save-version`, `loop-run-knowledge`, `death-settled-once`, `previous-save-programs-reader`, `catch-up-state`, `map-run-repeatability`, `balance-instrument-repeatability`, `copy-save`.
- Environment fact: `playwright-cli-console-messages` (D-347 rests on it).
- Glossary: "solved map", "generation number".
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-balance-instrument.md`. Also `src/browser/AGENTS.md`.
- Skills the task changes: `.claude/skills/loop2-play/SKILL.md` (*To do* 8 and 9); for the instrument, `.claude/skills/loop2-balance/SKILL.md`.

## The check in the browser

The change touches the user interface: check it in the running game as your method and `.claude/skills/loop2-play/SKILL.md` give, following the new rule of D-347 that this task writes into that skill (*To do* 9): save the whole console and chronicle under `.runs/checks/` before you delete the console files.

## Report

Besides what your method asks, give for each foundation entry its meaning in one English and one Polish sentence and its mark (`row <n>`, `projected`, `the cycle's`), as the foundation step gives. Keep the sections **Unread material** and **Searches not found or unclear** (`none` where nothing).
