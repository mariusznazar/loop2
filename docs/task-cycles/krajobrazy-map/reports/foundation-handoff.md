# Handoff — agent of the plan's Foundation entries, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your stage: the foundation step of the plan. Read `.the-way/task-cycle/skill/foundation_step.md` whole and follow it; your method for commits, checks and report is `.the-way/task-cycle/change/SKILL.md`, read whole (no row of its table of variants applies to you; this handoff names your stage). Read an element's `SKILL.md` when you write its entry. You write the entries of rows 1 to 18 of the plan's *Foundation entries* (below); rows 19 to 22 are written later by their slices.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map; slice 1's base and your start 62c32fa55eb12be04087dfd74cec1854e74ebec9)
- Frozen task, read its *To do*, *Questions to settle*, *Context*, *Decisions in play* (the projected wordings) and *Settlements to record*: `.runs/task-cycles/krajobrazy-map/task.md`
- Reviewed spec, read whole: `.runs/task-cycles/krajobrazy-map/spec.md` (its *Foundation entries* section names the entries)
- Plan: `.runs/task-cycles/krajobrazy-map/plan.md`, the section *Foundation entries* (copied below)
- Your report: `.runs/task-cycles/krajobrazy-map/reports/foundation-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/foundation/`
- Other files of the record directory are not yours to read.
- New decisions are numbered from D-620 up (D-620, D-621, D-622 as the plan gives them).
- Commit on the task branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository's commits. Do not push.
- The base lacks the tests two invariants of the unmerged drawings branch name: run the foundation check with `--skip-test-citations` and say in the report which quotation lines of tests it names (slices mend them).
- Word "Mariusz confirmed": the task's table of hours and weathers is confirmed by the requester from memory (the day's advisor, 2026-12-23), after the task document was written; and the advisor added that a later task places seven resources, so every layout leaves room for seven places (at most six things on a map at once), with an exception where seven do not fit, as the spec holds.

## Rows of the plan's Foundation entries

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 1 | D-620, what gives the scene its light and its weather | decision, new | projected entry of the task, whole; spec | Slices 11, 12, 13, 14, 22, 26 |
| 2 | D-621, two maps of one kind never share the hour together with the weather | decision, new | Settlements to record, row 1; spec | Slice 2 |
| 3 | D-622, how a landscape stands in the data and what a layout keeps clear | decision, new | spec | Slices 3, 4, 10, 16, 17, 18, 19, 20, 22 |
| 4 | D-314 | decision, changed | projected entry of the task, whole | Slices 3, 10, 16, 17, 18, 19, 20, 22 |
| 5 | D-315 | decision, changed: relation to D-620, *Verification* and *Rationale* | projected entry of the task; spec | Slices 5, 11, 22 |
| 6 | D-316 | decision, changed: the paragraph on the tint goes | the task's *Decisions in play*; spec | Slice 13 |
| 7 | D-317 | decision, changed: weather, and „such as the light” | projected entry of the task, in part; spec | Slices 12, 26 |
| 8 | D-320, and the *violates* example of D-365 | decisions, changed: the landscape in place of the forest | the task's *Decisions in play*; spec | Slice 1 |
| 9 | D-322 | decision, changed: out of the landscape, above the light, the gold of the light | projected entry of the task, in part; spec | Slices 6, 14, 22, 23, 26 |
| 10 | D-132, D-349 | decisions, changed: D-132 in *Verification* and *Rationale* alone, D-349 by the weather | the task's *Decisions in play*; spec | Slice 5 |
| 11 | D-372 | decision, changed: from two pixels, over the light | the task's *Decisions in play*; spec | Slices 15, 22, 23 |
| 12 | D-271 | decision, changed: the landscapes are the game's own drawings; weather drawn without a file | projected entry of the task, in part; spec | Slices 10, 16, 17, 18, 19, 20, 22, 24 |
| 13 | D-464 | decision, changed: a rung's row gives its layout, hour and weather | projected entry of the task, whole; spec | Slice 2 |
| 14 | D-553 | decision, changed: weather, and the words of the data | Settlements to record, row 2; the task's *Decisions in play*; spec | Slices 11, 14, 22 |
| 15 | D-415 | decision, changed: weather and the eleven landscapes | projected entry of the task, in part; spec | Slices 10, 16, 17, 18, 19, 20, 22, 23, 24 |
| 16 | D-550 | decision, changed in *Verification*: a common set and one for each kind | the task's *Decisions in play*; spec | Slice 7 |
| 17 | D-551 | decision, changed: the still of the map's kind | projected entry of the task; spec | Slices 1, 7, 8, 22, 26 |
| 18 | D-552 | decision, changed: twelve stills, and the exception for maps that are not the first of their kind | the task's *Decisions in play*; spec | Slices 7, 8 |
| 19 | Part map, `build-tools`: the script of the still pictures and its test | part map, changed | spec | written in Slice 9, with the files it names; other new files stand under patterns the map holds |
| 20 | Styleguide: what each of the twelve kinds shows and on what ground | guideline | Settlements to record, row 3 | written in Slice 22 |
| 21 | Styleguide: night readable on a phone, checked on a screenshot | guideline | Settlements to record, row 4 | written in Slice 22 |
| 22 | Styleguide: falling snow only at 7 °C or less | guideline | Settlements to record, row 5 | written in Slice 22 |

The first eighteen are written before Slice 1. From then on the check of the foundation reports the quotations of sentences the entries lose: of D-320 and D-551 in three test files until Slice 1, of D-464 until Slice 2, of D-314 until Slice 3, of D-551 and D-552 in `tests/view/scene-view.test.mjs` and `tests/view/end-window-game.test.mjs` until Slice 8, of D-553 until Slice 11, of the tint of D-316 until Slice 13 and in `tests/view/scene-host.test.mjs` until Slice 14. A quotation of another reworded sentence that the first run of the check names goes to the slice that changes its file, by an edit of this plan. No invariant is new or changes its sentence. The foundation check runs with `--skip-test-citations` while the base lacks the tests that two invariants of the branch of the drawings page name; after that branch is in the base, without it. Files of that branch that the base lacks — `drawing-unit.ts` in Slices 12, 13 and 25, the page and its tests in Slice 25 — count as nothing in the size report; the orchestrator runs the size script again once the branch is in the base.

## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.
