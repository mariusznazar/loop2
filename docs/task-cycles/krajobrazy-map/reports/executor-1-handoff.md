# Handoff — executor of slice 1, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: 76d4af514d9608a595bb75d8cddf86b1b2217f37
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-1-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-1/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 1 — the quotations of the sentences about the forest follow the new entries

- **Goal:** The foundation already holds the new sentences of D-320 (Foundation entries, row 8) and D-551 (Foundation entries, row 17): the badge stands never straight on the picture of the landscape, and the still picture is that of the landscape of the map's kind of place. The comment lines `decision:` in these three test files that quote the old first sentences quote the new ones, and each test's own words about the forest that the entry no longer holds are reworded. No check of a test changes. Quotations of other changed sentences stay in the files the later slices change.
- **Change:** `tests/view/scene-badge-words.test.mjs` · `tests/view/world-look.test.mjs` · `tests/view/world-area.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `foundations/decisions.md:13814-13853` D-320 · `foundations/decisions.md:14072-14090` D-551 · Foundation entries, rows 8 and 17
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-badge-words.test.mjs` · `npm test -- tests/view/world-look.test.mjs` · `npm test -- tests/view/world-area.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: no line about these three files; the quotations it still names elsewhere are those Slices 2, 3, 8, 11 and 13 mend
- **Depends on:** Foundation entries, rows 8 and 17

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — D-320, and the *violates* example of D-365 — D-320
- Foundation entries, row 17 — D-551 — D-551

## Rows of the plan's Foundation entries it names

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 8 | D-320, and the *violates* example of D-365 | decisions, changed: the landscape in place of the forest | the task's *Decisions in play*; spec | Slice 1 |
| 17 | D-551 | decision, changed: the still of the map's kind | projected entry of the task; spec | Slices 1, 7, 8, 22, 26 |

## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.
