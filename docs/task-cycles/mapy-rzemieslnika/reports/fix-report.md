# Fix of the findings of the whole-change review

**Status:** done

**Commits** (branch `task/mapy-rzemieslnika`, base f10b33b8, not pushed): `f20d5f7d` (I1), `25a56f39` (M1 to M7).

**Files (added / removed):** `balance/progression.mjs` 1/1; `tests/balance/progression.test.mjs` 4/1; `foundations/decisions.md` 8/22; `guidelines/coding-balance-instrument.md` 5/3; `tests/balance/craftwork.test.mjs` 2/0; `tests/browser/end-window.test.mjs` 1/0; `tests/sim/data.test.mjs` 1/0; `tests/view/map-lines.test.mjs` 1/0; `tests/view/order-header.test.mjs` 3/2; `tests/view/scene-frost-contrast.test.mjs` 5/4.

No number of the game or of a measurement changed.

## Findings

- **I1, fixed.** The sentence under the first table names the archetype for the practice ("the maps before it that were measured with a character of the same archetype") and for the programs ("that map's best program for that archetype, the best of the programs written for that archetype and for that map or a map before it"). One test looked for "before it, measured on seeds 1-8,", words the new qualification now parts; it looks for "of the same archetype, measured on seeds 1-8,". Cause of the changed expectation: finding I1, D-438 and D-427. No test was added for the wording. The whole new sentence stands at the end of this report.
- **M1, fixed.** The test of the fibre clothing has a line `decision:` with the second paragraph of D-982. With the mage's rule forced on the craftsman, the test of the stone and the flint failed too, on the list „Zabierz”, so it has the line as well. *Verification* now names as unchecked only a map before the one where the craftsman is met.
- **M2, fixed.** Both tests that compare the whole order also quote the second sentence of D-466, which holds the list. *Verification* names only the place of a map or a rung that a later change adds; the pair of examples stays.
- **M3, fixed.** The blank lines before D-448 and D-428 are back.
- **M4, fixed.** The comment now says that each case lays an order of its own on Las, so that it stands apart from the numbers of the order maps.
- **M5, fixed.** The rule names `REFERENCE_PROGRAM_ARCHETYPES` and says that a program counts only for a character of that archetype (D-427).
- **M6, fixed.** The last paragraph of D-368 says that in the phone layout three or more „Otwarte: {mapa} →” scroll in a box of their own, with „Restart” and „Zakończ” outside it. The browser test of that box quotes it. *Rationale* has the reason and the accepted cost, *Rejected* the ways of Q4.
  Since the binding sentences changed, the decision template asked for the old description of tests (`tests: …`) to go from *Verification*. I compared it with the tests that carry a line of D-368, most of them by reading, the rest by their names and the comment of what they catch, and found a test for each part, so none moved to the unchecked part. The unchecked part keeps what stood there: the menu bar and the row of warnings, the place of the sections, the scrolling.
- **M7, fixed.** The comment is wrapped again; its words are the same.

## Checks

The tests ran through the shared queue, one at a time; no measurement ran in the worktree.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/balance/progression.test.mjs` | 0 | 38 pass, final text |
| `npm test -- tests/balance/craftwork.test.mjs` | 0 | 23 pass, final text |
| the same with `existsOnMap` of `balance/craftwork.mjs` broken: the mage's rule forced on the craftsman | 1 | fails the test of the fibre clothing and that of the stone and the flint; the file was restored |
| `npm test -- tests/sim/data.test.mjs` | 0 | |
| `npm test -- tests/view/map-lines.test.mjs` | 0 | |
| `npm test -- tests/view/order-header.test.mjs` | 0 | |
| `npm test -- tests/view/scene-frost-contrast.test.mjs` | 0 | |
| `npm test -- tests/browser/end-window.test.mjs` | 0 | |
| `npm test -- tests/quality/test_quality_invariants.py` | 1, then 0 | first run: Prettier layout of the changed assertion in `progression.test.mjs`; formatted, then 8 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors, final text |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |

Not run, as the handoff says: the full gate, `progression --full`, the quick measurement of all maps. No check ran longer than 15 minutes.

**Own-work check.** Most likely unmet: M1's claim that the tests hold the sentence they now quote. The break probe above shows that both fail when the craftsman's half of it is broken. The foundation check confirms that each quotation stands in its entry. The new sentence of I1 was compared with `countingOn` and `takenBefore` by reading.

## Measurement files of the record

Not rewritten. One line in each differs from what the instrument prints now, the one that starts "Each map was measured with the practice and ranks": `executor-6-base-quick.md`, `executor-6-slice-quick.md`, `executor-9-quick-1.md`, `executor-14-quick.md`, `executor-18-quick.md`, `executor-18-second.md`, all in `reports/`. Their tables and numbers stand. A request that quotes this line takes the new one below.

## Other places that state what changed

- **The printed sentence:** searched "practice and ranks", "first solvings", "best program, the best", "maps before it, measured", "each by … best program". Changed: the assertion above. The skill `loop2-balance` does not quote the sentence and already names the archetype. The head comment of `balance/progression.mjs` says the same as the new sentence.
- **`REFERENCE_PROGRAM_ARCHETYPES`:** the skill and the head of `tests/sim/reference-programs.mjs` already say it.
- **The scrolling box:** `end-window.tsx`, `run-screen.css` and the styleguide already say it. D-370 is named below.
- **"No map of the data holds an order":** no other place.
- No code was taken over.

## Defects left uncorrected

- `foundations/decisions.md`, D-370, first sentence: the window's "buttons stay fixed while its middle part scrolls", with no word of the phone's box. The box does stay fixed and D-370 derives from D-368, which now gives the case. Not in the findings.
- `balance/progression-text.mjs:227`, the sentence under the comparison of walls: "brought out by manual runs of the maps before it, each with its best program" names no archetype, though for a wall measured with the mage the maps the mage does not measure give nothing (D-982). The same kind of fault as I1, in another sentence.

## Choices

- The archetype stands before "measured on seeds …", with one literal of a test changed. Rejected: the archetype after it, which keeps the literal and reads worse. Cost if wrong: one string.
- D-370 left as it is. Rejected: half a sentence there too, which asks for its description of tests to be compared and removed as well. Cost if wrong: one more edit.
- The cost of two columns of buttons in *Rejected* of D-368 reads "no cost to the product known", since Q4 keeps none.

## Reaches beyond the dispatch

`review-report.md` (search only), `executor-13-report.md` (search) and `executor-19-report.md` for the facts of M6; the tests with a line of D-368, for the comparison the template asks; `guidelines/coding.md` and `guidelines/coding-balance-instrument.md`, which `AGENTS.md` names for a change of code; `way_of_working.md` and `rules.md` of the-way.

## Unread material

- `task.md`, `plan.md` and `executor-6-report.md`: not opened; the findings and the entries gave what the fixes needed.
- `cycle.md`: only Q1 to Q4 and the lines beside them.
- `foundations/decisions.md`: D-368, D-427, D-428, D-438, D-448, D-466 and D-982 whole, D-370 in its binding part.
- `guidelines/testing.md`: only the sections on changing an existing test and on the test files in the gate. `guidelines/coding.md`: some long lines cut at 900 characters.
- The files changed were read around the change, not whole.
- `examples.md` of the decisions element and the skill `maintain-coding-guidelines`: not opened. Of the guidelines template, the first 60 lines.

**Searches not found or unclear:** none.

**Working copies:** none; scripts and logs lie in the session's scratchpad.

## The new sentence, as printed

Put together from the string in `balance/progression.mjs` and the counts of `executor-18-quick.md`, not from a new measurement:

> Each map was measured with the practice and ranks from the first solvings of the maps before it that were measured with a character of the same archetype, each by that map's best program for that archetype, the best of the programs written for that archetype and for that map or a map before it in the order of the game maps' data, and with the stock its program takes and the gear it names, put on from that stock, both brought out by manual runs of solved maps, a craftsman's thing as its ingredients, from which it is made (Skraj lasu: no manual run; Las: 2 manual runs; Las — głębiej: 4 manual runs; Las — wataha: 4 manual runs; Las — głębiej II: 4 manual runs; Las — głębiej III: 4 manual runs; Las — głębiej IV: 4 manual runs; Las — wyręb: 5 manual runs; Las — wyręb II: 5 manual runs; Pustkowie: 3 manual runs; Pustkowie — legowisko: 3 manual runs; Pustkowie — legowisko II: 3 manual runs; Pustkowie II: 3 manual runs; Pustkowie III: 3 manual runs; Zbocze: 106 manual runs, the stock not gathered in full; Zbocze — grań: 9 manual runs; Zbocze — grań II: 9 manual runs; Zbocze — grań III: 9 manual runs; Zbocze II: 100 manual runs, the stock not gathered in full; Zbocze III: 100 manual runs, the stock not gathered in full; Las — polana: 15 manual runs; Las — polana II: 15 manual runs; Zbocze — rumowisko: 15 manual runs; Zbocze — rumowisko II: 15 manual runs; Zbocze — przełęcz: 15 manual runs; Zbocze — przełęcz II: 15 manual runs; Las — wilczy trop: 15 manual runs; Las — wilczy trop II: 15 manual runs; Las — matecznik: 100 manual runs, the stock not gathered in full; Las — jar: 4 manual runs; Martwa strefa: 5 manual runs; Martwa strefa II: 5 manual runs; Martwa strefa III: 5 manual runs; Las — jar II: 15 manual runs, the stock not gathered in full; Las — jar III: 5 manual runs; Las — wataha II: 4 manual runs; Las — wataha III: 15 manual runs, the stock not gathered in full).
