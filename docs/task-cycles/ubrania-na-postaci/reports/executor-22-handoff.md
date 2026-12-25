# Handoff: executor of slice 22 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-22-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-22/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-389: `foundations/decisions.md:12583-12648` (the plan's 12598-12672 is of its base)
- D-445: `foundations/decisions.md:5222-5240` (the plan's 5222-5245 is of its base)
- D-600: `foundations/decisions.md:6133-6150` (the plan's 6148-6166 is of its base)
- agent-workflow: `foundations/part_map.md:143-160` (the plan's 143-161 is of its base)

## Your section of the plan, word for word

### Slice 22 — The style guide and the stylesheets speak of the layers

- **Goal:** the style guide says what the screens now draw: the model files of the mage's style and the way
  its materials are joined, the outfit choice of the drawings page, the picture band, the figure, the
  portraits and the met archetype drawn from the layers and the shared part with its stylesheet, in place of
  the standing sheet; no rule of it changes its meaning. The selectors `.camp-member img` of
  `src/browser/styles.css` and `.character-figure img` of `src/browser/character-screen.css`, which meet no
  element since Slices 16 and 18, are gone with the words of the comments that spoke of them. The walk is
  one look at Siedziba and Postać: the fire of the band and the figures still move, and stand under reduced
  motion.
  From slice 11: the line of "The screen of a map run" that says only a described movement may make the mage a figure of several pictures now holds for standing and running too.
  From slice 17: lines 166-175 of the styleguide describe the picture on a character's card only as the idle sheet.
  From slice 18: the comment of `character-screen.css` near lines 273-280 says the box holds the idle sheet, and the rule `.character-figure img` meets nothing now.
  From slice 19: the rule "No value in place of a design token", near lines 165-174, says `character-portrait.tsx` takes the file name of the standing sheet from `scene.ts`, which is now false; `tokens.css` near line 128 and the `Source:` comments of the `*-sheet-width/height` tokens speak of the idle sheet drawn in the field.
- **Change:** `guidelines/styleguide-browser-view.md` · `src/browser/styles.css` ·
  `src/browser/character-screen.css`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/spec.md:212-216` 11. Beside the choice · `foundations/decisions.md:12598-12672` D-389, whose new words are Foundation entries, row 3 ·
  `foundations/decisions.md:5222-5245` D-445, whose new words are Foundation entries, row 4 · `foundations/decisions.md:6148-6166` D-600 · `foundations/part_map.md:143-161` agent-workflow · `guidelines/coding.md` ·
  `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:105-192` No value in place of a design token ·
  `guidelines/styleguide-browser-view.md:850-961` The drawings page, Sections of screens, and A stylesheet of its own for each screen and each shared part ·
  `guidelines/styleguide-browser-view.md:1638-1783` The style of the mage and of the wolf, The screen Siedziba, and The screen Postać ·
  `guidelines/styleguide-browser-view.md:1784-1828` The screen Mapy ·
  `guidelines/styleguide-browser-view.md:1868-1937` The screen of a map run ·
  `.the-way/product-guidelines/styleguide/SKILL.md` · src/browser/standing-figure.css (made by an earlier slice) · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, and Operate the game with Playwright CLI
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** `npm test -- tests/invariants/test_browser_view_token_values.py`;
  `npm test -- tests/view/camp-picture.test.mjs`; `npm test -- tests/view/character-screen.test.mjs`;
  `git grep -nE 'camp-member img|character-figure img' -- src guidelines`, which prints nothing;
  `python -B .the-way/elements/common/foundation_check.py`; the walk, headless
- **Depends on:** Slice 21 · Foundation entries, rows 3 and 4

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — 3. D-389 — D-389
- Foundation entries, row 4 — 4. D-445 — D-445
