# Handoff: executor of slice 11 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-11-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-11/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-540: `foundations/decisions.md:14706-14721` (the plan's 14741-14755 is of its base)
- D-711: `foundations/decisions.md:14872-14889` (the plan's 14905-14923 is of its base)
- D-452: `foundations/decisions.md:15409-15422` (the plan's 15442-15456 is of its base)
- browser-view: `foundations/part_map.md:3-35` (the plan's 3-36 is of its base)

## Your section of the plan, word for word

### Slice 11 — Outside a fight the living character wears the gear of its run

- **Goal:** the character of the scene, standing, running and in every described movement outside a
  fight, is a figure of layers in the dress of `run.character.gear` of the state the scene last read. It
  changes at the end of „Załóż” and at a break outside a fight, and a run saved before this change shows
  its gear at once. Without gear it looks as today. The badge, the glow, the shadow, the props and the
  places do not move. In a fight whose turns are planned the character keeps today's starting clothes
  until Slice 14, which takes over the walk of fights; dying stays on today's sheet until Slice 12, which
  takes over the walk of death: both are passages of `.runs/task-cycles/ubrania-na-postaci/task.md:54-54` To do, item 4. The helpers `fileOf` and
  `image` of the timeline's fixture tell the motion and the frame of a ready figure of layers, so the
  tests say what the scene shows and not which file it draws. The new test, written first, holds the
  dress of the scene at the end of „Załóż”, at a break and in a run loaded from an earlier save. The walk
  covers these, in the computer and the phone layout, for both characters.
- **Change:** `src/browser/view/scene-picture.ts` · `src/browser/view/scene-timeline.ts` ·
  `tests/view/scene-timeline-fixture.mjs` · `tests/view/scene-clothes.test.mjs` ·
  `tests/view/scene-timeline.test.mjs` · `tests/view/scene-described-movement.test.mjs` ·
  `tests/view/scene-round.test.mjs` · `tests/view/scene-timeline-effects.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:44-54` To do, items 2 to 4 · `.runs/task-cycles/ubrania-na-postaci/task.md:71-71` Acceptance criteria ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:90-114` 4. From gear to a dress, and 5. The scene · `.runs/task-cycles/ubrania-na-postaci/spec.md:192-211` 10. What the tests hold ·
  `foundations/decisions.md:14741-14755` D-540, whose new words are Foundation entries, row 1 · `foundations/decisions.md:14905-14923` D-711 · `foundations/decisions.md:15442-15456` D-452 · `foundations/part_map.md:3-36` browser-view ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation ·
  `guidelines/styleguide-browser-view.md:1868-1937` The screen of a map run · src/browser/view/worn-layers.ts (made by an earlier slice) · `src/browser/view/scene-thing.ts` · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game, and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-698` Compose a game state to Show a screenshot to the human ·
  `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing `npm test -- tests/view/scene-clothes.test.mjs` first;
  `npm test -- tests/view/scene-timeline.test.mjs`;
  `npm test -- tests/view/scene-described-movement.test.mjs`;
  `npm test -- tests/view/scene-round.test.mjs`;
  `npm test -- tests/view/scene-timeline-effects.test.mjs`;
  `npm test -- tests/view/scene-timeline-view.test.mjs`; `npm test -- tests/view/scene-picture.test.mjs`;
  `npm test -- tests/view/scene-host.test.mjs`; `npm run typecheck`;
  `python -B .the-way/elements/common/foundation_check.py`; the walk, headless
- **Depends on:** Slice 1 · Slice 10 · Foundation entries, row 1

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Poza sceną postać nosi to, co pokazują kafelki jej wyposażenia, także w czasie wyprawy ręcznej; scena pokazuje to, co postać ma w tej wyprawie. — D-540

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-540, with the sentence that outside the scene the figure wears what the tiles of its gear show, in the scene what it has in that run and in a fight what the turn shown leaves — D-540
