# Handoff — Slice 20 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: 3b941f30e86d796595f8c422e8b49534c39be1f3. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-20/`. Report path: `docs/task-cycles/kucharz/reports/slice-20-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 20 — the player reads the lantern's minutes and its going out

- **Goal:** Wherever the view gives the words of a lantern's piece, it reads „Latarenka — {n}/360 min”, the
  360 being the piece's own number: in the name and the details of its tile in the chest, where each lantern
  has a tile of its own. The backpack shows a count alone. The page of the lantern in Wiedza says its minutes
  among its facts and its price holds „40 energii natury”. When a lantern goes out in a map run (the event
  Slice 11 gives), the chronicle says „Latarenka zgasła”, in the kind „Świat” and the role `text`, as
  „Ognisko wygasło”. Walk in the browser: the tile, its details and the page of Wiedza; the going out is walked by Slice 23.
- **Change:** `src/browser/view/gear-lines.ts` · `src/browser/view/knowledge-facts.ts` · `src/browser/view/chronicle-entries.ts` · `tests/view/lantern-words.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:31-34` To do, item 5 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · Foundation entries, row 4 · Foundation entries, row 9 · Foundation entries, row 14 · `src/browser/view/chest-lines.ts` · `src/browser/sim/pieces.ts:1-120` the numbers of a piece · `tests/view/gear-words.test.mjs:1-80` the words of a piece · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game and Operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npm test -- tests/view/lantern-words.test.mjs` (written first) · `npm test -- tests/view/gear-words.test.mjs` · `npm test -- tests/view/chronicle-entries.test.mjs` · `npm test -- tests/view/knowledge-facts.test.mjs` · `npm test -- tests/view/chest-pieces.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 19 · Foundation entries, row 9 and Foundation entries, row 14

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — row 4 — D-1016
- Foundation entries, row 9 — row 9 — D-467
- Foundation entries, row 14 — row 14 — D-344

## Walk and resources

The walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives, headless, only with at least 6 GB free; one browser at a time; stop the local start afterwards. Screenshots worth showing the human go into `.runs/show/` of the task worktree; name them in the report with what each shows. Write your report only at its path inside the task worktree, never in the main checkout.
