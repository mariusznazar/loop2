# Report — the plan's Foundation entries

- **Status:** done with concerns
- **Base:** 089ac980d · **Commit:** c32fb13eb9a9701108fc2266a866defbb689d7eb
- **File changed:** `foundations/decisions.md` (+99 / -26)

## For the orchestrator, first

1. **Slice 1 has three more quotations to change than the plan says.** D-536 stood at 575 of the 600 words allowed, so rows 4, 6 and 7 did not fit. Its last paragraph, on the bar of tabs, moved word for word into the new decision **D-1193**. Three lines `decision: D-536 "In the phone layout, a bar of tabs …"` have to name `D-1193` with the same quotation: `tests/view/tutorial-step-place.test.mjs:217`, `:227` and `tests/view/tutorial-step.test.mjs:1098`. Both files are in slice 1's *Change*.
2. Four lines quote the old sentence of D-482 "A step or a window lies over the screen (D-40) and moves nothing.": `tests/view/tutorial-step.test.mjs:512`, `:924` (slice 1), `tests/view/tutorial-window.test.mjs:176`, `:376` (slice 4). The quotation without its full stop is a part of the new sentence.
3. Until then the foundation check ends with exit 1 and exactly these 7 errors. The other quotations of D-536 still stand, since the new words were put after the quoted ones.
4. D-536 now has exactly 600 words. A later slice or the return step can add no word to its binding sentences without taking one out or splitting off a part.

## Entries

All new entries stand at the end of the section "Tutorial". The pairs of examples written for rows 1-7 stand only until tests of the slices hold the sentences; the return step then takes out the pairs and the unchecked parts a test holds.

| Entry | Row | Mark | Meaning (EN) | Znaczenie (PL) |
|---|---|---|---|---|
| D-1190 (new) | Foundation entries, row 1 | `row 1`; its `narrows D-482` is `the cycle's` | At a closed editing with a group of eight or more rules, the tutorial advises splitting it so that the program acts as before, and changes nothing itself. | Gdy po zamknięciu edycji w grupie jest co najmniej osiem reguł, samouczek radzi ją podzielić tak, by program działał jak przedtem, i sam niczego nie zmienia. |
| D-1191 (new) | Foundation entries, row 2 | `row 2`; its `narrows D-482` is `the cycle's` | When at least three rules that fill a whole group stand in a row in a second place too, the tutorial advises making a function of them. | Gdy co najmniej trzy reguły wypełniające całą grupę stoją pod rząd także w drugim miejscu, samouczek radzi zrobić z nich funkcję. |
| D-1192 (new) | Foundation entries, row 3 | `row 3` | One closing of an editing brings at most one hint on the layout of the program: common condition, same rules, long group. | Jedno zamknięcie edycji daje najwyżej jedną podpowiedź o układzie programu: wspólny warunek, te same reguły, długa grupa. |
| D-536 | Foundation entries, row 4 | `row 4` | On the phone the frame of a later step takes the place at the bottom of the window first. | Na telefonie ramka podpowiedzi późniejszej chwili staje najpierw przy dole okna. |
| D-482 | Foundation entries, row 5 | `row 5` | On the phone the page has blank room at its end while such a hint lasts, so that everything there can be scrolled above the frame. | Na telefonie strona ma na końcu puste miejsce, aż podpowiedź zniknie, więc wszystko da się wysunąć nad ramkę. |
| D-536 | Foundation entries, row 6 | `row 6` | The frame keeps off an open sheet and its buttons, and the hint waits for its closing where there is no room above it. | Ramka nie zasłania otwartego panelu ani jego przycisków, a gdy nie ma nad nim miejsca, podpowiedź czeka na jego zamknięcie. |
| D-536 | Foundation entries, row 7 | `row 7` | Where the frame at the bottom would cover the element, the page scrolls once, only as far as brings the element above the frame. | Gdy ramka przy dole zasłoniłaby element, strona przewija się raz, tylko tyle, by element znalazł się nad ramką. |
| D-1193 (new) | no row | `the cycle's` | What a bar of tabs stuck to the top of the window lies over counts as out of the window; moved from D-536, meaning unchanged. | To, co na telefonie przykrywa pasek zakładek u góry okna, liczy się jako poza oknem; przeniesione z D-536 bez zmiany znaczenia. |
| D-810 | no row | `the cycle's` | Its step stands on Programy without a map run "as the steps of D-1190 and D-1191 do and unlike the other steps of a later moment"; the description of its tests left *Verification*. | Podpowiedź „Wspólny warunek” nie jest już jedyną, która stoi na Programach bez trwającego przejścia; robią to także dwie nowe. |

**The precedence over D-482 in D-1190 and D-1191.** D-482 has a step of a later moment stand "while the map run goes on"; the two new steps stand on Programy with no map run too, as the step of D-810 does. The accepted task gives the outcome: To do 4, „Obie podpowiedzi sprawdza się w tej samej chwili co „Wspólny warunek”: gdy zamyka się edycja reguły albo grupy, na ekranie Programy i w przejściu, także w programie obozowym”, and question 4, „Po zamknięciu edycji reguły albo grupy, na Programach i w przejściu, bez zatrzymywania gry”.

**The pair of D-1193, moved word for word from D-536:**

- complies: a step of a first visit on a phone taking, of two scrolls that hold its frame, the one that leaves less of its element under the bar of tabs
- violates: a step in the computer layout scrolling its element out from under a bar of tabs

The pair of D-810 is the one it had.

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` before any edit: exit 0, 0 errors.
- The same after the entries: exit 1, 7 errors, all of them the quotations in tests listed above and none about an entry. Two earlier runs also reported D-536 over 600 words (612, then 605); mended.
- Not run: the product's tests and the full suite, and no browser, by the handoff's boundary and the limits of this computer.
- **Own-work check:** the requirement most likely missed was that the new sentences fit the limits of the template with no other meaning dropped. The check above counts the words, and the diff shows the earlier sentences of D-536 kept, save the added clause of row 4 and the reference "(D-1193)".
- No walk: the change alters no behaviour of the product, only entries.
- Long measurements left to the orchestrator: none.

## Choices

- The bar of tabs was split off D-536. Rejected: splitting off the scroll of a later step or the new rows, which the task places in D-536. Cost if wrong: one entry to merge back.
- Parts of To do that rows 1-3 and their sources do not carry stay out of the entries: the hint moving to the next group that fits (To do 5), a drag bringing no hint (To do 4), a standing hint kept at a closing (P-7 of the plan). Rejected: writing them in, a meaning no row gives. Cost if wrong: a sentence to add.
- The entries say that these answers came from the agent that advises the author and that he has not confirmed them, as D-1141 does. Rejected: leaving it out, which would read as the author's own choice.
- *Verification* of D-810 lists as unchecked also parts that tests seem to cover without a line `decision:` (where the step stands, that it comes once), as the template asks. I read the names of those tests and not their bodies. Lines `decision:` in `tests/view/tutorial-shared-condition.test.mjs` and `tests/view/program-panel-advice.test.mjs` would let the return step shorten it.

## Other places that state what changed

Searched over the files git lists, without `.the-way`: `D-482`, `D-536`, `D-810`, "moves nothing", "przesuwa", "lengthen", "under its element", "bottom of the window", "later moment", "bar of tabs", "blank", "other steps of a later moment".

- Changed: `foundations/decisions.md`, D-810, as above.
- Named only, outside this *Change*, covered by the plan:
  - `src/browser/view/controls/react-tutorial-step.tsx:8-20`, `:172-178` and `:280`: the page moving nothing, its length, the order of places, the scroll of a later step (slices 1 and 3)
  - `src/browser/styles.css:2304` and `:2316`: the same on moving nothing and on the length of the page (slice 3)
  - `guidelines/styleguide-browser-view.md:1049`: the example with the frame under its element (slice 4)
- Named only, not in the plan: `guidelines/styleguide-browser-view.md:1047`, the list *Decision* of "Hints of the tutorial", names D-536 and not D-1193, where the bar of tabs now stands. Slice 4 changes that section.
- Repeated code: none.

## Rest

- **Reach beyond the dispatch:** in `foundations/decisions.md`, for the search of collisions, the entries of the section "Tutorial" and D-40, D-276, D-280, D-288, D-334, D-370, D-501, D-503, D-515, D-533, D-547, D-987, D-991, D-1100, D-1140 to D-1146, of which D-40, D-276, D-280, D-288, D-334, D-370, D-501, D-503, D-515, D-533, D-547, D-987, D-991, D-1100, D-1220 and D-1221 only in part, mostly their binding sentences. The one collision found is the precedence over D-482 above.
- **Working copies:** `.runs/foundation/` in the worktree held the index, an output of the check and three scripts; removed.
- **Unread material:** none of what the handoff names.
- **Questions:** none.

**Searches not found or unclear:**

- The plan and the handoff do not say that D-536 stood at 575 of the 600 words the decisions' template allows, so its three rows forced the split into D-1193 and three more changed quotations in slice 1.
