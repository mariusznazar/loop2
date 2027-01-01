# Handoff: executor of slice 7

The user delegated this cycle. Worktree (your root, its own branch): .runs/wt-7
Method: .runs/wt-7/.the-way/task-cycle/change/SKILL.md — your variant: "a slice, or the retry of a slice". Read it whole.
Stage boundary: make this slice only, commit on the branch of this worktree, return. Never push, never merge. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md · Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md (read the passages your *Read* names).
cycle.md and other files of the record are not yours to read.
Your directory for working copies: .runs/executor-7/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/executor-7.md — write the file even where a note says subagents return text: it is the input of task-cycle/remarks_check.py.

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
From earlier slices:
- The report of slice 4, docs/task-cycles/kolejne-mapy-kucharza/reports/executor-4.md, section 'For Slice 7', gives size, first column and bottom line of each new picture (the hut, the wagon and the sitting trader do not stand on the people's foot line). Correct the comment over SCENE_FED accordingly.
- Two comments became too narrow or stale: src/browser/sim/data/scene.ts:323 and src/browser/view/stage-things.ts:2 (names only the wanderers' log). stage-things.ts is added to your Change for that comment.
- The request's author (day advisor on the human's behalf, unconfirmed by the human) chose the trader names 'Handlarz stojący' and 'Handlarz siedzący': check on a 360×740 phone that they fit under the bars; where they do not, show 'Stojący' and 'Siedzący' on the screen.
- The slice in progress beside yours (slice 8) changes the words of the two dishes; you share no file.

## Your slice (copied from the plan)

### Slice 7 — „Zbocze — chata” and „Pustkowie — rozbity wóz” are maps of the game

- **Goal:** Two groups of those fed: `residents`, „mieszkańcy”, icon `residents`, counted 1 mieszkaniec, 2 mieszkańców, 5 mieszkańców, „najedzeni”, „najedzonych mieszkańców”; `traders`, „handlarze”, icon `wanderers`, counted 1 handlarz, 2 handlarzy, 5 handlarzy, „najedzeni”, „najedzonych handlarzy”; both eat what the wanderers eat. The people, in this order: `grandfather` „Dziadek”, `mother` „Matka”, `daughter` „Córka”; `standingTrader` „Handlarz stojący”, `sittingTrader` „Handlarz siedzący”. `SCENE_FED` gets their places, the hut behind the residents with its window lit, and dark when any of them is hungry, and the wagon of one state behind the traders, with the files, sizes and columns the report of Slice 4 gives; the feet of the people stand on `groundLine`, and the whole is judged against a file of the author's private notes. The field `log`, another name of the wanderers' log, goes with its last reader. The two rows follow „Las — rozstaje” in `COOK_ROWS`, so that they stand right after it. `slopeHut`, „Zbocze — chata”: region „Zbocze”, kind `slope`, 5 by 5, −12 °C, 8 minutes a step, the entrance drawn, `night`, `lightSnow`, opened by `forestCrossroads`; `stick` 0.6, 8, 40, `berry` 0.2, 4, 90, `mushroom` 0.6, 8, 40, `herb` 0.3, 5, 60 (density, stock, minutes of renewal); `foodFromChest` „none”; a streak of 120 and those fed for 120; teaches `pemmican`. `wastelandWreck`, „Pustkowie — rozbity wóz”: region „Pustkowie”, kind `wasteland`, 5 by 5, −15 °C, 5 minutes a step, the entrance drawn, `dawn`, `clear`, opened by `slopeHut`; `berry` 0.3, 6, 60 alone; `foodFromChest` „dishesOnly”; a streak of 360 and those fed for 360; teaches `herbBroth`. On both those fed stand on the middle tile, the berry, the mushroom and the herb carry the mark of Slice 6 that keeps a resource off that tile, nobody attacks, there is no rung, and the cook measures them. The three sentences of each are word for word those of To do, 1 and 2. Their layouts `slope13` and `wasteland5` are made of drawings their kinds already have, no new one, keep clear what the skill says, and leave the columns of the hut and of the wagon, the right side, free. The test of the props over those fed (`tests/view/fed-pictures.test.mjs`) reads the mark, since a marked resource never stands there. This slice leaves failing, each as far as it fails: the lists of maps in `tests/sim` until Slice 9; in `tests/view` until Slices 10, 11, 12, 13 and 20, the allowed repeats of `icons.test.mjs` with Slice 20; `tests/balance/craftwork.test.mjs` until Slice 14; the cases of the saved game until Slice 17. The agent walks both maps in both layouts: the scene at the tile of those fed, fed, one hungry and all hungry, with a campfire and with sticks, in the night and at dawn; another tile of each map; the drawing of the map, the page, the lists and the header with the words of the group, as „Do nakarmienia: 3 mieszkańców”; the reward: To do, 1 to 7 and 11.
- **Change:** `src/browser/sim/data/fed-people.ts` · `src/browser/sim/data/scene.ts` · `src/browser/sim/data/map-rows-cook.ts` · `src/browser/sim/data/landscape-slope.ts` · `src/browser/sim/data/landscape-wasteland.ts` · `src/browser/sim/data/landscape-words.ts` · `tests/sim/hut-and-wreck-maps.test.mjs` · `tests/sim/map-landscapes.test.mjs` · `tests/sim/map-recipe.test.mjs` · `tests/view/fed-pictures.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `tests/sim/uprooted-map.test.mjs` · `.claude/skills/loop2-scene-art/SKILL.md:561-681` Landscapes and the stills · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md` · `docs/task-cycles/kolejne-mapy-kucharza/task.md:29-51` To do, 1 to 7 · `docs/task-cycles/kolejne-mapy-kucharza/task.md:59-59` To do, 11 · `docs/task-cycles/kolejne-mapy-kucharza/task.md:67-68` Acceptance criteria, the chest and the draw · `docs/task-cycles/kolejne-mapy-kucharza/task.md:210-213` Out of scope · `foundations/decisions.md:6646-6678` D-136 · `foundations/decisions.md:7009-7026` D-1090 · `foundations/decisions.md:7973-7990` D-1091 · `foundations/decisions.md:15963-15974` D-1097 · `foundations/decisions.md:9877-9894` D-1006 · `foundations/decisions.md:6914-6943` D-466 · `foundations/decisions.md:15693-15704` D-621 · `foundations/decisions.md:15086-15099` D-314 · `foundations/decisions.md:15706-15727` D-622 · `foundations/decisions.md:6990-7007` D-1029 · `foundations/invariants.md:307-317` map-run-tiles · `foundations/invariants.md:237-246` content-identifiers · `foundations/invariants.md:385-394` walk-feasibility · `foundations/glossary.md:454-459` those fed · `foundations/part_map.md:37-57` simulation · Foundation entries, rows 1-5, 8, 9 and 11 · `foundations/decisions.md` D-1351 (the places of both maps in the data; a test of a place quotes it, not D-466)
- **Model:** strongest — two layouts and the place of two large drawings are composed and judged by eye
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/hut-and-wreck-maps.test.mjs`, which holds every number and sentence of both maps written out, the order of the feeding at equal satiety, each of the six dishes let onto the wasteland and the fresh and dried berry, the mushroom, the meat and the carcass kept out, no berry, mushroom or herb on the tile of those fed on the seeds 1 to 200, and the recipe given by the first manual solving alone; before each build or test at least 5 GB of memory and of disk free, waited for in a loop, the tests in 2 processes, never a whole directory of tests; `npm test -- tests/sim/hut-and-wreck-maps.test.mjs`; `npm test -- tests/sim/map-landscapes.test.mjs`; `npm test -- tests/sim/map-recipe.test.mjs`; `npm test -- tests/sim/layout-kept.test.mjs`; `npm test -- tests/sim/fed-map.test.mjs`; `npm test -- tests/view/fed-pictures.test.mjs`; `npm test -- tests/view/scene-fed.test.mjs`; `npm test -- tests/view/scene-landscape.test.mjs`; `git grep -n 'SCENE_FED\.log' -- src tests` finds nothing; one headless browser at a time with at least 6 GB of memory free, closed at the end
- **Depends on:** Slices 2, 3, 4, 5 and 6 · Foundation entries, rows 1-5, 8, 9 and 11

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Chata: troje mieszkańców przez 120 minut, a jagód jest tak mało, że potrzebne są dwie potrawy. — D-1350
- Settlements to record, row 2 — Na „Pustkowie — rozbity wóz” wchodzą gotowe potrawy ze skrzynki, a żadne inne jedzenie. — D-1092, D-136
- Settlements to record, row 3 — „Las — rozstaje” otwiera chatę, a chata pustkowie; chata daje pemikan, pustkowie polewkę. — D-1351, D-1006
- Settlements to record, row 6 — Okno chaty gaśnie, gdy ktokolwiek z mieszkańców jest głodny. — D-1097
- Settlements to record, row 7 — Na polu karmionych nowych map nie rośnie nic do jedzenia ani zioło; stare mapy się nie zmieniają. — D-1090

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. New, D-1350: „Zbocze — chata” asks for three residents fed for 120 minutes, with berries so few that two dishes are needed
- Foundation entries, row 2 — 2. D-1092: the exception of „Pustkowie — rozbity wóz” — D-1092
- Foundation entries, row 3 — 3. D-136: the dishes brought from home where the map lets them in — D-136
- Foundation entries, row 4 — 4. New, D-1351: „Las — rozstaje” opens the hut and the hut the wasteland; the hut gives the recipe of „pemikan”, the wasteland that of „polewka ziołowa”
- Foundation entries, row 5 — 5. D-1006: the two recipes — D-1006
- Foundation entries, row 8 — 8. D-1097: each group has background pictures of its own, and the window of the hut goes dark when any resident is hungry — D-1097
- Foundation entries, row 9 — 9. D-1090: on the tile of those fed of the two new maps grows nothing to eat and no herb; what the draw lays there is lost — D-1090
- Foundation entries, row 11 — 11. D-466: the places of the two maps — D-466

## Foundation entries of your Read, ranges as they stand now

- D-136: foundations/decisions.md:6646-6679
- D-314: foundations/decisions.md:15132-15146
- D-466: foundations/decisions.md:6914-6946
- D-621: foundations/decisions.md:15739-15751
- D-622: foundations/decisions.md:15752-15774
- D-1006: foundations/decisions.md:9917-9935
- D-1029: foundations/decisions.md:6992-7010
- D-1090: foundations/decisions.md:7011-7031
- D-1091: foundations/decisions.md:8013-8031
- D-1097: foundations/decisions.md:16009-16025
- D-1351: foundations/decisions.md:7075-7091
