# Handoff — Slice 7 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: d9884fd05e59ed19724297d150ba6a4906a8fb75. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-7/`. Report path: `docs/task-cycles/kucharz/reports/slice-7-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 7 — the cook is met in „Las — głębiej”

- **Goal:** The map `forestDeep` places the figure of the cook on its entrance tile, as `slope` places the
  craftsman's, and its rungs do not. Revealing the tile in a manual map run stops the game with „Poznano:
  kucharz”, and a player who has solved the map without knowing the cook sees the existing sign „Ktoś tu
  jest”. Afterwards the archetype can be picked for a new character. Tests written first: the data place
  exactly the two figures and none on a rung; a loaded save of a player who solved `forestDeep` and does not
  know the cook meets it in the next manual run of the map, though the map is solved. Before the slice ends
  it makes the short check of `forestDeep`, whose entry in the maps' data changed, as the skill says; its
  two tables go into the report, and a `no` in „Can be solved” is returned, not mended. Walk in the
  browser, in both layouts: the sign, the meeting, the creation of a cook with its icon, its screen Postać
  and its figure on the scene and in the band of Siedziba, bare and in clothing, its cap in place of the
  scarf included.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/archetype-meeting.test.mjs` · `tests/view/region-strips.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:27-27` To do, item 1 · `docs/task-cycles/kucharz/task.md:28-28` To do, item 2 · `docs/task-cycles/kucharz/task.md:29-29` To do, item 3 · `docs/task-cycles/kucharz/task.md:46-50` Acceptance criteria · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:9400-9415` D-541 · `foundations/decisions.md:9417-9430` D-542 · `foundations/decisions.md:9432-9447` D-543 · `foundations/decisions.md:9280-9331` D-128 · `foundations/invariants.md:236-245` content-identifiers · `.claude/skills/loop2-balance/SKILL.md:595-645` The short check of a new or changed map · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game and Operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/archetype-meeting.test.mjs` · `npm test -- tests/view/region-strips.test.mjs` · `npm test -- tests/view/scene-archetype.test.mjs` · `npm run --silent balance -- progression --maps forestDeep --tuning-seeds 1-100` with `--saved` and `--out` as the skill gives them · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/decisions.md:9423-9439 D-541
- foundations/decisions.md:9440-9454 D-542
- foundations/decisions.md:9455-9471 D-543
- foundations/decisions.md:9303-9355 D-128
- foundations/invariants.md:236-246 content-identifiers

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

## Walk and resources

The walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives, headless, only with at least 6 GB free; the browser one at a time. The check of `forestDeep` with `progression` goes through `heavy.py` in the background with few jobs. Run no full measurement. The screenshots you keep for the request go into `.runs/executor-7/` and then, those worth showing the human, into `.runs/show/` of the task worktree (the human allows screenshots of the cook to be public in the request); name them in the report with what each shows. The human has accepted the cook's look (the cook's shield and carrier are wider than the others' columns; that is accepted).
