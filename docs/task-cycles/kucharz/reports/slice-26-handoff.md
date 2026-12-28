# Handoff — Slice 26 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: ee349270a97910a5cb7d6c9e5a06806eddd2734f. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-26/`. Report path: `docs/task-cycles/kucharz/reports/slice-26-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 26 — the balance instrument gives its old results

- **Goal:** The third archetype and the lantern change no result the instrument gave before. The tests that
  list the archetypes or the things only one archetype makes hold the cook and the lantern: the lantern is no thing a
  program of the craftsman asks the stock for, a map without a program of the cook is not measured with one,
  and the measured archetypes stay the mage and the craftsman. The code of the instrument changes only where a
  comparison shows a difference, and then in `craftwork.mjs` or `extraction-stock.mjs` alone. Proof, on a
  checkout of the base and on the finished change: `sweep` of every reference program on the seeds 1-500
  gives identical files; `progression` for `forestDeep,slope` with `--tuning-seeds 1-100` gives the same
  figures for each archetype it measured before. A difference is returned with its cause, not tuned away. The instrument learns to measure with the cook in another task.
- **Change:** `balance/craftwork.mjs` · `balance/extraction-stock.mjs` · `tests/balance/craftwork.test.mjs` · `tests/balance/extraction-stock.test.mjs` · `tests/balance/craftsman-start.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:44-44` To do, item 12 · `docs/task-cycles/kucharz/task.md:46-50` Acceptance criteria · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-balance-instrument.md` · `foundations/decisions.md:6693-6714` D-438 · `foundations/decisions.md:14826-14847` D-477 · `foundations/decisions.md:14924-14939` D-982 · `balance/engine.mjs` · `.claude/skills/loop2-balance/SKILL.md:595-645` The short check of a new or changed map · `.claude/skills/loop2-balance/SKILL.md:722-773` A rebuild of the simulation
- **Model:** same — a difference must be traced to its cause and not covered
- **Risk:** none
- **Checks:** `npm test -- tests/balance/craftwork.test.mjs` · `npm test -- tests/balance/extraction-stock.test.mjs` · `npm test -- tests/balance/craftsman-start.test.mjs` · `npm test -- tests/balance/engine.test.mjs` · `npm test -- tests/balance/measured-archetype.test.mjs` · `npm test -- tests/balance/progression-archetype.test.mjs` · the two sides of `sweep` compared with `cmp` and of `progression` by their figures
- **Depends on:** Slice 25

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/decisions.md:6693-6715 D-438
- foundations/decisions.md:14878-14900 D-477
- foundations/decisions.md:14976-14992 D-982

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017
