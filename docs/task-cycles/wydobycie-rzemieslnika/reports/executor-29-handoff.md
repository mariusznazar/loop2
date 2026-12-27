# Handoff — executor of slice 29

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 29 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-29/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-29-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **Where you edit:** only files under ``. An absolute path that begins `src` or `.../tests` is the main checkout and is never written.
- **Where the report goes:** into the record of this worktree, `.runs/task-cycles/wydobycie-rzemieslnika/reports/`, never under the main checkout's `.runs/`.
- **Test processes (changes the limit of 2 given at the start):** with at least 10 GB of memory free, a run of many test files goes in 6 processes, `python .runs/heavy/heavy.py --free 10 -- node --test --test-concurrency=6 …`, one such run at a time; with less free it stays at 2. At the first such run watch the memory: if free falls below 4 GB, or a test fails for time or memory, go back to 3 and say so in the report. Wait for a result with a loop that ends as soon as the test does, not with a fixed `sleep 200`, and meanwhile do what does not depend on the result. The set of tests does not change.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 29 — the rung „Zbocze — żleb II”, its program and its tuning

- **Goal:** The rung `slopeGully2`, „Zbocze — żleb II”, opened by „Zbocze — żleb”, stands right after it: 7 °C, 9 ore, every other number, the list of what does not go in and `measuredBy` from its opener, the texts of the opener with the number 9 („dziewięć rud”, „Zbocze — żleb II rozwiązane”), the new layout `slope7` made of present pictures with the eight places clear, and a pair of time and weather of the kind `slope` still free. Its reference program is the one of the opener with a whetstone taken from the chest, whose ore the instrument brings from „Zbocze — żleb”. It is tuned by the script and the comparisons of slice 27 (The script is `.runs/task-cycles/wydobycie-rzemieslnika/trial/compare.mjs`, the results `.runs/task-cycles/wydobycie-rzemieslnika/trial/results.md`), with its own: the best stock of stones does not win over two whetstones brought nor over one with two stones; one alone need not suffice; and with 3 stones a whetstone made there wins, while one made there with no stone loses to the best stock of stones. The rung is harder than its opener (D-448). When the tuning drags on, the rung is dropped without asking: this slice then leaves no code of it, the results say what was tried and why it fell, slices 30, 31 and 32 hold „Zbocze — żleb” alone, and the goal of maps in the plan is met by the gully with the pit of task 15. The human’s rules for heavy work hold: every run goes through `python .runs/heavy/heavy.py -- <command>`, in the background, with at least 5 GB of memory free and at most 2 worker processes; no full gate. The seeds are split into independent groups run in parallel, at most 2 processes at once, and the script is first checked on a few runs. Tests left failing where the rung stands: `tests/sim/content-identifiers.test.mjs`, `tests/sim/former-names.test.mjs`, `tests/sim/data.test.mjs`, `tests/sim/map-run-tiles.test.mjs`, `tests/sim/order-data.test.mjs`, `tests/sim/kept-out-items.test.mjs` until slice 30; `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs`, `tests/view/strip-lines.test.mjs`, `tests/view/map-lines.test.mjs`, `tests/view/maps-scroll.test.mjs` until slice 31; `tests/view/region-strips.test.mjs`, `tests/view/maps-screen.test.mjs`, `tests/view/scene-frost-contrast.test.mjs`, `tests/view/end-window-lines.test.mjs`, `tests/view/drawings-list.test.mjs` until slice 32. The map is opened once in the built game, its page and its scene, in both layouts, one headless browser at a time with at least 6 GB of memory free.
- **Change:** `src/browser/sim/data/map-rows-ore.ts` · `src/browser/sim/data/maps.ts` · `src/browser/sim/data/landscape-words.ts` · `src/browser/sim/data/landscape-slope.ts` · `src/browser/sim/data/scene-landscape.ts` · `tests/sim/reference-programs.mjs` · `balance/program-needs.mjs` · `tests/sim/ore-maps.test.mjs` · `.runs/task-cycles/wydobycie-rzemieslnika/trial/compare.mjs` · `.runs/task-cycles/wydobycie-rzemieslnika/trial/results.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `guidelines/coding-balance-instrument.md` · `foundations/part_map.md:133-143` balance-tools · `foundations/decisions.md:6905-6920` D-464 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:74-95` To do, item 7 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:97-97` To do, item 8, Programy wzorcowe · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:104-107` To do, item 11 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:128-134` Acceptance criteria, the comparisons · `.claude/skills/loop2-scene-art/SKILL.md:528-640` Landscapes, light and weather · `.claude/skills/loop2-balance/SKILL.md:530-594` Adding a rung of the ladder and checking it · `.claude/skills/loop2-play/SKILL.md:31-256` Start the game, Operate the game with Playwright CLI, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · Foundation entries, rows 30 and 33
- **Model:** strongest — as slice 27
- **Risk:** none
- **Checks:** `npm test -- tests/sim/ore-maps.test.mjs` · `npm test -- tests/sim/map-landscapes.test.mjs` · the comparisons · `npm run --silent balance -- progression --maps slopeGully,slopeGully2 --tuning-seeds 1-100 --jobs 2 --saved .runs/pomiary/saved`
- **Depends on:** Slice 28 · Foundation entries, rows 30 and 33

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 30 — D-466 — the maps in the list of the order; the rung’s name goes where the rung is dropped — D-466
- Foundation entries, row 33 — D-622 — eight props in place of seven, each with a place the layouts keep clear — D-622

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-448: foundations/decisions.md:6850-6869
- D-464: foundations/decisions.md:6886-6901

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
