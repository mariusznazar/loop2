# Handoff — Slice 12 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: 51917157ac2e169172f2bb56bb56e6adcddd8877. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-12/`. Report path: `docs/task-cycles/kucharz/reports/slice-12-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 12 — lighting with the lantern at the camp

- **Goal:** A camp program may hold `lanternCampfire`, „Rozpal latarenką — ognisko”, which stands in the
  closed list right after „Skrzesaj — ognisko” with the description „Zapala ognisko w obozie latarenką.”. Its rule
  is carried out by a character without nature energy, and the camp passes it over for the mage and tries
  the next one. It takes the lantern that came to the chest first (D-474).
  Slice 11 added `src/browser/sim/lantern.ts`, which takes a minute from a lantern; read it before adding a
  second way to wear one. At its end 2 sticks leave the
  chest and that lantern loses 60 minutes, or all it has left where that is less, and is then gone with no message;
  the 60 stands with the numbers of the camp. The fire burns as after the camp's other lightings. Where the
  chest has no lantern left at the end, the lighting ends in nothing and takes nothing. In the chest a
  lantern loses nothing otherwise. „zostaw co najmniej N” of a lantern or of the sticks holds as for the
  flint. A lack of the sticks or of the lantern stops the work as a lack of the flint does today, with the stop of the fire. „Wytwórz — Latarenka” and „Zapas w skrzynce” with the lantern can be
  written into a camp program with no change of a list. Catch-up after an absence gives the same chest and fire
  as a running game. Its walk, To do, item 7, is left to Slice 23. `camp-programs.test.mjs` of
  `tests/sim/` stays failing until Slice 17, that of `tests/view/` passes here.
- **Change:** `src/browser/sim/camp-pick.ts` · `src/browser/sim/camp-landing.ts` · `src/browser/sim/data/camp.ts` · `src/browser/sim/data/camp-programs.ts` · `tests/view/camp-programs.test.mjs` · `tests/sim/camp-lantern.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:36-38` To do, item 7 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:9748-9774` D-126 · `foundations/decisions.md:15599-15614` D-474 · `foundations/decisions.md:11146-11159` D-1007 · `foundations/invariants.md:1178-1186` catch-up-state · Foundation entries, row 1 · Foundation entries, rows 4-6 · `src/browser/sim/camp-minutes.ts` · `src/browser/sim/camp-programs.ts` · `src/browser/sim/wear.ts` · `src/browser/sim/pieces.ts` · `src/browser/sim/landing.ts:195-260` campfireUse · `tests/sim/camp-fixture.mjs` · `tests/sim/camp-landing.test.mjs`
- **Model:** same — the start, the end and the lack at the camp each have a rule of their own
- **Risk:** none
- **Checks:** `npm test -- tests/sim/camp-lantern.test.mjs` (written first) · `npm test -- tests/sim/camp-pick.test.mjs` · `npm test -- tests/sim/camp-landing.test.mjs` · `npm test -- tests/sim/camp-together.test.mjs` · `npm test -- tests/sim/catch-up.test.mjs` · `npm test -- tests/view/camp-programs.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 10, 11 · Foundation entries, row 1 and Foundation entries, rows 4-6

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/decisions.md:9786-9813 D-126
- foundations/decisions.md:15634-15650 D-474
- foundations/decisions.md:11192-11206 D-1007
- foundations/invariants.md:1178-1187 catch-up-state

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — row 1 — D-560
- Foundation entries, row 4 — row 4 — D-1016
- Foundation entries, row 5 — row 5 — D-1004
- Foundation entries, row 6 — row 6 — D-992
