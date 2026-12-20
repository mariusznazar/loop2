# Report of executor 23 (slice 23, make-change)

**Status:** done with concerns (the concerns are three places outside my *Change*, named below; no check failed)

## Commits
- `031d69cf` docs: write the section of the screen Wiedza in the styleguide and name the tile of a thing and the dot of a tab
- `e5d3a7cf` docs: remove a trailing space in the styleguide

Files: `guidelines/styleguide-browser-view.md` (the main change; net about 70 lines fewer because of the compacted table), `guidelines/coding-browser-module.md` (+3/-2).

## What was done
- Section „The screen Wiedza” rewritten: *Decision* now D-416 · D-531 · D-534 · D-535 · D-276 plus the old ones, one line with the five files and `knowledge-screen.css`, ten rules with reasons (grid and columns, card beside the grid, first tile picked, card in the sheet, step tiles, tree row, branch, folded trees at entering, roles of the counters, plaque and dot). The sentence „Reguł, których nie mówi decyzja ani inna reguła ogólna, ten ekran nie ma.” is gone from this section (the one of Programy has other words and stays). Rules 31 to 35 are not restored in the old wording; what the mockup draws alike (line `divider` between rows, names in `text-strong`, „· {n} stopni” in `text-label`, description under the branch name, indent in the computer layout) stands in the new rules.
- General rules changed: Roles table (`page`, `discovery`); „Every background with its text” (plaque exception); „Contrast of every pair” (a bullet for the plaque and the dot, the sheet of the card of Wiedza among the blocks with no shadow and no dimming, both places); „States of shared controls” (four kinds always on `highlight`, a new entry for `thing-tile`); „The kitchen-sink page” (the tile with its four states, the tab with its dot); „A stylesheet of its own...” (columns of Programy only); „Main button, secondary action and tab” (the dot beside the name of a tab); „Section headings, group headings and cards” (the example with „Zrozumienie”, the headings of the areas and the groups of Wiedza gone); „A block over the screen closes where the click lands” now holds the sheet rules moved from „The screen Siedziba” (layer under the sheet, height and sliding in, closing on scroll and layout change, focus back to the opener); the three bullets are removed from Siedziba, which keeps the desktop placement of the window, the second click of an open tile in the computer layout and the focus to the tab „Skrzynka” where the tile is gone.
- `coding-browser-module.md`, „Kontrolki i ich aktualizacja”: the kind `thing-tile` (D-535) and the dot of a tab by `fresh` (D-416).
- Q6: to make room I compacted the padded rows of the table „Roles” (runs of spaces only, no word changed; about 4 200 characters) and shortened the repeated „error / empty / loading nie dotyczą” sentences of the entries of the slot tile, the item tile and the explanation button (no rule dropped). The four guideline files stand at 126 845 tokens (base 126 864).

## Checks (command, exit code)
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — 0, "0 errors" (also none of the six expected errors showed; they are not mine).
- `python -B .the-way/instruction-files/check_instructions.py` — 0 ("0 error, 0 warn, 128 info").
- size command of the slice — 0, printed 126845 (≤ 127000).
- `rg -U "Karta\s+„Zrozumienie”"` over `git ls-files` — no match, 0 on the search itself.
- `rg -U "Reguł,\s+których\s+nie\s+mówi\s+decyzja\s+ani\s+inna\s+reguła\s+ogólna,..."` — no match at all, not even in Programy: the Programy sentence reads „ani reguła ogólna” (without „inna”), so the slice's expectation "prints only the section of Programy" does not hold for this pattern; the pattern misses it and matches nothing. Mismatch of the slice's check, not of the text.
- `git diff --cached --check` — clean after the second commit.
- The full gate (`npm test` without a file) was not run, as held back.

## Own-work check
- Requirement most likely unmet: Q6 limit (≤ 127 000) while the section grows, and that no rule of the section says something the code does not. Check: size command (126845) and a reading of each new rule against `knowledge-screen.css`, `knowledge-kind-tab.tsx`, `knowledge-view.tsx`, `knowledge-trees.tsx`, `react-button.tsx` and `styles.css`. It showed: `knowledge-tree-branches` is `text-label` (the old rule 33 said `text-secondary`; I wrote the code's colour), the sticky offset of the card comes from the bar height token (not a number), and the clicked tile stays picked across a change of layout.
- Walkthrough: the change alters no behaviour a user sees in the running product (two files of text); no walk made.

## Mismatches between the slice and the code (decisions of mine)
1. The goal says the group heading „od poziomu {n}” of Wiedza goes. In the code `knowledge-branch-tier` still carries the class `group-heading` (`knowledge-trees.tsx`, line 116), so the rule „Section headings, group headings and cards” still lists it, written as „od poziomu {n}” przy gałęzi ekranu Wiedza. Cost if wrong: one clause to delete; if the code should drop the class, that is a code change outside this slice.
2. The goal says the columns of Programy and Wiedza stay "as the code stands". `src/browser/styles.css` lines 256 and 267 still hold the selector `.screen.knowledge-areas`, but nothing draws it (`tests/view/knowledge-view.test.mjs:231` asserts no such element). I wrote the rule with the columns of Programy alone, since a guideline that names a dead selector would keep it alive. Cost if wrong: one word back.
3. The slice's pattern for the sentence of Programy (see checks).

## Other places that state what changed
Searched: `Zrozumienie`, `Czynności ·`, `Przedmioty ·`, `Stworzenia ·`, `poznanych rzeczy`, `Programy i Wiedza`, `The screen Siedziba`, `trzy rodzaje`, „trzech rodzajach”, `kafel przedmiotu`, `fresh`, `kropk`, `Wiedz` in both guideline files; `The\s+screen\s+Siedziba`, `A\s+block\s+over\s+the\s+screen`, `styleguide-browser-view` over `git ls-files`.
- Changed in my files: all the places listed under "What was done"; plus „Mapy, Wiedza albo Postać” in „Two layouts and one threshold between them” (Wiedza has no areas now) changed to „Mapy albo Postać”.
- Named, outside my *Change* (not changed):
  - `src/browser/styles.css:256` and `:267` — the dead selector `.screen.knowledge-areas` and the comment above it (line 255, "The columns of Programy and Wiedza ... by the exception of D-421").
  - `foundations/decisions.md`, D-421, the sentence "the columns of Programy and Wiedza with their `@media`" — states what the code had before this task.
  - `src/browser/over-screen.css:1-10` — the header comment names the styleguide rule "The screen Siedziba" for the sheet; the sheet rules now stand under "A block over the screen closes where the click lands".
  - `guidelines/styleguide-browser-view.md` line about padding „w jego kolumnie programu i w Wiedzy” (rule on touch targets/offsets): not checked against the code, left as it was.
- Code taken over: none.

## Unread material
- `task.md` read: lines 20–50 (To do) and 98–105 (Q6), and line 147 (rules 31 to 35 text); I did not read *Foundation entries* rows 1, 2, 5, 6, 11, 12 as a table: I read D-416, D-531, D-534, D-535, D-533 and D-44 whole instead (rows 11 and 12 are not named by identifier in my handoff; I took them to be D-416/D-534/D-535).
- `git show 8a38c9fc:guidelines/styleguide-browser-view.md` lines 1647–1651 (old rules 31 to 35): not read; I used the summary in `task.md` line 147.
- The styleguide was read in the parts I changed and their neighbours (the Roles table, the rules named above, the Siedziba, Postać, Mapy, Programy and Wiedza sections), not whole, though the handoff names it whole (it is about 160 000 characters).
- `.the-way/product-guidelines/styleguide/template.md`, `starting_rules.md`, `settle.md` and the other files of the method `the-way-maintain-styleguide` were not read: only its `SKILL.md`, because this slice's section holds no choice to settle with a human and the cycle's author writes the file from the task.
- `guidelines/testing.md` and `guidelines/coding.md` not read (only measured).

## Searches not found or unclear
- Foundation entries "rows 2, 11 and 12" of the task's table (cited in the slice's *Depends on* and *Goal*): the handoff does not name their identifiers; unclear which decisions row 11 and 12 are.
- Whether the invariant `understanding-order` belongs in the *Invariant* field of the section: the field says `none`; I left it so, since the invariant binds the simulation, not a rule of this screen.
- The pattern of the slice's check for „Reguł, których...” does not match the Programy sentence (see above).

## Working copies
`.runs/executor-23/` (scripts and extracts of decisions) — removed.

## Questions
none
