# Handoff — executor of slice 2, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: 09ae19da7e0afc927c6d3a3820ffa0dbc529172d
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-2-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-2/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 2 — every map names its place, layout, hour and weather

- **Goal:** A new data file, `src/browser/sim/data/landscape-words.ts`, holds the keys, English words, of the twelve kinds (forest keeps `forest`), of the layouts of all 29 maps, one for each map, of the seven times of day and of the eight weathers. In `maps.ts` the data of a map gain four required fields: kind, layout, time, weather. The row of a first map gives all four; the row of a rung must give the last three and cannot give a kind, by its type; the composed rung takes the kind from its opener. Composing checks nothing about them, so a map the balance instrument adds in memory still measures. The table of rows becomes readable by tests. The values are those of the task's tables; the eight maps of project 3 get theirs only where they stand in the data. A new test holds on the rows before composing and on the composed maps: known words, a kind on each first map and on no rung, all three words on each rung, no two maps of one kind with the same time and the same weather, falling snow (light snow, thick snow, blizzard) only at 7 °C or less; each check fails on made-up rows with that one fault. The checks that need the landscapes themselves come with Slices 3 and 4. The quotations of D-464 in the two test files take the new sentence. The results of the balance instrument are identical before and after: run `npm run balance -- progression` in the background on the base and on the result, one run at a time, by `.claude/skills/loop2-balance/SKILL.md`, and compare the results of every map, program and seed. The saved game keeps its shape. Step 2 of the section of `loop2-balance/SKILL.md` that defines a rung (line 381, both copies) says a rung's row gives only the numbers in which it differs and lists the fields: it names the layout, time and weather a rung's row also gives.
- **Change:** `src/browser/sim/data/landscape-words.ts` · `src/browser/sim/data/maps.ts` · `tests/sim/map-landscapes.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/archetype-meeting.test.mjs` · `guidelines/coding-content-data.md` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `tests/sim/data.test.mjs:1-60` the imports and the first case · `tests/sim/data.test.mjs:255-460` the cases of rungs · `.claude/skills/loop2-balance/SKILL.md:24-39` the commands · `.runs/task-cycles/krajobrazy-map/spec.md:28-37` Constraints · `.runs/task-cycles/krajobrazy-map/spec.md:41-52` 1. A map names its place, layout, hour and weather by words · `.runs/task-cycles/krajobrazy-map/spec.md:111-121` 5. Checks of the rows · `.runs/task-cycles/krajobrazy-map/task.md:26-27` To do · `.runs/task-cycles/krajobrazy-map/task.md:41-42` To do · `.runs/task-cycles/krajobrazy-map/task.md:68-120` Questions to settle, question 1, the tables of hours and weathers · `.runs/task-cycles/krajobrazy-map/task.md:122-142` Questions to settle, question 2, the table of the twelve kinds · `foundations/decisions.md:299-324` D-18 · `foundations/decisions.md:6756-6772` D-464 · `foundations/invariants.md:236-246` content-identifiers · `foundations/invariants.md:165-175` map-run-repeatability · `foundations/invariants.md:214-225` simulation-isolation · `foundations/part_map.md:35-52` simulation · Foundation entries, rows 2 and 13
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/map-landscapes.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/archetype-meeting.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/sim/catalog-maps.test.mjs`, the new file written first and failing · the two outputs of the balance instrument, equal · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: no line about these files
- **Depends on:** Foundation entries, rows 2 and 13

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Dwie mapy tego samego rodzaju miejsca nie mają tej samej pory dnia razem z tą samą pogodą; mapy różnych rodzajów mogą. — D-621

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — D-621, two maps of one kind never share the hour together with the weather — D-621
- Foundation entries, row 13 — D-464 — D-464

## Rows of the plan's Foundation entries it names

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 2 | D-621, two maps of one kind never share the hour together with the weather | decision, new | Settlements to record, row 1; spec | Slice 2 |
| 13 | D-464 | decision, changed: a rung's row gives its layout, hour and weather | projected entry of the task, whole; spec | Slice 2 |

## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.
