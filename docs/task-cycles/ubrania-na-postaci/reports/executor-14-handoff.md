# Handoff: executor of slice 14 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-14-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-14/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-830: `foundations/decisions.md:14916-14933` (the plan's 14949-14967 is of its base)
- D-831: `foundations/decisions.md:14935-14956` (the plan's 14968-14990 is of its base)
- D-540: `foundations/decisions.md:14706-14721` (the plan's 14741-14755 is of its base)
- browser-view: `foundations/part_map.md:3-35` (the plan's 3-36 is of its base)
- combat turn: `foundations/glossary.md:175-179` (the plan's 175-180 is of its base)

## Your section of the plan, word for word

### Slice 14 — In a fight the clothes follow the turn shown

- **Goal:** in a fight whose turns are planned the character is a figure in the dress of the gear the turn
  shown gives. The look of a turn gets the items of the five places as they are before its first step,
  and each step gets them as it leaves them, from the gear Slice 1 made `encounterTurns` tell; the main
  hand and the pockets are left out. „Załóż” shows the thing from the end of the character's movement of
  putting on; a shield that breaks at a bite is gone from the end of the blow in the character's answer,
  and at the end of the step for a figure that lacks that movement. Every case of the table of decision 5a
  of the spec holds, a change of the program that takes a „Załóż” already shown out of the turns among
  them: the gear in the looks takes part in the comparison of turns. The halves of a broken weapon and a
  thrown one lie as today. Callers of the looks that tell no gear, as
  `tests/view/scene-fight-plan-changes.test.mjs`, keep working. The new test, written first, uses turns
  the game itself resolves. The walk covers fights with a „Załóż” and with a worn shield, and the fights
  that Slice 11 left to this slice of `.runs/task-cycles/ubrania-na-postaci/task.md:54-54` To do, item 4.
- **Change:** `src/browser/view/scene-turn-looks.ts` · `src/browser/view/scene-fight-frame.ts` ·
  `src/browser/view/scene-fight-shown.ts` · `src/browser/view/scene-memory.ts` ·
  `tests/view/scene-fight-clothes.test.mjs` · `tests/view/scene-turn-looks.test.mjs` ·
  `tests/view/scene-fight-frame.test.mjs` · `tests/view/scene-timeline-fight.test.mjs` ·
  `tests/view/scene-fight-end.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:54-54` To do, item 4 · `.runs/task-cycles/ubrania-na-postaci/spec.md:115-148` 5a. In a fight the dress follows the turn shown ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:203-207` 10. What the tests hold, item 9 · `foundations/decisions.md:14949-14967` D-830 · `foundations/decisions.md:14968-14990` D-831 · `foundations/decisions.md:14741-14755` D-540, whose new words are
  Foundation entries, row 1 · `foundations/part_map.md:3-36` browser-view · `foundations/glossary.md:175-180` combat turn · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation ·
  `src/browser/view/scene-fight-plan.ts` · src/browser/view/worn-layers.ts (made by an earlier slice) ·
  `src/browser/sim/run-readouts.ts:115-159` what the readout of the turns gives ·
  `tests/view/scene-timeline-fixture.mjs` · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game, and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-698` Compose a game state to Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout
- **Model:** same — the dress has to agree with the plan, the pace, the reduced motion and the outcome of a
  fight across five modules
- **Risk:** none
- **Checks:** the failing `npm test -- tests/view/scene-fight-clothes.test.mjs` first;
  `npm test -- tests/view/scene-turn-looks.test.mjs`;
  `npm test -- tests/view/scene-fight-frame.test.mjs`;
  `npm test -- tests/view/scene-timeline-fight.test.mjs`;
  `npm test -- tests/view/scene-fight-end.test.mjs`; `npm test -- tests/view/scene-fight-plan.test.mjs`;
  `npm test -- tests/view/scene-fight-plan-changes.test.mjs`;
  `npm test -- tests/view/scene-memory-fight.test.mjs`; `npm test -- tests/view/scene-host-fight.test.mjs`;
  `npm run typecheck`; `python -B .the-way/elements/common/foundation_check.py`; the walk, headless
- **Depends on:** Slice 13 · Foundation entries, row 1

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Poza sceną postać nosi to, co pokazują kafelki jej wyposażenia, także w czasie wyprawy ręcznej; scena pokazuje to, co postać ma w tej wyprawie. — D-540

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-540, with the sentence that outside the scene the figure wears what the tiles of its gear show, in the scene what it has in that run and in a fight what the turn shown leaves — D-540

From earlier slices: drawing.mage carries dress and columns; the helper onSheet stands in scene-timeline.ts, which scene-fight-shown.ts cannot import from, so move it if you need it there. characterOf in tests/view/scene-timeline-fixture.mjs takes the first figure of layers as the character, and the met craftsman is a figure of layers too.
