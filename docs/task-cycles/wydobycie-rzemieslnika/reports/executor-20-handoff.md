# Handoff — executor of slice 20

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 20 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-20/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-20-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **Where the report goes:** into the record of this worktree, `.runs/task-cycles/wydobycie-rzemieslnika/reports/`, never under the main checkout's `.runs/`.
- **Test processes (changes the limit of 2 given at the start):** with at least 10 GB of memory free, a run of many test files goes in 6 processes, `python .runs/heavy/heavy.py --free 10 -- node --test --test-concurrency=6 …`, one such run at a time; with less free it stays at 2. At the first such run watch the memory: if free falls below 4 GB, or a test fails for time or memory, go back to 3 and say so in the report. Wait for a result with a loop that ends as soon as the test does, not with a fixed `sleep 200`, and meanwhile do what does not depend on the result. The set of tests does not change.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 20 — the map „Zbocze — żleb” in the data, and the walk of the whole change

- **Goal:** Names used in every slice: the material „ruda” is `ore`, the tool „kilof” is `pickaxe`, „osełka” is `whetstone`, „Odłup” is `chip`, „Rozłup” is `split`, the skill „Wydobycie” is `extraction`, the maps „Zbocze — żleb” and „Zbocze — żleb II” are `slopeGully` and `slopeGully2`. The map `slopeGully`, „Zbocze — żleb”, stands in the data right after the last order map, `forestWolfTrail2`, and before `forestLair`. Its data stand in the new file `src/browser/sim/data/map-rows-ore.ts`, written literals alone, loaded by `maps.ts` alone, because the fingerprint of the balance instrument relies on that. Starting numbers: opened by Zbocze (`slope`); 5 × 5, entrance drawn, step 8 minutes, 7 °C; ore on 0.5 of the tiles by 15, which does not renew; stick 0.5 by 8, one back each 40 minutes; berry 0.4 by 6, each 50; wolf 0.004 a minute with 240 quiet minutes; a streak of 240 and 8 extracted ore; `keepsOut` ore and pickaxe, while stone, cord and a ready whetstone go in; measured by the craftsman. No stone lies on it. Texts: solving condition: „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 8 rud wydobytych na tej mapie, które postać ma w chwili rozwiązania”; short sentence: „Cztery godziny bez jednej zmiany programu i osiem rud odłupanych ze skały, na której nie ma czym ostrzyć.”; after solving: „Zbocze — żleb rozwiązane”. The landscape is of the kind `slope` with the new layout `slope6`, made of the pictures that exist, with the room of all eight props clear, and a free pair of time of day and weather: not morning and light snow, afternoon and overcast, noon and dense snow, sunset and clear, dusk and fog. `tests/sim/data.test.mjs`, which later slices run, holds the map here: the regions, the order, the openers and the solving conditions; the other tests that write out every map hold it after the tuning, together with the harder rung, so that its numbers are written once. First failing test: the map with its numbers, opener and place in the order. With this map the running product first shows ore, so this slice makes the walk that slices 7, 12, 14, 15, 16, 17, 18 and 19 leave to it, whose requirements are the passages of the task and the spec its *Read* names: the catalogue, the page of the map and the send, for mage and craftsman; the header and the rule panel; ore revealed and what it brings into the picks, Wiedza and Postać; a craftsman’s trip for ore from pick and price to movement, icon, dust, refusals, sharpening by stone and by whetstone, a broken pickaxe and the chest. The walk stands on states made by functions of the game, in both layouts, one headless browser at a time with at least 6 GB of memory free, on 1280 × 720 and on 360 wide with touch. A fault in a file outside *Change* is reported and not repaired here. Tests left failing: `tests/sim/content-identifiers.test.mjs`, `tests/sim/former-names.test.mjs`, `tests/sim/map-run-tiles.test.mjs`, `tests/sim/order-data.test.mjs`, `tests/sim/kept-out-items.test.mjs` until slice 30; `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs`, `tests/view/strip-lines.test.mjs`, `tests/view/map-lines.test.mjs`, `tests/view/maps-scroll.test.mjs` until slice 31; `tests/view/region-strips.test.mjs`, `tests/view/maps-screen.test.mjs`, `tests/view/scene-frost-contrast.test.mjs`, `tests/view/end-window-lines.test.mjs` until slice 32; `tests/view/drawings-list.test.mjs` until slice 23; and `tests/sim/rule-faults-reference.test.mjs`, where it asks a program for each map, until slice 26. From slice 10: a test in `tests/sim/data.test.mjs` (about line 2766) fails on the first map with `extractedHere`; it follows here. From slice 16: a state composed by hand for a walk loaded with the warning „Zapis był uszkodzony” and its cause is unknown; the walk of this slice plays on a save made by the game itself, saves, loads it again and checks that no such warning appears, and names the cause if it does.
- **Change:** `src/browser/sim/data/map-rows-ore.ts` · `src/browser/sim/data/maps.ts` · `src/browser/sim/data/landscape-words.ts` · `src/browser/sim/data/landscape-slope.ts` · `src/browser/sim/data/scene-landscape.ts` · `tests/sim/ore-maps.test.mjs` · `tests/sim/map-landscapes.test.mjs` · `guidelines/coding-content-data.md` · `tests/sim/data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `foundations/decisions.md:6937-6952` D-466 · `foundations/decisions.md:14148-14161` D-314 · `foundations/decisions.md:14768-14779` D-621 · `foundations/decisions.md:14781-14798` D-622 · `src/browser/sim/data/map-rows-orders.ts:1-60` the pattern of such a file · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:39-93` To do, items 1 to 7 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:114-126` Pictures · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:86-127` 5 to 8 · `.claude/skills/loop2-play/SKILL.md` · `foundations/invariants.md:236-245` content-identifiers · `tests/sim/data.test.mjs:113-272` the regions, the order and the openers · `tests/sim/data.test.mjs:498-621` the rungs and the order maps · `tests/sim/data.test.mjs:2589-2618` the solving conditions · Foundation entries, rows 30 and 33
- **Model:** same — data and one layout judged by eye
- **Risk:** none
- **Checks:** `npm test -- tests/sim/ore-maps.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/map-landscapes.test.mjs` · `npm run drawings`, the background of the map · `python -B .the-way/elements/common/foundation_check.py` · the walk of the goal
- **Depends on:** Slices 7, 10, 11, 12, 14, 15, 16, 17, 18 and 19 · Foundation entries, rows 30 and 33

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 30 — D-466 — the maps in the list of the order; the rung’s name goes where the rung is dropped — D-466
- Foundation entries, row 33 — D-622 — eight props in place of seven, each with a place the layouts keep clear — D-622

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-466: foundations/decisions.md:6918-6933
- D-314: foundations/decisions.md:13999-14012
- D-621: foundations/decisions.md:14617-14628
- D-622: foundations/decisions.md:14630-14647
- content-identifiers: foundations/invariants.md:236-245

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
