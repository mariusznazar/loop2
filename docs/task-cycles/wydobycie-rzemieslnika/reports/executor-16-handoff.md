# Handoff — executor of slice 16

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 16 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-16/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-16-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 16 — the prices of „Odłup”, „Rozłup” and „Naostrz”

- **Goal:** The price beside an action tells: „Odłup — ruda” the uses it takes from the pickaxe, 10 and less with „Lekka ręka”, in a map run by the ranks of its character, in the words „{n} użyć kilofa” as „Skrzesaj” reads „1 użycie krzesiwa”; „Rozłup — ruda” one pickaxe; „Naostrz — Kilof” one stone, never the whetstone; the bare verb no price. The price of `actionPrice` can carry a number of uses beside the tool, 1 for the flint as today. First failing test: the price of „Odłup — ruda” with two ranks of „Lekka ręka” is 6 uses. The price of „Naostrz — Kilof” is shown from this slice on and is walked here, in both layouts, one headless browser at a time with at least 6 GB of memory free; the two others are walked by slice 20 (spec, decision 8, the price).
- **Change:** `src/browser/sim/program.ts` · `src/browser/view/item-target-pick.ts` · `src/browser/view/program-editor.ts` · `src/browser/view/knowledge-card-facts.ts` · `src/browser/sim/data/items.ts` · `tests/view/extraction-price.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/testing.md` · `foundations/decisions.md:12293-12314` D-363 · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:126-126` 8. The price · `src/browser/sim/program.ts:157-262` actionPrice · `tests/view/flint-price.test.mjs` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-content-data.md` · `.claude/skills/loop2-play/SKILL.md:31-256` Start the game, Operate the game with Playwright CLI, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · Foundation entries, row 28
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/extraction-price.test.mjs` · `npm test -- tests/view/flint-price.test.mjs` · `npm test -- tests/sim/action-targets.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 11 and 14 · Foundation entries, row 28

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 28 — D-363 — the prices of the two actions and of „Naostrz — Kilof” — D-363

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-363: foundations/decisions.md:12168-12191

Ranges of code and test files are as of the base commit; earlier slices may have moved them, so find a passage by the name the section gives.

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

## Rules of the human for this cycle

- Never remove `node_modules`, or any directory you did not make; never touch `.runs/worktrees/martwa-strefa-proba` or `.runs/worktrees/pakowanie-proba`.
- Before any test or build, at least 5 GB of memory must be free; at most 2 test processes at once; `tests/quality`, `npm ci` and larger test batches always in the background through `python .runs/heavy/heavy.py -- <command>`; no full gate locally.
- Do not read `cycle.md` or other agents' files in the record directory, save those this handoff names.
- Heavy runs of the balance instrument and of the cycle's trial script count as test batches: run them through the same queue, in the background, at most 2 worker processes at once per run.
- One browser at a time, headless, only with at least 6 GB of memory free.
