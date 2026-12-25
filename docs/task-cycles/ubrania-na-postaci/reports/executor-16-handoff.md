# Handoff: executor of slice 16 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-16-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-16/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-389: `foundations/decisions.md:12583-12648` (the plan's 12598-12672 is of its base)
- D-540: `foundations/decisions.md:14706-14721` (the plan's 14741-14755 is of its base)
- D-550: `foundations/decisions.md:461-476` (the plan's 461-477 is of its base)

## Your section of the plan, word for word

### Slice 16 — The characters of the picture band wear their gear

- **Goal:** each character in the picture band of Siedziba stands in the strip of Slice 15's shared part, in
  the gear its tiles show, moving and standing still as today at today's size and place. The band takes
  from its caller whether its characters wear their gear; the tutorial's window asks for the starting
  clothes, and Siedziba, whose file does not change, gets the gear. A member keeps its field `idle` until
  Slice 20, since `tests/view/scene-picture.test.mjs` and `tests/view/character-screen.test.mjs` read it.
  The selector of the band's `img` in `src/browser/styles.css` that no longer meets a character stays
  until Slice 22. The walk covers the band in both layouts, with and without worn items, under reduced
  motion, and the tutorial's window.
  From slices 5 and 15: `test_browser_view_token_values` fails on `src/browser/view/scene-thing.ts:67`, where the key
  `"grey"` in the `Pick` of `SceneFigure` reads as a colour. Declare the field so that the check passes; do not
  change the check. That file is part of this slice.
  From slice 15: see the report `reports/executor-15-report.md` on how a screen test that mounts the standing
  figure gets past the picture load that jsdom lacks.
- **Change:** `src/browser/view/camp-picture.ts` · `src/browser/view/camp.tsx` ·
  `src/browser/view/tutorial-picture.tsx` · `tests/view/camp-picture.test.mjs` ·
  `tests/view/tutorial-picture.test.mjs` · `tests/view/headquarters-screen.test.mjs` · `src/browser/view/scene-thing.ts`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:55-58` To do, item 5 · `foundations/decisions.md:12598-12672` D-389, whose new words are Foundation entries, row 3 ·
  `foundations/decisions.md:14741-14755` D-540, whose new words are Foundation entries, row 1 · `foundations/decisions.md:461-477` D-550, whose new words are Foundation entries, row 8 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:85-155` Where the expected value comes from to Behaviour, not implementation · `guidelines/testing.md:375-392` Tests on a document imitation ·
  `guidelines/styleguide-browser-view.md` · src/browser/view/standing-figure.tsx (made by an earlier slice) ·
  `tests/view/headquarters-screen.test.mjs:1-60` head of the file, its imports ·
  `tests/view/headquarters-screen.test.mjs:2560-2646` the cases of the picture band · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, and Operate the game with Playwright CLI
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing case first in `npm test -- tests/view/camp-picture.test.mjs`;
  `npm test -- tests/view/tutorial-picture.test.mjs`;
  `npm test -- tests/view/headquarters-screen.test.mjs`;
  `npm test -- tests/view/scene-picture.test.mjs`; `npm run typecheck`;
  `python -B .the-way/elements/common/foundation_check.py`; the walk, headless
- **Depends on:** Slice 15 · Foundation entries, rows 1, 3 and 8

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Poza sceną postać nosi to, co pokazują kafelki jej wyposażenia, także w czasie wyprawy ręcznej; scena pokazuje to, co postać ma w tej wyprawie. — D-540

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-540, with the sentence that outside the scene the figure wears what the tiles of its gear show, in the scene what it has in that run and in a fight what the turn shown leaves — D-540
- Foundation entries, row 3 — 3. D-389 — D-389
- Foundation entries, row 8 — 8. D-550 — D-550
