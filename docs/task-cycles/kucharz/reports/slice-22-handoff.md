# Handoff — Slice 22 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: 77f1cc6f219d6d9affa2132f67135915a0c420e7. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-22/`. Report path: `docs/task-cycles/kucharz/reports/slice-22-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 22 — the game says the cook does not cook yet

- **Goal:** „Kucharz jeszcze nie gotuje. Potrawy dojdą w jednej z następnych zmian gry.” stands under the pick
  of the archetype in the creation of a character while the cook is picked, and on the cook's screen Postać
  above the trees of its skills; at another archetype it stands nowhere. The sentence is held in the
  archetype's data as an optional field, so the views name no archetype, and a later change takes it out in
  one place. Walk in the browser, in both layouts: both places, with the cook and with another archetype.
- **Change:** `src/browser/sim/data/archetypes.ts` · `src/browser/view/team-cards.tsx` · `src/browser/view/character-screen.tsx` · `src/browser/headquarters.css` · `src/browser/character-screen.css` · `tests/view/archetype-note.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:41-41` To do, item 9 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/character-screen.css:1-80` the head of the screen · `foundations/invariants.md:236-245` content-identifiers · `tests/view/archetype-choice.test.mjs` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game and Operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npm test -- tests/view/archetype-note.test.mjs` (written first) · `npm test -- tests/view/archetype-choice.test.mjs` · `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py`
- **Depends on:** Slice 21

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/invariants.md:236-246 content-identifiers

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

## Walk and resources

The walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives, headless, only with at least 6 GB free; one browser at a time; stop the local start afterwards. Screenshots worth showing the human go into `.runs/show/` of the task worktree; name them in the report with what each shows. Write your report only at its path inside the task worktree, never in the main checkout.
