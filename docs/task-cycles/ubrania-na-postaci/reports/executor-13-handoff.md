# Handoff: executor of slice 13 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-13-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-13/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-322: `foundations/decisions.md:14528-14586` (the plan's 14551-14622 is of its base)
- D-540: `foundations/decisions.md:14706-14721` (the plan's 14741-14755 is of its base)
- D-541: `foundations/decisions.md:9745-9760` (the plan's 9760-9776 is of its base)
- browser-view: `foundations/part_map.md:3-35` (the plan's 3-36 is of its base)

## Your section of the plan, word for word

### Slice 13 — The met archetype is a figure of layers in its starting clothes

- **Goal:** the archetype met at a discovery stands and runs off as a figure of layers in its starting
  clothes, whatever the character wears, at the places and times of today. The code that asks how wide a
  character's frame is asks the figure and no longer the picture of the standing sheet, in the timeline,
  the memory and the place of the met archetype alike.
  `tests/view/scene-fight-places.test.mjs` takes the frames of standing and dying from the first column and
  the number of frames Slice 4 put in `scene.ts`, no longer from the sheets of `SCENE_MAGES`. The walk covers a meeting: the stop, and the run
  off after „Wznów”, beside a dressed character.
- **Change:** `src/browser/view/scene-archetype.ts` · `src/browser/view/scene-picture.ts` ·
  `src/browser/view/scene-timeline.ts` · `src/browser/view/scene-memory.ts` ·
  `tests/view/scene-archetype.test.mjs` · `tests/view/scene-timeline-effects.test.mjs` ·
  `tests/view/scene-round.test.mjs` · `tests/view/scene-fight-places.test.mjs` ·
  `tests/view/scene-picture.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:55-58` To do, item 5 · `.runs/task-cycles/ubrania-na-postaci/spec.md:90-114` 4. From gear to a dress, and 5. The scene ·
  `foundations/decisions.md:14551-14622` D-322, whose new words are Foundation entries, row 6 · `foundations/decisions.md:14741-14755` D-540, whose new words are Foundation entries, row 1 · `foundations/decisions.md:9760-9776` D-541 · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `src/browser/AGENTS.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation ·
  `guidelines/styleguide-browser-view.md:1868-1937` The screen of a map run ·
  src/browser/view/worn-layers.ts (made by an earlier slice) · `src/browser/view/scene-thing.ts` ·
  `tests/view/scene-timeline-fixture.mjs` ·
  `tests/view/scene-picture.test.mjs:1-150` head of the file, its helpers ·
  `tests/view/scene-picture.test.mjs:1525-1625` the cases of the met archetype · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game, and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-698` Compose a game state to Show a screenshot to the human
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing case first in `npm test -- tests/view/scene-archetype.test.mjs`;
  `npm test -- tests/view/scene-timeline-effects.test.mjs`;
  `npm test -- tests/view/scene-round.test.mjs`; `npm test -- tests/view/scene-fight-places.test.mjs`;
  `npm test -- tests/view/scene-picture.test.mjs`; `npm test -- tests/view/scene-memory.test.mjs`;
  `npm test -- tests/view/scene-memory-fight.test.mjs`; `npm run typecheck`;
  `python -B .the-way/elements/common/foundation_check.py`; the walk, headless
- **Depends on:** Slice 12 · Foundation entries, rows 1 and 6

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Poza sceną postać nosi to, co pokazują kafelki jej wyposażenia, także w czasie wyprawy ręcznej; scena pokazuje to, co postać ma w tej wyprawie. — D-540

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-540, with the sentence that outside the scene the figure wears what the tiles of its gear show, in the scene what it has in that run and in a fight what the turn shown leaves — D-540
- Foundation entries, row 6 — 6. D-322 — D-322
