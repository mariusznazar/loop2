# Handoff — Slice 21 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: 31f003a8114fbb162987d4edc74915c9f2ef681c. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-21/`. Report path: `docs/task-cycles/kucharz/reports/slice-21-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 21 — the pick of an action says who lights and who makes

- **Goal:** In a map run the pick of a rule's action shows „Rozpal latarenką — ognisko” to the mage greyed
  with „robi to kucharz” and lets the craftsman and the cook pick it; „Wytwórz — Latarenka” shows them „robi
  to mag” and lets the mage pick it. The pick of a camp program, which names no character, shows neither
  reason. The tutorial's hint on the actions of the campfire lists the new action beside the other
  lightings. The reasons come from the computation Slice 8 made; the pick changes only where a list of kinds
  written by hand leaves the action out. Walk in the browser: both picks, by a mage and by a craftsman.
- **Change:** `src/browser/view/rule-picks.ts` · `src/browser/sim/data/hints.ts` · `tests/sim/hints.test.mjs` · `tests/view/lantern-pick.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:35-35` To do, item 6 · `docs/task-cycles/kucharz/task.md:36-38` To do, item 7 · `docs/task-cycles/kucharz/task.md:46-50` Acceptance criteria · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/decisions.md:11947-11996` D-310 · Foundation entries, rows 6-7 · Foundation entries, row 12 · `tests/view/archetype-picks.test.mjs` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game and Operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/lantern-pick.test.mjs` (written first) · `npm test -- tests/view/archetype-picks.test.mjs` · `npm test -- tests/view/camp-programs.test.mjs` · `npm test -- tests/sim/hints.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 20

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/decisions.md:11995-12045 D-310

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — row 6 — D-992
- Foundation entries, row 7 — row 7 — D-290
- Foundation entries, row 12 — row 12 — D-120

## Walk and resources

The walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives, headless, only with at least 6 GB free; one browser at a time; stop the local start afterwards. Screenshots worth showing the human go into `.runs/show/` of the task worktree; name them in the report with what each shows. Write your report only at its path inside the task worktree, never in the main checkout.
