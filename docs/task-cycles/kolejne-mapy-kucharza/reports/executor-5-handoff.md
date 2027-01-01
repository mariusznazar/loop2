# Handoff: executor of slice 5

The user delegated this cycle. Worktree (your root, its own branch): .runs/wt-5
Method: .runs/wt-5/.the-way/task-cycle/change/SKILL.md — your variant: "a slice, or the retry of a slice". Read it whole.
Stage boundary: make this slice only, commit on the branch of this worktree, return. Never push, never merge. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md · Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md (read the passages your *Read* names).
cycle.md and other files of the record are not yours to read.
Your directory for working copies: .runs/executor-5/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/executor-5.md — write the file even where a note says subagents return text: it is the input of task-cycle/remarks_check.py.

## Working copies (copied from the cycle's rules)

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

## Constraints of the person who requested the cycle

- Never run the whole tests/sim or tests/view directory or the whole suite locally; only the test files of this change. No full gate.
- Before any test or build: at least 5 GB of memory and of disk free (wait in a loop, not a fixed sleep), tests in 2 processes. Wait for results with a loop, not a fixed sleep.
- tests/quality and larger batches of tests: in the background through the shared queue `python .runs/heavy/heavy.py -- <command>`.
- Your worktree has no packages: before the first build or test run `python .runs/heavy/heavy.py -- npm ci` in it, in the background, and wait for it.
- Break code on purpose only with the test meant to catch it. One headless browser at a time, at least 6 GB free. A short map measurement goes to GitHub, not to this machine.
- New decisions take numbers from D-1350 to D-1369 only. Commit messages in English.


## Your slice (copied from the plan)

### Slice 5 — „pemikan” and „polewka ziołowa” work in the simulation

- **Goal:** The data hold two dishes. „Pemikan”, identifier `pemmican`, icon `pemmican`, note „pemikan”: 2 „mięso” and 3 „jagoda”, 80 satiety, eaten in 5 minutes; for 480 game minutes satiety falls 75 % slower, the effect of the soup with other numbers, so it works at the camp too. „Polewka ziołowa”, identifier `herbBroth`, icon `herb-broth`, note „polewka”: 2 „zioło” and 1 „grzyb”, 30 satiety, eaten in 5 minutes; for 240 game minutes health comes back five times as fast as by itself: 0.25 a minute in place of 0.05. It is a dish that hastens, as „Grzyby z jagodami” is: `hastens` names beside `natureEnergy` the return of `health`, with 400 % here. It multiplies the base alone; what „Szybkie gojenie” adds comes beside it, unmultiplied. Health comes back as today only while the character is neither chilled nor starved; in a minute of combat it does not and the minutes of the dish stand; at the camp, which has no health, the broth gives its satiety alone. The function that reads how much a dish hastens says for which of the two it is asked, so the broth hastens no nature energy and the mushrooms no health. Both are revealed by the recipe a map gives, as „gulasz” is, and cooked by „Ugotuj” and „Ugotuj w garnku” on a map and at the camp. Only the last dish eaten works. What lets food into a map reads the data, so both enter the maps that ask for a dish and no map of those fed that stands now. It leaves failing, until Slice 9, the lists of things in the tests of `tests/sim`; until Slices 10, 11, 12, 13 and 20 those of `tests/view`; the cases of the pictures of the two icons in `tests/view/icons.test.mjs` until Slice 4 is in; `tests/balance/dishes.test.mjs` until Slice 14; the cases of the saved game that its full document holds every thing until Slice 17; a case that every recipe given by a map has its map until Slice 7, each as far as it fails. No map gives the recipes yet; the words and the walk of To do, 8, 9 and 10, are Slice 8.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/data/item-rows-dishes.ts` · `src/browser/sim/cooking.ts` · `src/browser/sim/body.ts` · `src/browser/sim/run.ts` · `src/browser/sim/camp-minutes.ts` · `tests/sim/dish-effect.test.mjs` · `tests/sim/dishes-data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `tests/sim/mushrooms-with-berries.test.mjs` · `docs/task-cycles/kolejne-mapy-kucharza/task.md:51-58` To do, 7 to 10 · `docs/task-cycles/kolejne-mapy-kucharza/task.md:69-69` Acceptance criteria, the last · `foundations/decisions.md:7873-7896` D-1023 · `foundations/decisions.md:9877-9894` D-1006 · `foundations/decisions.md:5294-5310` D-1028 · `foundations/decisions.md:7489-7508` D-387 · `foundations/decisions.md:11485-11498` D-1290 · `foundations/invariants.md:237-246` content-identifiers · `foundations/invariants.md:227-235` simulation-inputs · `foundations/invariants.md:165-174` map-run-repeatability · `foundations/part_map.md:37-57` simulation · Foundation entries, rows 5-7
- **Model:** same — the rule of the base, the branch, the chill, the combat and the camp meet in four files, and a wrong number shows only in a measurement
- **Risk:** none
- **Checks:** written first, failing: cases in `dish-effect.test.mjs` of health after the broth with and without „Szybkie gojenie”, chilled, starved, in combat and at the end of the 240 minutes, of the fall of satiety after „pemikan” on a map and at the camp, of the broth at the camp, of a dish eaten after either that ends it; before each build or test at least 5 GB of memory and of disk free, waited for in a loop, the tests in 2 processes, never a whole directory of tests; `npm test -- tests/sim/dish-effect.test.mjs`; `npm test -- tests/sim/dishes-data.test.mjs`; `npm test -- tests/sim/mushrooms-with-berries.test.mjs`; `npm test -- tests/sim/body.test.mjs`; `npm test -- tests/sim/camp-cooking.test.mjs`; `npm test -- tests/quality/test_dish_effect_types.py`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, rows 5-7

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — „Las — rozstaje” otwiera chatę, a chata pustkowie; chata daje pemikan, pustkowie polewkę. — D-1351, D-1006
- Settlements to record, row 4 — Pemikan: 2 mięsa i 3 jagody, 80 sytości, sytość spada o 75% wolniej przez 480 minut, także w obozie. — D-1023
- Settlements to record, row 5 — Polewka: 2 zioła i 1 grzyb, 30 sytości, zdrowie wraca pięć razy szybciej przez 240 minut; w obozie sama sytość. — D-1023, D-387

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — 5. D-1006: the two recipes — D-1006
- Foundation entries, row 6 — 6. D-1023: „pemikan” and „polewka ziołowa”; the rejected „polewka ziołowa” of its *Rejected* is the accepted one now — D-1023
- Foundation entries, row 7 — 7. D-387: a working dish hastens the return of health, the base alone — D-387

## Foundation entries of your Read, ranges as they stand now

- D-387: foundations/decisions.md:7525-7545
- D-1006: foundations/decisions.md:9917-9935
- D-1023: foundations/decisions.md:7909-7937
- D-1028: foundations/decisions.md:5294-5311
- D-1290: foundations/decisions.md:11525-11539
