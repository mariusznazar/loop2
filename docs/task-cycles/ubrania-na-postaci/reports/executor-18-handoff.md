# Handoff: executor of slice 18 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-18-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-18/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-445: `foundations/decisions.md:5222-5240` (the plan's 5222-5245 is of its base)
- D-550: `foundations/decisions.md:461-476` (the plan's 461-477 is of its base)

## Your section of the plan, word for word

### Slice 18 — The figure and the header of the screen Postać wear the gear

- **Goal:** the figure among the slots stands in the strip of Slice 15's shared part, at today's size and
  place, moving as today, and the picture in the header card shows its first frame; both wear what the
  tiles of the gear show, `character.gear`, also during a manual map run, and change at once when the
  player puts an item on or takes it off. The rule of `src/browser/character-screen.css` that no longer
  meets an `img` of the figure stays until Slice 22. The walk covers putting on and taking off each kind of
  place in both layouts, the box of 32 × 34 holding the dressed figure, reduced motion, and a manual map
  run in which a worn thing broke while the tile still shows it.
  From slice 16: the comment of `character-screen.css` near line 274, if it is in this slice's files, speaks of the idle sheet.
- **Change:** `src/browser/view/character-figure.tsx` · `src/browser/view/character-gear.tsx` ·
  `src/browser/view/character-screen.tsx` · `tests/view/character-screen.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:55-58` To do, item 5 · `.runs/task-cycles/ubrania-na-postaci/task.md:66-66` Acceptance criteria · `foundations/decisions.md:5222-5245` D-445, whose new words are
  Foundation entries, row 4 · `foundations/decisions.md:461-477` D-550, whose new words are Foundation entries, row 8 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `src/browser/AGENTS.md` · `guidelines/testing.md:85-155` Where the expected value comes from to Behaviour, not implementation · `guidelines/testing.md:375-392` Tests on a document imitation · `guidelines/styleguide-browser-view.md` ·
  src/browser/view/standing-figure.tsx (made by an earlier slice) ·
  `tests/view/character-screen.test.mjs:1-60` head of the file, its imports ·
  `tests/view/character-screen.test.mjs:338-366` the case of the header's picture ·
  `tests/view/character-screen.test.mjs:1100-1170` the case of the figure · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, and Operate the game with Playwright CLI
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing case first in `npm test -- tests/view/character-screen.test.mjs`;
  `npm test -- tests/view/character-gear.test.mjs`; `npm test -- tests/view/character-gear-pick.test.mjs`;
  `npm run typecheck`; `python -B .the-way/elements/common/foundation_check.py`; the walk, headless
- **Depends on:** Slice 17 · Foundation entries, rows 1, 4, 5 and 8

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Poza sceną postać nosi to, co pokazują kafelki jej wyposażenia, także w czasie wyprawy ręcznej; scena pokazuje to, co postać ma w tej wyprawie. — D-540

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-540, with the sentence that outside the scene the figure wears what the tiles of its gear show, in the scene what it has in that run and in a fight what the turn shown leaves — D-540
- Foundation entries, row 4 — 4. D-445 — D-445
- Foundation entries, row 5 — 5. D-446 — D-446
- Foundation entries, row 8 — 8. D-550 — D-550

From slice 16: the doubles for the canvas and the picture load that jsdom lacks stand in tests/view/page-document.mjs.
