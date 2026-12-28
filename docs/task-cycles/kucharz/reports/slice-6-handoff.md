# Handoff — Slice 6 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: c2725fd015ca7abc9a70f117cc8358dd478a7cb0. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-6/`. Report path: `docs/task-cycles/kucharz/reports/slice-6-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 6 — the skill of the scene's drawings names the cook

- **Goal:** The skill `loop2-scene-art` tells an agent who adds a worn thing or changes a figure to do it for
  the cook as well: its materials `assets/sprite-sources/cook/`, its script `scripts/cook-sprites.mjs` and
  its finished files, wherever the skill names the mage and the craftsman as all the characters. The steps
  in the head comments of the three scripts agree with it. The two copies of the skill stay identical.
- **Change:** `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md` · `scripts/mage-sprites.mjs` · `scripts/craftsman-sprites.mjs` · `scripts/cook-sprites.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-node-script.md` · Foundation entries, row 15 · `README.md:38-60` the steps of a new worn thing
- **Model:** cheaper
- **Risk:** none
- **Checks:** `cmp .claude/skills/loop2-scene-art/SKILL.md .agents/skills/loop2-scene-art/SKILL.md` · `python -B .the-way/instruction-files/check_instructions.py` · `npm test -- tests/mage-sprites.test.mjs` · `npm test -- tests/craftsman-sprites.test.mjs`
- **Depends on:** Slice 3

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 15 — row 15 — D-539

## Already done by the drawings commit

Commit 198624f2 (the drawings agent's) already extended the skill `loop2-scene-art` and its copy and the heads of the three sprite scripts. Check each place of your *Goal* against what stands now and add only what is missing. The review of Slice 3 noted (Minor, M1): the README step 7 and the skill's step 7 say `tests/cook-sprites.test.mjs` catches for the cook what `tests/mage-sprites.test.mjs` catches for the others, but it catches only a file that differs from the materials, not a pixel outside its place; where the skill says so, make it true to the test. Also the statements "both characters" the slice reports listed: `SKILL.md` lines about 105, 373 and 666.
