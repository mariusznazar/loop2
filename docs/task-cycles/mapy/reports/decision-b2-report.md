# Report — the human's decision on B2 written into D-504 and the styleguide, task `mapy`

**Status:** done with concerns

Worktree `the worktree of the task`, branch `task/mapy`, from `104363e1` to `1aedc104`. The pin of `.the-way` (`c81d2fa3`) equals the gitlink. Method: `.the-way/task-cycle/skill/foundation_step.md` with `.the-way/elements/decisions/skill/SKILL.md` (and its `read.md`, `decide_entry.md`, `template.md`, `elements/common/rules.md`, `elements/common/way_of_working.md`), read as files; for the styleguide sentence `.claude/skills/the-way-maintain-styleguide/SKILL.md` and `.the-way/product-guidelines/styleguide/SKILL.md`, as far as a change of one sentence needs them.

## Commit

| Commit | What |
|---|---|
| `1aedc10441f641d503e97db7006fe689aabe6000` | D-504 (`foundations/decisions.md`) gets the sentence of way a, a `tests:` clause, a new pair of examples, *Rationale* with the accepted cost and the measurement, and way b in *Rejected*; the rule „The screen Mapy” of `guidelines/styleguide-browser-view.md` says the same |

## The entry

### D-504 — How does the card „Wyślij na wyprawę” stand in the window of the computer layout? — `the cycle's`

Source: the human's decision, way a (the day advisor on behalf of Mariusz, with his authorization, 2026-12-12): „start a — układ zostaje, D-504 dostaje zdanie, że karta trzyma się okna po przewinięciu do niej […]”.

- **Meaning (English):** in the computer layout the card stands at the opening of the page of a map in the flow of the page under the picture of the region, and from the moment the page has scrolled it to the top of the window it is held there with its upper part whole, its result of a judging scrolling in its own area; on a page whose scroll ends before that, the card is never held, moves with the page and stands whole in the window at the end of the scroll.
- **Meaning (Polish):** w układzie komputera karta przy otwarciu strony mapy stoi w przepływie strony pod obrazem krainy, a od chwili, gdy strona przewinęła ją do górnej krawędzi okna, jest w oknie przytrzymana z całą górną częścią, a wynik oceny przewija się we własnym obszarze; na stronie, której przewijanie kończy się wcześniej, karta nie jest przytrzymana, przesuwa się ze stroną i na końcu przewijania stoi w oknie w całości.

The binding sentence added, word for word (the third sentence of the first paragraph):

> The hold and the upper part whole in the window begin at the moment the page has scrolled the card to the top of the window: at the opening of the page the card stands in the flow of the page under the picture of the region (D-327), its upper part reaching below the lower edge of the window where it is taller than the room the window leaves under the picture, and on a page whose scroll ends before the card reaches the top of the window the card is never held, moves with the page and stands whole in the window at the end of the scroll.

The two sentences before it stand unchanged, so both quotations of D-504 in `tests/view/send-card.test.mjs:2879`, `:2906` and `:2907` still stand in the binding sentences; no quotation breaks. The new sentence bounds them in time, as an exception written into the binding sentences.

*Verification* now names the tests by the clause `tests:` (the stylesheet's hold, the bound by the window's height, the card scrolling in itself, the column as tall as its row, the area of the result), as the template gives once the lines `decision:` stand; the pair of examples is for the part no test holds, where the card lies in a real window. The pair, word for word, for the description to quote under the entry:

- complies: in a window of 1280 × 720 px with three characters at the camp, on the page of Skraj lasu, whose left column is shorter than the card, the card at the opening under the picture of the region with the row of „Oceń na 12 ziarnach” below the lower edge of the window, and at the end of the scroll the whole card, from its tiles to its buttons, in the window; on a page that scrolls the card to the top of the window, the card held there from that moment with its upper part whole, and the twelve lines of an unfolded result of a judging scrolling in their own area under the buttons
- violates: the card held only within the height of the left column, so that „Wejdź jako {imię} →” leaves the window as the page scrolls on; a card taller than the window whose result of a judging runs below the lower edge of the window; at the end of the scroll of a page that never brings the card to the top of the window, the buttons of the card below the lower edge of the window

*Rationale* adds that at the opening the card stands where D-327 and the mockup place it, and, among what is accepted, that with a larger team in a window of 1280 × 720 px „Wejdź jako {imię} →” stands below the lower edge until the page scrolls, with the fixer's measurement (`reports/fix-whole-b2-measure.txt`) stated as the product's own, its conditions named (Chromium, page area 1280 × 720 px, a new account with three characters at the camp, hint of the tutorial standing, Skraj lasu) and its figures (card top 298 px, button 667–719 px, foot 731–786 px, 66 px a further character, scroll at most 87 px against 286 px needed, whole card at 211–720 px at the end of the scroll).

*Rejected* keeps its three ways and adds way b, the one the human's statement names: the card beside the picture of the region from the top of the right column — it changes the layout D-327 gives and departs from the mockup in the main layout, not taken before the human has seen the screen with the card under the picture, open as a later change.

No question against the answer was asked: the human took way a as offered, and the question of decision (fix report, B2) named its weak point anchored in the material; the conditions the human added concern the request's description, not the entry.

## The styleguide

`guidelines/styleguide-browser-view.md:1458`, the paragraph „Karta „Wyślij na wyprawę” (D-329, D-504)” of the rule „The screen Mapy”: the two sentences on the card held in the window now say that the card stands under the picture of the region (D-327), in the flow of the page at the opening, held from the moment the page has scrolled it to the top edge of the window; from then the upper part stands whole; at the opening the upper part reaches below the lower edge where it is taller than the room under the picture — with a larger team at 1280 × 720 px „Wejdź jako {imię} →” below it until a scroll — and on a page whose scroll ends earlier the card is not held, moves with the page and stands whole at the end of the scroll. The rule's *Bad* example („przytrzymana tylko w obrębie lewej kolumny strony, wyższa od okna albo z wynikiem oceny wychodzącym poza dolną krawędź okna”) and the rule „A change is checked in both layouts” (line 1000) stay true and were not changed.

## Checks

| Check | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | „0 errors” |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | „0 error, 0 warn, 128 info” |

Not run: the full gate (`npm test`), held back by the handoff.

## Concerns

1. **D-329's first paragraph** says the card stands „held in the window while the page scrolls”, and its *complies* example „staying in the window while the page scrolls”, with no bound in time. D-504 derives from D-329 and now gives the bound, so the two do not collide, but a reader of D-329 alone meets the promise B2 was about. I left it, as the handoff bounds me to D-504 and the styleguide; whether D-329 gets „(D-504)” or a short bound is for the orchestrator.
2. **A code comment states the old promise:** `src/browser/maps-screen.css:300-305` says that where the left column is lower „the card, never taller than the window, stands whole in it already (D-504)” — true at the end of the scroll, not at the opening. The handoff forbids code changes; a comment fix for the return step or a later fix.
3. **Way c** (a lower picture or more compact tiles), which the question to the human also offered, is not in *Rejected*: the human's statement names only way b, and the handoff names b alone. Adding c with its cost („holds for three characters and not for four”) would be one clause; it is the orchestrator's call.
4. The measurement in *Rationale* is a single walk with hint 1 of the tutorial standing in the card; whether the hint takes height in the card was not checked by me.

## Unread material

- `foundations/decisions.md`: read whole D-504, D-327, D-329; the index of my selection (`decision_index.py --section "Screen Mapy and Siedziba" --part browser-view --decision 504 --decision 329 --decision 327`, 440 lines) was searched for „window” and „scroll”, not read whole; D-331's binding sentence was read from that search. No other decision read whole.
- `guidelines/styleguide-browser-view.md`: lines 985–1004, 1404–1409 and 1450–1462 only.
- `.the-way/product-guidelines/styleguide/template.md` and `product-guidelines/template.md`: not read (a change of one sentence of a rule whose decisions line already names D-504 and D-327).
- The decisions element's `examples.md` and the-way's example entries: not read.
- Reports: `review-whole-report.md` whole; `fix-whole-report.md` lines 1–84 and its B2 hits; `review-whole-fix-report.md` its B2 hits only; `fix-whole-b2-measure.txt` whole. Screenshots of the measurement: not opened.
- Code: `src/browser/maps-screen.css:296-311`, `:525-556`; `tests/view/send-card.test.mjs:2870-2947`.

## Searches not found or unclear

- `D-504` over every tracked file outside `.runs/`: the entry, two lines of the styleguide's *Decision* fields, line 1458, two code files and `send-card.test.mjs` — all read.
- `held in the window|in the window while|stays held|scrolled .* to the top|top of the window|przytrzyman` over `foundations/`, `guidelines/`, `src/browser/AGENTS.md`, `.claude/skills/`: D-329 (concern 1), D-331 (opens the page at the top of the window, consistent), D-274's bar of tabs (unrelated), the styleguide lines 1000, 1407, 1458. Nothing in the skills.
- Whether the page of a map with a left column taller than the window holds the card as the new sentence says was not walked by me; it follows from the stylesheet (sticky with the column stretched to its row) and from the earlier walks' reading, not from a measurement of mine.

## Fix of the review's finding

Finding 1 of `reports/decision-b2-findings.md` (D-329 still promised the hold with no bound). Commit `d91c1b1ead0ecc8831a35045cb5c76a26cfe9689`, `foundations/decisions.md` alone, text only.

- **Way taken:** the reviewer's second way. The first, „(D-504)” inside D-329's binding clause, would break four quotations of D-329 that run through „held in the window while the page scrolls, and holds from the top …” (`tests/view/send-card.test.mjs:273`, `tests/view/shared-controls.test.mjs:2556`, `tests/view/account-screen.test.mjs:4399`, and the longer ones in `send-card.test.mjs`), so D-329's binding sentences are unchanged.
- **D-504:** its third sentence ends „; here this decision prevails over D-329, which holds the card in the window while the page scrolls.”, the form D-506 uses for D-439; *Relations* reads `derives from D-329 · narrows D-329`. D-504 keeps `derives from` since it still serves D-329's card, and adds `narrows` for the area where it goes against D-329's unbounded hold. No other entry pairs the two relations to one decision. The foundation check accepts it, but a reviewer may prefer `narrows D-329` alone.
- **D-329's complies example** now reads „the card framed in `accent` beside „Cel”, staying in the window while the page scrolls on from the moment the page has scrolled it to the top of the window (D-504)”. Its *Rationale* and *Rejected* say nothing about the hold, so they are unchanged.
- D-504's quoted sentences 1 and 2 stand unchanged; no quotation breaks. The styleguide already says what D-504 says and was not changed. The reviewer's Minor findings were not touched.
- The added clause and the example's bound are part of the entry marked `the cycle's`, from the same source: the human's decision, way a.

| Check | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | „0 errors” |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | „0 error, 0 warn, 128 info” |

Unread for the fix: `reports/review-decision-b2-report.md` (only the findings file, which quotes the finding). Searches: `decision: D-329 "The card` over tracked files outside `.runs/` found the quotations above.

## Working copies

- `.runs/decision-b2` held, for the fix, the outputs of the two checks and the commit message; removed by its full path. Before that it held the decision index, the outputs of the two checks and the commit message file; removed by its full path after this report. Nothing kept in `reports/` beyond this report.
