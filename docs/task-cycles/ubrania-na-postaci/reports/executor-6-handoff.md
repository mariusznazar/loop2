# Handoff: executor of slice 6 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-6-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-6/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-600: `foundations/decisions.md:6133-6150` (the plan's 6148-6166 is of its base)
- D-601: `foundations/decisions.md:6152-6169` (the plan's 6167-6185 is of its base)
- D-540: `foundations/decisions.md:14706-14721` (the plan's 14741-14755 is of its base)
- content-identifiers: `foundations/invariants.md:236-245` (the plan's 236-246 is of its base)
- browser-view: `foundations/part_map.md:3-35` (the plan's 3-36 is of its base)

## Your section of the plan, word for word

### Slice 6 — The drawings page shows the characters in a chosen outfit

- **Goal:** beside the map and the streak, the page (`npm run drawings`) has a third choice, which sets
  the outfit of all characters: the starting clothes, on which it opens, each worn item alone, and one
  full outfit for each item of the torso with the first item of every other place. The options come from
  the data, with Polish names taken from the items' names, so an item added later appears by itself. The
  ready motions of a character other than the bend, and every described movement, are drawn as figures of
  layers in that outfit; the death stays grey; the bend's line and the variants ignore the choice. All
  layers load with the page. The page's lines of the ready motions keep their keys and labels.
  `tests/view/drawings-motion.test.mjs` no longer reads a standing, running or dying sheet from
  `SCENE_MAGES`. The walk
  covers the choice, on both characters, in standing, running, dying and described movements, with the
  one item there is.
- **Change:** `src/browser/drawings/drawings-list.ts` · `src/browser/drawings/drawings-page.tsx` ·
  `src/browser/drawings/drawing-unit.ts` · `src/browser/drawings/movement-rows.ts` ·
  `src/browser/drawings/motion.ts` · `tests/view/drawings-list.test.mjs` ·
  `tests/view/drawings-page.test.mjs` · `tests/view/drawings-unit.test.mjs` ·
  `tests/view/drawings-motion.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:60-60` To do, item 7 · `.runs/task-cycles/ubrania-na-postaci/spec.md:186-191` 9. The drawings page ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:90-104` 4. From gear to a dress · `foundations/decisions.md:6148-6166` D-600 · `foundations/decisions.md:6167-6185` D-601 · `foundations/decisions.md:14741-14755` D-540, whose new words are Foundation entries, row 1 · `foundations/invariants.md:236-246` content-identifiers · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation ·
  `guidelines/styleguide-browser-view.md:105-192` No value in place of a design token ·
  `guidelines/styleguide-browser-view.md:850-897` The drawings page ·
  `src/browser/drawings/drawing-rows.tsx` · src/browser/sim/data/worn-things.ts (made by an earlier slice) ·
  src/browser/view/worn-layers.ts (made by an earlier slice) · `src/browser/view/scene-thing.ts` ·
  `tests/view/drawings-modules.mjs` · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game, and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-698` Compose a game state to Show a screenshot to the human
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing cases first in `npm test -- tests/view/drawings-list.test.mjs`;
  `npm test -- tests/view/drawings-page.test.mjs`; `npm test -- tests/view/drawings-unit.test.mjs`;
  `npm test -- tests/view/drawings-motion.test.mjs`; `npm test -- tests/drawings-server.test.mjs`;
  `npm run typecheck`; the walk on the page of `npm run drawings`, headless
- **Depends on:** Slice 5 · Foundation entries, row 1

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Poza sceną postać nosi to, co pokazują kafelki jej wyposażenia, także w czasie wyprawy ręcznej; scena pokazuje to, co postać ma w tej wyprawie. — D-540

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-540, with the sentence that outside the scene the figure wears what the tiles of its gear show, in the scene what it has in that run and in a fight what the turn shown leaves — D-540
