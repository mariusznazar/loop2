# Handoff — Slice 11 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: 84967d830a9c952417a00b3f0a084639512761ab. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-11/`. Report path: `docs/task-cycles/kucharz/reports/slice-11-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 11 — a lantern burns down minute by minute on a map

- **Goal:** In a map run, manual or of an earning loop, each lantern in the character's backpack loses 1 of
  its minutes for each game minute, whoever carries it, the minutes of a fight included. One made in the run
  loses from the minute after. At 0 it leaves the backpack and the run gives an event of its own, apart from
  the break of a piece, which the chronicle will tell (Slice 20). It gives no warmth. „Zabierz”, „Wynieś” and
  „Wyrzuć” take the lantern that came first, whatever its minutes (D-474), as they do for the flint. The
  computation stands in a new file `src/browser/sim/lantern.ts`, in the table of files of
  `guidelines/coding-simulation-module.md`, and gives back the very backpack it got where no lantern lies in
  it. Proof that a run without a lantern is unchanged: `sweep` of every reference program on the seeds
  1-500, on a checkout of the base and on this change, gives identical files.
- **Change:** `src/browser/sim/lantern.ts` · `src/browser/sim/run.ts` · `guidelines/coding-simulation-module.md` · `tests/sim/lantern-burning.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:31-34` To do, item 5 · `docs/task-cycles/kucharz/task.md:46-50` Acceptance criteria · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:15599-15614` D-474 · `foundations/invariants.md:558-566` minute-span-split · `foundations/invariants.md:226-234` simulation-inputs · `foundations/invariants.md:176-185` simulation-randomness · Foundation entries, row 4 · `src/browser/sim/worn.ts` · `src/browser/sim/wear.ts` · `src/browser/sim/pieces.ts` · `tests/sim/gear-combat-wear.test.mjs:1-120` a piece worn in a fight · `.claude/skills/loop2-balance/SKILL.md:722-773` A rebuild of the simulation
- **Model:** same — the minute must fall once in each of the branches of a game minute
- **Risk:** none
- **Checks:** `npm test -- tests/sim/lantern-burning.test.mjs` (written first) · `npm test -- tests/sim/minute-span-split.test.mjs` · `npm test -- tests/sim/gear-combat-wear.test.mjs` · `npm test -- tests/sim/weapon-wear-runs.test.mjs` · `npm test -- tests/invariants/test_simulation_isolation.py` · `npm test -- tests/quality/test_guideline_tables.py` · `npm test -- tests/quality/test_function_and_file_size.py` · the two sides of `npm run --silent balance -- sweep` compared with `cmp`
- **Depends on:** Slice 10 · Foundation entries, row 4

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/decisions.md:15634-15650 D-474
- foundations/invariants.md:558-567 minute-span-split
- foundations/invariants.md:226-235 simulation-inputs
- foundations/invariants.md:176-186 simulation-randomness

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — row 4 — D-1016

## More for this slice

- Read D-71 in `foundations/decisions.md` (the order of the effects of a game minute). The task does not say where the lantern's lost minute falls relative to the campfire's burning; choose the order, state it in your report, and the return step records it.
- The sweep proof of your *Goal* (every reference program, base e.g. 84967d83 against your head) uses the ready script `docs/task-cycles/kucharz/reports/sweep-all.mjs` as `docs/task-cycles/kucharz/reports/proof-report.md` says. The result files of e3bcef95 in `.runs/proof/out-before/` are the earlier base: since then only data of the cook and the lantern entered, which the sweep of your head against e3bcef95 must not notice either. Run no `progression --full`.
