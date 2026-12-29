# Handoff — executor-7

Stage: a slice, or the retry of a slice. Slice 7 of the plan.
Agent directory for working copies: .runs/executor-7/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-7-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 7 — the drawings of the pot and the ladle

- **Goal:** `assets/sprites/` holds two own drawings of the game, `held-pot.png`, a small cooking pot that hangs or stands at the campfire, and `held-ladle.png`, the ladle that stirs in it, each in the drawings a held thing needs, made by the steps of the skill `loop2-scene-art` and passed through its three checks: scale beside the cook, colours against the ground of the scene, and cover. `README.md` names both among the own drawings and the table of the packs in the test of the icons names their origin. No movement uses them yet: Slice 8 makes the movement of the cooking and Slice 22 shows it at the campfire of the game and takes over its walk, task item 10 (task.md line 56).
- **Change:** `assets/sprites/held-pot.png` · `assets/sprites/held-ladle.png` · `README.md` · `tests/view/icons.test.mjs`
- **Read:** `.claude/skills/loop2-scene-art/SKILL.md` · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `.runs/task-cycles/potrawy-kucharza/task.md:56-56` To do, item 10 · `tests/view/icons.test.mjs:824-1056` PACK_OF_SPRITE · `foundations/decisions.md:14687-14704` D-711 · `foundations/invariants.md:1248-1256` sprite-file-content · `foundations/invariants.md:1348-1356` sprite-credits
- **Model:** same — a drawing that has to read at a few pixels is judged by eye
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `node .claude/skills/loop2-scene-art/contrast.mjs` on both files as the skill says; `npm run build`; `node --test --test-concurrency=2 tests/view/icons.test.mjs`; `python -B tests/invariants/test_sprite_file_content.py`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-711 — `foundations/decisions.md:14801-14818`
- sprite-file-content — `foundations/invariants.md:1248-1256`
- sprite-credits — `foundations/invariants.md:1348-1356`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
