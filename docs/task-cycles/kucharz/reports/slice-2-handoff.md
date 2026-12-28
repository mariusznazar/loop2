# Handoff — Slice 2 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: 0741a3b75680edbd21e107e3a6ed40f88a90a050. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-2/`. Report path: `docs/task-cycles/kucharz/reports/slice-2-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 2 — the equipping leaves program.ts

- **Goal:** `equipSlot`, `equipRefusal` and `equipped`, with their comments, stand in a new file
  `src/browser/sim/equipping.ts`, and `program.ts`, `combat.ts` and `landing.ts` import from it what they
  use. Nothing else changes and the game plays as before. `program.ts` has 796 code lines of the 800
  allowed (D-425), and Slices 9 and 10 add about 15 to it. `program.ts` re-exports nothing, and the new
  file uses nothing of `program.ts`. The new file joins the table of files in
  `guidelines/coding-simulation-module.md`. Proof: `sweep` of every reference program on the seeds 1-500, on
  a checkout of the base and on the change, gives identical files, as the section „A rebuild of the
  simulation” of the skill says.
- **Change:** `src/browser/sim/program.ts` · `src/browser/sim/equipping.ts` · `src/browser/sim/combat.ts` · `src/browser/sim/landing.ts` · `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:898-915` D-425 · `foundations/invariants.md:214-224` simulation-isolation · `.claude/skills/loop2-balance/SKILL.md:722-773` A rebuild of the simulation
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/gear-acts.test.mjs` · `npm test -- tests/sim/gear-combat.test.mjs` · `npm test -- tests/sim/encounter-gear.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm test -- tests/quality/test_guideline_tables.py` · the two sides of `npm run --silent balance -- sweep` compared with `cmp`
- **Depends on:** none

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/decisions.md:898-916 D-425
- foundations/invariants.md:214-225 simulation-isolation

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017
