# Handoff — Slice 13 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: b6532f1b78c3f69f14ccbc2d076e2ae973f8b84d. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-13/`. Report path: `docs/task-cycles/kucharz/reports/slice-13-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 13 — a making that lacks nature energy stops the work at the camp

- **Goal:** At the camp „Wytwórz” of a thing whose recipe names nature energy, today the lantern with 40,
  starts only with that energy. The pieces and the energy leave together at the end; where any is lacking
  then, nothing is made, nothing is taken and no practice comes. The lack at the start stops the work with a
  new kind of stop, `energy`, told on the card of the character and in the report of an absence as „brak
  energii natury”; it is told apart from „ognisko zgasło, brak energii natury”, which stays the stop of the
  fire. Among the kinds of stop it comes after the fire and before what the player leaves in the chest. The
  work goes on by itself once the energy has come back, so what the camp watches to pick again holds the
  energy for such a making. The reading of the new kind from a saved game comes with Slice 15. Walk in the
  browser: the card of a mage at the camp whose program makes lanterns, with too little energy. The report
  of an absence, To do, item 5, needs that reading, so its walk is left to Slice 23.
  The review of Slice 9 found that a making of a lantern at the camp that ends without the energy still
  reports the lantern made and gives practice of „Płomyk” though nothing is made; the check of the energy
  belongs in `materialsRefusal`, which the end of an action reads, and not in `makingRefusal` alone.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/camp-pick.ts` · `src/browser/sim/camp-landing.ts` · `src/browser/sim/camp-minutes.ts` · `src/browser/view/camp-lines.ts` · `src/browser/view/camp-report.ts` · `tests/sim/camp-energy.test.mjs` · `tests/view/camp-lines.test.mjs` · `tests/view/camp-report.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:31-34` To do, item 5 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/decisions.md:11146-11159` D-1007 · `foundations/decisions.md:11174-11187` D-1009 · Foundation entries, rows 4-5 · `src/browser/sim/types.ts:88-130` Action · `src/browser/sim/types.ts:915-982` CampStop · `tests/sim/camp-fixture.mjs` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game and Operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state
- **Model:** same — a new kind of stop crosses the pick, the minutes and two views
- **Risk:** none
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/camp-energy.test.mjs` (written first) · `npm test -- tests/sim/camp-minutes.test.mjs` · `npm test -- tests/sim/camp-pick.test.mjs` · `npm test -- tests/sim/camp-return.test.mjs` · `npm test -- tests/view/camp-lines.test.mjs` · `npm test -- tests/view/camp-report.test.mjs`
- **Depends on:** Slice 12

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/decisions.md:11192-11206 D-1007
- foundations/decisions.md:11220-11234 D-1009

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — row 4 — D-1016
- Foundation entries, row 5 — row 5 — D-1004
