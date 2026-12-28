# Handoff — Slice 8 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: 57d9563c5313371a2928925aa9154f94249a4a1c. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-8/`. Report path: `docs/task-cycles/kucharz/reports/slice-8-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 8 — the data may keep an action for archetypes without nature energy

- **Goal:** An action's data may carry a mark that only an archetype without nature energy can do it, and the
  one computation of the repertoire judges it, so that a map run, a program at the camp, the closed lists of
  a rule's pick and the reason „robi to …” all follow it. A marked action is outside the repertoire of an archetype
  with nature energy, though it has the skill the action grows; it is open to an archetype without it that
  has that skill. In what the whole team knows, one known archetype without nature energy that has the skill
  opens it. A character that cannot do it gets as its teacher the first such archetype in the order of the
  data, today the cook. A rule with it is passed over (D-126), in the camp too, where the program is cut to
  the repertoire. The judgement reads the archetype's data and names no archetype. No action of the game
  carries the mark yet, so nothing of the play changes; the new test marks an action of its own copy of the
  data. Every caller of the repertoire, in `understanding.ts`, in `programOf` of `game.ts` and in
  `campProgramFor` of `camp-pick.ts`, gives what the judgement needs.
- **Change:** `src/browser/sim/understanding.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/camp-pick.ts` · `src/browser/sim/game.ts` · `tests/sim/archetype-condition.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:35-35` To do, item 6 · `docs/task-cycles/kucharz/task.md:36-38` To do, item 7 · `docs/task-cycles/kucharz/task.md:46-50` Acceptance criteria · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:9748-9774` D-126 · `foundations/decisions.md:11947-11996` D-310 · `foundations/invariants.md:247-261` program-rule-pick · Foundation entries, row 1 · Foundation entries, row 12 · `foundations/glossary.md:117-142` predisposition, archetype, Understanding and repertoire · `src/browser/sim/data/archetypes.ts` · `tests/sim/archetype-reason.test.mjs`
- **Model:** strongest — the condition crosses the one computation that every screen, map run and camp reads, and a caller left out lets the mage light with the lantern
- **Risk:** none
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/archetype-condition.test.mjs` (written first) · `npm test -- tests/sim/repertoire.test.mjs` · `npm test -- tests/sim/archetype-reason.test.mjs` · `npm test -- tests/sim/suppression-reasons.test.mjs` · `npm test -- tests/sim/camp-pick.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Foundation entries, row 12

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/decisions.md:9786-9813 D-126
- foundations/decisions.md:11995-12045 D-310
- foundations/invariants.md:247-262 program-rule-pick

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — row 1 — D-560
- Foundation entries, row 12 — row 12 — D-120
