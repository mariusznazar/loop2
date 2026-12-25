# Handoff: executor of slice 17 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-17-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-17/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-446: `foundations/decisions.md:5242-5264` (the plan's 5246-5282 is of its base)
- D-540: `foundations/decisions.md:14706-14721` (the plan's 14741-14755 is of its base)
- D-550: `foundations/decisions.md:461-476` (the plan's 461-477 is of its base)

## Your section of the plan, word for word

### Slice 17 — The picture on a character's card on Siedziba wears its gear

- **Goal:** the shared picture of a character takes the gear and, given it, shows the first frame of the
  strip of Slice 15's shared part, in a clipped field with today's tokens of size and shift, still and
  hidden from readers. The card of a character on Siedziba gives it `character.gear`. Without gear given it
  draws today's sheet, for the header of Postać until Slice 18 and the tile of „Wyślij na wyprawę” until
  Slice 19. The walk covers the cards of both characters in both layouts, dressed, undressed and after a
  change of gear.
- **Change:** `src/browser/view/character-portrait.tsx` · `src/browser/character-portrait.css` ·
  `src/browser/view/team-cards.tsx` · `tests/view/character-parts.test.mjs` ·
  `tests/view/headquarters-screen.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:55-58` To do, item 5 · `foundations/decisions.md:5246-5282` D-446, whose new words are Foundation entries, row 5 ·
  `foundations/decisions.md:14741-14755` D-540, whose new words are Foundation entries, row 1 · `foundations/decisions.md:461-477` D-550, whose new words are Foundation entries, row 8 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:85-155` Where the expected value comes from to Behaviour, not implementation · `guidelines/testing.md:375-392` Tests on a document imitation ·
  `guidelines/styleguide-browser-view.md` · src/browser/view/standing-figure.tsx (made by an earlier slice) ·
  `tests/view/headquarters-screen.test.mjs:625-690` the case of a character's card · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, and Operate the game with Playwright CLI
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing case first in `npm test -- tests/view/character-parts.test.mjs`;
  `npm test -- tests/view/headquarters-screen.test.mjs`; `npm test -- tests/view/send-card.test.mjs`;
  `npm test -- tests/invariants/test_browser_view_token_values.py`; `npm run typecheck`;
  `python -B .the-way/elements/common/foundation_check.py`; the walk, headless
- **Depends on:** Slice 16 · Foundation entries, rows 1, 5 and 8

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Poza sceną postać nosi to, co pokazują kafelki jej wyposażenia, także w czasie wyprawy ręcznej; scena pokazuje to, co postać ma w tej wyprawie. — D-540

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-540, with the sentence that outside the scene the figure wears what the tiles of its gear show, in the scene what it has in that run and in a fight what the turn shown leaves — D-540
- Foundation entries, row 5 — 5. D-446 — D-446
- Foundation entries, row 8 — 8. D-550 — D-550

From slice 16: the doubles for the canvas and the picture load that jsdom lacks stand in tests/view/page-document.mjs.
