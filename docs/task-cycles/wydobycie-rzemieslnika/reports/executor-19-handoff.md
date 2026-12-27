# Handoff — executor of slice 19

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 19 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-19/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-19-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **Test processes (changes the limit of 2 given at the start):** with at least 10 GB of memory free, a run of many test files goes in 6 processes, `python .runs/heavy/heavy.py --free 10 -- node --test --test-concurrency=6 …`, one such run at a time; with less free it stays at 2. At the first such run watch the memory: if free falls below 4 GB, or a test fails for time or memory, go back to 3 and say so in the report. Wait for a result with a loop that ends as soon as the test does, not with a fixed `sleep 200`, and meanwhile do what does not depend on the result. The set of tests does not change.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 19 — the picks, the tree on Postać and Wiedza, and the words of the two tools

- **Goal:** The pick of an action offers „Odłup” and „Rozłup” in „Zbieranie”, right after „Obchód”, with ore as the one target; „Zbierz” and „Obchód” do not offer ore; „Idź” and „Tu leży mniej niż” do. The mage sees both greyed with „robi to rzemieślnik”; the craftsman sees „Rozłup” with „gałąź niewykupiona” until he buys „Rozłupanie”; the reasons of the refusals stand at the rule as the simulation gives them. The table of kinds that name a resource in `rule-sentence.ts` takes both. First failing test: the targets of „Odłup” and of „Zbierz” in the pick. Ore lies on no map yet, so slice 20 makes the walk (task, To do, item 2). The same slice holds the other words of the character’s screens: the tests hold the tree „Wydobycie” with its five branches and the next rank „teraz 70 % → po kupnie 75 %”, 15 min → 13 min, 10 użyć → 8 użyć, 1 szt. → 2 szt., „Rozłupanie” with its price alone, and the pickaxe and the whetstone among what „Wytwarzanie narzędzi” grows. The chest in Siedziba reads „Osełka — {n}/{limit} użyć” and „Kilof — {n}/{limit} użyć”, the backpack in a map run the count of whetstones alone, by today’s functions. `character-skills.ts` changes only where a text does not come from the data. The tree and the whetstone show only once a map lays ore, so slice 20 makes the walk (task, To do, items 4 and 5). From slice 8: three cases of `tests/view/program-editor.test.mjs` fail since the actions were declared (lists of every action and of the pick's groups; „Ruda” is no cell of „Zbierz”); this slice makes them pass.
- **Change:** `src/browser/view/rule-sentence.ts` · `src/browser/view/rule-picks.ts` · `tests/view/rule-picks.test.mjs` · `tests/view/archetype-picks.test.mjs` · `tests/view/extraction-pick.test.mjs` · `src/browser/view/character-skills.ts` · `src/browser/view/chest-lines.ts` · `tests/view/character-skills.test.mjs` · `tests/view/extraction-tree.test.mjs` · `tests/view/program-editor.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/testing.md` · `foundations/decisions.md:11935-11976` D-290 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:40-43` To do, item 2 · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:40-47` 1. How the data mark a material as taken by extraction alone · `tests/view/rule-pick-view.test.mjs:1-60` how the tests draw the pick · `foundations/decisions.md:15601-15654` D-467 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:63-63` To do, item 4, the next rank · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:68-68` To do, item 5, where it lies · `tests/view/character-skills.test.mjs:1-120` how the tests draw the trees · Foundation entries, rows 26 and 27
- **Model:** same — raised by the orchestrator at the plan's review: its reading stands near the size limit and it shapes data or saved state that later slices build on
- **Risk:** none
- **Checks:** `npm test -- tests/view/rule-picks.test.mjs` · `npm test -- tests/view/archetype-picks.test.mjs` · `npm test -- tests/view/extraction-pick.test.mjs` · `npm test -- tests/view/rule-pick-view.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/character-skills.test.mjs` · `npm test -- tests/view/extraction-tree.test.mjs` · `npm test -- tests/view/knowledge-trees.test.mjs` · `npm test -- tests/view/chest-pieces.test.mjs`
- **Depends on:** Slices 4, 6, 8, 9 and 14 · Foundation entries, rows 26 and 27

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 26 — D-467 — where the player reads the wear of the pickaxe and of the whetstone — D-467
- Foundation entries, row 27 — D-290 — the group and place of the two actions — D-290

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-290: foundations/decisions.md:11847-11872
- D-467: foundations/decisions.md:15480-15499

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
- **Where the report goes:** into the record of this worktree, `.runs/task-cycles/wydobycie-rzemieslnika/reports/`, never under the main checkout's `.runs/`.
