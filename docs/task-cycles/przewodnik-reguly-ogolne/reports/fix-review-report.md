# Report of the fix of the findings of the review of the whole change

**Status:** done

**Commits** (range from the reviewed head `f33157f7`):
- `30ff83f2` fix: the Verification of D-509, D-512, D-133, D-365 and D-514 names the tests; the flying icon's line restored; over-quoting lines cut back; nine D-402 lines removed; Rejected and Rationale of D-39 and D-40 (`foundations/decisions.md`, seven test files).
- `bf98ac91` docs: the table `## Roles`, the *Decision* fields and the references of the styleguide; the section Wiedza says it has no rules of its own (`guidelines/styleguide-browser-view.md`).
- `73055b80` docs: the comments of `src/browser/knowledge-screen.css` no longer cite the cut rules.

## Files changed

`foundations/decisions.md` (D-39, D-40, D-133, D-365, D-509, D-512, D-514), `guidelines/styleguide-browser-view.md`, `src/browser/knowledge-screen.css` (comments only), and tests (comments and `decision:` lines only, no code or expectation): `tests/view/account-screen.test.mjs` (-11 lines), `headquarters-screen`, `menu-bar`, `previous-save`, `program-list`, `scene` (+1 line, one message text), `world-area` (one comment).

## Findings, each as fixed

- **I1 fixed.**
  - D-509 *Verification* now has `tests:` for what `body-row-cells.test.mjs` and `shared-controls.test.mjs` hold: the number below its threshold in `danger`, health below 35; the scale with its three zones and its marker; the frame of the temperature cell; the bars and their tracks; the four cells as buttons of the kind of a cell of the body row. Only the pair on the frame "whatever the colour of the text inside it" is left, because no test asserts that.
  - D-512 *Verification* is `tests:` the icons of the drawing in `text-strong` (`world-area.test.mjs:750`); its examples are gone, since the test holds the sentence.
  - D-133 no longer says that no test holds the track and the fill: the `tests:` clause now holds "the track in `highlight` and the fill in `text` while unmet, through the real stylesheet" (`run-header.test.mjs:626`, `:678`), and the contrast is named as held by the invariant; its pair of examples is gone.
  - D-365 *Verification* adds "the icon on its plaque in `text-strong`" to its `tests:` and drops the violating example the test now holds; `tests/view/scene.test.mjs` regained the line `decision: D-365 "The icon on its plaque stands in `text-strong`, …"` in the test of the flight (comment only).
  - Check: `python -B .the-way/elements/common/foundation_check.py` exit 0, "0 errors" (it requires the two-way match between `tests:` and the lines).
- **I2 fixed.** The nine lines `decision: D-402` of `tests/view/account-screen.test.mjs` are removed (the lines that were at 657, 705, 896, 1318, 1671, 6539, 6610, 6741, 6863). The D-44 / D-514 quotations of those tests stay.
- **I3 fixed.** `guidelines/styleguide-browser-view.md` table: `highlight` + D-331, `text-secondary` + D-447, `panel` + D-509, after the carrying decision, as the finding says. I checked that each receiving decision's moved sentence names the role (D-331 `highlight`, D-447 `text-secondary`, D-509 "against `panel`").
- **I4 fixed.**
  - "States of shared controls": *Decision* + D-507 · D-514 · D-509; „Wciąganie…” now (D-514, D-401); the destructive list: „Zacznij od zera” (D-507, D-402), „Odrzuć” (D-173, D-507), „Restart” (D-507, D-311). The two references at the "awaiting control" sentences (D-44, D-402) stay, as D-44 still holds that sentence.
  - "A line at a text takes the colour of that text": *Decision* + D-510 · D-511 · D-331; the state bar (D-510), the lines of a bracket (D-511), the frame of the circle (D-499, D-331, D-149).
  - "Every background with its text": the practice bar's track (D-513, D-199); and, same cause, the requirement bar's reference `(D-40, D-133)` became `(D-133)` — D-40 no longer holds that sentence (a place the search showed, not in the finding).
  - "Contrast of every pair": green frame of the card (D-447, D-42); 2:1 track (D-42, D-513); zones and frame (D-509, D-42); `scale-marker` (D-509, D-42).
  - Kitchen-sink page: the form „Nie pamiętam hasła” with its answer now (D-45, D-222); D-222 added to that rule's *Decision*.
- **M1 fixed (settled by reading).** The cost after "—" is restored to the base's words and the new number is written as a pointer in parentheses: D-39 "as the bar of the practice of a tree (D-513) — one sentence of D-40", "as the bar of a requirement in the header (D-133) — one sentence of D-40"; D-40 "as the track of the bar of practice of a tree (D-513) — a sentence of this decision". The cost stays what the base meant.
- **M2 fixed.** D-40 *Rationale*: "a role of the kind text stands in a part of a drawing, the white fill of that bar"; "the blue and the red of the scale of temperature (D-509)". D-509 *Rationale* now carries the acceptance for the light core of the marker ("as it does in the bar of nature energy (D-40)"), as the base did.
- **M3 fixed.** `menu-bar.test.mjs:472` now quotes only the „Wyślij ponownie” sentence of D-514; `account-screen.test.mjs:1315` (the four-forms line) removed, the „Wyślij ponownie” line below it stays. D-44's quotation in the tests of the reset (`previous-save.test.mjs:1041`) and of the pull (`program-list.test.mjs:217`) stops after "`text-disabled`"; I did the same in the two „Wyślij ponownie” tests (`menu-bar.test.mjs:471`, `account-screen.test.mjs` the line after the removed one), which have no form either — the same over-quote, one clause.
- **M4 fixed.** D-514 *Verification* no longer says that no test holds the part; its pair of examples is removed (the four forms, „Wyślij ponownie” and the pull are named in `tests:` and hold their texts in `account-screen`, `menu-bar`, `previous-save` and `program-list` tests).
- **M5 fixed.** `scene.test.mjs:1013` message (D-365, D-43); `world-area.test.mjs:746` (D-512, D-43); `knowledge-screen.css` the two citations of the rule "The screen Wiedza" for the 12em column and for the breaking of lines are removed (the sentences keep their reasons; line 86 keeps (D-416, D-487)); the comment at line 9 cites the existing section and stays.
- **M6 not fixed, as the handoff says.** No reason was deleted or added. Reasons known to be unsourced: those the findings name, in the section "The screen Siedziba" — „Powód: gracz czyta aktualny czas.” (Objaśnienie plakietki, 300 px), „Powód: liczba w rogu jest obrazkiem.” (Podpis kafla), and the rules at the review's lines `:1489`, `:1494`, `:1496`, `:1499` of the styleguide (unchanged by this fix). I did not check the other reasons against their sources (no source was in my *Read*): I cannot extend the list beyond the findings' examples.
- **M7 fixed.** One sentence added to "The screen Wiedza", as in "The screen Programy": „Reguł, których nie mówi decyzja ani reguła ogólna, ten ekran nie ma.”
- **M8 fixed.** The shorter D-246 line at `tests/view/headquarters-screen.test.mjs:2211` removed; the longer one that begins with the same words stays.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (run after the edits, and the files then committed).
- `python -B .the-way/instruction-files/check_instructions.py` — "0 error, 0 warn, 136 info".
- `node --check` on `scene`, `world-area`, `account-screen`, `menu-bar`, `previous-save`, `program-list`, `headquarters-screen` tests — all passed.
- `npm test -- tests/view/<file>.test.mjs` for each of the seven files, one per call (the script takes exactly one file): all exit 0.
- Size of the five guideline files, characters ÷ 2.5: 119 922.8 tokens (at most 120 000; margin 77; was 119 860).
- Not run: the full gate (held back by the launch message); the walk through the running product (a fix does not repeat it).

## Own-work check

Requirement most likely not met: task item 7, "*Verification* każdej zmienionej decyzji nazywa testy jej zdań", for decisions this fix did not touch. Check: `foundation_check.py` enforces both directions between `tests:` and the lines `decision:`; it passed with the new lines (exit 0). A decision it does not flag could still have lines naming tests with no `tests:` text, but the checker covers that.

## Other places that state what changed

Searched: the words "no test holds" / "no invariant and no test" in D-133, D-514; references to D-40/D-39/D-44 for the moved sentences in the styleguide (`D-44`, `(D-40,`, `(D-39,`); citations of the rule "The screen Wiedza" in `src/` and `tests/`; "D-40, D-43" in tests.
- Changed: the places above. Named, not changed: styleguide references that name D-44 for what D-44 still holds (the awaiting control, `:312`, `:333`, `:346`, `:358`, `:381`, `:393`, `:754`, `:959`) and `src/browser/knowledge-screen.css:9`, `src/browser/view/knowledge-screen.tsx:2`, `tests/view/knowledge-screen.test.mjs:1` which cite D-416 or a section that exists.

## Defects left uncorrected

- `guidelines/styleguide-browser-view.md:358` "(D-44, D-222, D-279)" and `:381` "(D-44, D-39)": I did not check whether they point at a sentence that left D-44; they are outside the findings. Place only.
- Otherwise none.

## Unread material

The reviewer's full report `reports/review-whole-report.md` (no finding needed its evidence); the task document read through its items 1-11 by headings and items 6-9, 11 and 10 whole as printed; the styleguide read by ranges (table, the rules named in the findings, the Siedziba and Wiedza sections), not whole; `guidelines/testing.md`, `guidelines/coding.md` and the plan not read (the changes in tests are comments and lines `decision:` only).

## Searches not found or unclear

none

## Reach beyond the dispatch

`.the-way/elements/decisions/skill/SKILL.md` and `.the-way/task-cycle/skill/foundation_step.md` read (named in the handoff); `git show 27e72a9e:foundations/decisions.md` read for the base wording of D-39 and D-40 (M1, M2); the decisions D-45, D-222, D-331, D-447 read to confirm the references.

## Choices

- M1: kept the base's cost wording and wrote the new number as a pointer, rejecting the reading where the number names the carrier of the cost; if wrong, the cost words are the base's, which is the safer text.
- M3: shortened two further D-44 quotes (the „Wyślij ponownie” tests) beyond the lines named; cost if wrong: two lines that quote a shorter, still true prefix.
- D-133, D-509, D-512, D-514: removed pairs of examples that tests now hold; where no test holds a part (the frame colour independent of the text), a short pair stays in D-509. These are the cycle's wording in a foundation entry; the human accepts the remaining pair at the merge.

## Working copies

None made.
