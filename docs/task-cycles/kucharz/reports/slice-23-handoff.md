# Handoff — Slice 23 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: 5eaa364c6bef8f43a7cc52251e80a88dc9f80c38. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-23/`. Report path: `docs/task-cycles/kucharz/reports/slice-23-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 23 — the lighting is seen on the scene with the lantern in the hand

- **Goal:** During „Rozpal latarenką — ognisko” the figure of any archetype makes the existing movement of
  striking over a hearth, with the lantern in the near hand in place of the steel; the lantern's drawing is
  the file Slice 3 brought, its thing stands with the other things of the doings and its label is
  „latarenka”. The campfire is the goal of the action and it reads from the backpack, as „Skrzesaj — ognisko” does. The
  movement of „Skrzesaj” stays as it is. This slice also walks in the browser what the earlier slices left
  to it: the mage makes a lantern on a map and at the camp, with enough energy and with too little; the
  cook and the craftsman light a campfire with it on a map; an attack breaks the lighting off; a lantern goes
  out and the chronicle says so; the cook lights at the camp and the lantern's tile has 60 minutes less; the
  report of an absence says „brak energii natury” for a mage that lacked it; a page loaded again keeps the lanterns; the
  mage's camp program passes the rule over. The requirements of that walk are To do, items 5 to 8 and 10,
  named in Read.
  The walk of Slice 7 left these unchecked, and this walk takes them: the cook in clothing with its cap in place
  of the scarf, the cook's figure on the scene of a map run, and in the phone layout the sign „Ktoś tu jest”
  before the meeting and the band of the meeting.
  Slice 10 left `tests/view/action-coverage.test.mjs` failing, since the new action has no movement in the scene
  until this slice; it passes after it.
  The review of Slice 10 found `lanternCampfire` missing from `USES_BACKPACK` of `view/scene-gathering.ts`, so
  the scene can show a false miss of gathering: this slice adds it, with a test.
  Slice 22 moved the sentence of the cook on the screen Postać after its browser walk: this walk sees it once more.
- **Change:** `src/browser/sim/data/movements-doings.ts` · `src/browser/sim/data/things-doings.ts` · `src/browser/sim/data/held-things.ts` · `src/browser/view/scene-actions.ts` · `src/browser/view/scene-gathering.ts` · `tests/view/doing-movements.test.mjs` · `tests/view/lantern-scene.test.mjs` · `tests/view/action-coverage.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:31-40` To do, items 5 to 8 · `docs/task-cycles/kucharz/task.md:42-42` To do, item 10 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-scene-art/SKILL.md:242-356` A movement and its play, A thing in a hand and The weapon hand of a movement · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game and Operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `foundations/decisions.md:14577-14594` D-711 · `tests/view/held-things.test.mjs`
- **Model:** same — the walk covers the whole path of the lantern on the map and at the camp
- **Risk:** none
- **Checks:** `npm test -- tests/view/lantern-scene.test.mjs` (written first) · `npm test -- tests/view/held-things.test.mjs` · `npm test -- tests/view/doing-movements.test.mjs` · `npm test -- tests/view/weapon-hand.test.mjs` · `npm test -- tests/view/scene-figure.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slices 3, 22

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/decisions.md:14629-14647 D-711

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

## The lantern's drawing

The human had the lantern redrawn smaller, with a handle (commit af3e6515 in the branch): its cells are 14 x 13, not those of the first drawing. Its row, ready to paste, is in `docs/task-cycles/kucharz/reports/drawing-figure-data.ts.txt` (rewritten for the new drawing):
`lantern: { picture: { file: "held-lantern.png", width: 14, height: 13, frames: 2 }, straight: { cell: 0, grip: { x: 3, y: 0 } }, slanted: { cell: 1, grip: { x: 0, y: 5 } } },`
The review of the whole change reads the screens with the human in mind: take clear screenshots of the lantern in the hand of the cook and of the craftsman.

## Walk and resources

The walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives, headless, only with at least 6 GB free; one browser at a time; stop the local start afterwards. Screenshots worth showing the human go into `.runs/show/` of the task worktree; name them in the report with what each shows. Screenshots of the cook may be public in the request. Run the foundation check and `tests/sim/content-identifiers.test.mjs` before you finish.
