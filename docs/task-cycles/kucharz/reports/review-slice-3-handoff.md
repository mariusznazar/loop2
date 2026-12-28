# Handoff — review of Slice 3, a trust boundary (stage `review-slice-3`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you. Method: `.the-way/task-cycle/review/SKILL.md` (review of a planned slice, slice number 3). You change nothing.

Range: 2175a309..198624f2. The slice's trust boundary: new files under `assets/sprites/**` (check the PNGs as files from outside would be checked: format, size, content, and that the invariant sprite-file-content holds). Executor's report: `docs/task-cycles/kucharz/reports/slice-3-report.md`. The drawings were made ahead of the plan by another agent; its report is `reports/drawing-report.md` (read it). The part map was edited by hand: judge it against the method of the element (the `SKILL.md` of `update-part-map` under `.the-way`).

Report path: `docs/task-cycles/kucharz/reports/review-slice-3-report.md`; your directory for working copies `.runs/review-slice-3/`. Below is the section of the plan the executor got, with the same reading.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 3 — the cook's drawings come into the branch

- **Goal:** The finished drawings of the cook, their materials, the script that joins them, its test and the
  lantern held in the hand stand in the branch, taken with `git cherry-pick` from the local branch
  `task/kucharz-drawings`: every commit of `git log e3bcef95..task/kucharz-drawings` but the one of the
  breastplate and the iron pickaxe, which stays there. Nothing is drawn anew and no finished file is edited
  by hand. After the cherry-pick run `node scripts/cook-sprites.mjs`, handle any obsolete output it reports
  for removal and commit all its output; a run changes nothing where the materials and the files agree. No
  file of the breastplate or the iron pickaxe is in the branch afterwards, and neither `parts.json` nor the
  test names one. What the commits do not hold is added here: the part build-tools of
  the part map names the script's work and `tests/cook-sprites.test.mjs`; `README.md` names the new files
  in point 2 of its list on the graphics and the script in its steps; the table of
  `guidelines/coding-node-script.md` holds `scripts/cook-sprites.mjs`; the list of integration tests in
  `guidelines/testing.md` holds the test; `PACK_OF_SPRITE` in `tests/view/icons.test.mjs` holds the new
  sprites as the game's own drawings. Where the branch has no commits yet, stop and return. The game shows
  nothing of it yet; Slice 7 walks the figure and Slice 23 the lantern in the hand.
- **Change:** `assets/sprites/cook-*.png` · `assets/sprites/held-lantern.png` · `assets/sprite-sources/cook/*` · `scripts/cook-sprites.mjs` · `tests/cook-sprites.test.mjs` · `foundations/part_map.md` · `README.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md` · `tests/view/icons.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:29-29` To do, item 3 · `docs/task-cycles/kucharz/task.md:42-42` To do, item 10 · `guidelines/coding.md` · `foundations/part_map.md:79-130` build-tools · Foundation entries, row 15 · `foundations/decisions.md:5556-5688` D-271 · `foundations/decisions.md:6096-6113` D-601 · `foundations/invariants.md:1248-1256` sprite-file-content · `foundations/invariants.md:1258-1266` loop2-container-sprites · `foundations/invariants.md:1348-1356` sprite-credits · `scripts/craftsman-sprites.mjs` · `tests/craftsman-sprites.test.mjs` · `.claude/skills/loop2-scene-art/SKILL.md:193-234` The frames of the characters and a new worn thing
- **Model:** cheaper
- **Risk:** trust boundary — new files under `assets/sprites/**`
- **Checks:** `npm test -- tests/cook-sprites.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/invariants/test_sprite_file_content.py` · `npm test -- tests/invariants/test_node_script_rules.py` · `npm test -- tests/quality/test_guideline_tables.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1b · Foundation entries, row 15

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/decisions.md:5556-5689 D-271
- foundations/decisions.md:6096-6114 D-601
- foundations/invariants.md:1248-1257 sprite-file-content
- foundations/invariants.md:1258-1267 loop2-container-sprites
- foundations/invariants.md:1348-1357 sprite-credits

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 15 — row 15 — D-539

## What the drawings agent already did

The branch `task/kucharz-drawings` holds two commits: `182811e7` (take it) and `b7d4bad4` (the breastplate; do not take it). Its report, `docs/task-cycles/kucharz/reports/drawing-report.md` (read it), says that commit 1 already changes README.md, the part map, the guideline tables, `tests/view/icons.test.mjs`, the heads of the three sprite scripts, two lines of the styleguide and the skill `loop2-scene-art` with its copy. So files of commit 1 outside your *Change* are expected: take the commit whole, check what your *Goal* asks against it and add only what is missing; name in your report the files outside *Change* that came with it. Check `foundations/part_map.md` (edited by hand) against `.the-way/elements/part_map/` method, found by the `SKILL.md` of the skill `update-part-map` under `.the-way`.
