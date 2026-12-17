# Slice 13 report: the decision lines of `shared-controls`, `item-details` and `resurrection-plaque`

**Status:** done

## Commits

- `8c4d53ed` test: :memo: the decision lines of the shared controls, item-details and resurrection-plaque tests quote the sentences where they now stand (base `cd394caa`)

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/shared-controls.test.mjs` | 14 | 14 |
| `tests/view/item-details.test.mjs` | 1 | 1 |
| `tests/view/resurrection-plaque.test.mjs` | 1 | 1 |

All 16 changed lines are `// decision:` comments. `git diff -U0` shows no other changed line. No test, assertion, expected value or code was touched.

## What each line now quotes

- `shared-controls.test.mjs:148`, `:1254`, `:4051`, `:4107`, `:4203`, `:4252`, `:4328` (D-44, the paragraph of the kinds of their own): the sentence now reads "...buttons of kinds of their own: the dashed button, ...; the item tile, ...; and the explanation button, a pill of text that opens an explanation." The places (the closed „+ nowa postać” after the cards on Siedziba, the tile of an item in the chest, the plaque of the resurrection) are gone from the quotation.
- `shared-controls.test.mjs:507`, `:561`, `:599`, `:1000` (D-44, the button of a cell of the body row): the clause "of which the cells of temperature, satiety and nature energy are built (D-337)" is removed. Lines 507, 561 and 599 quote the full sentence as D-44 now states it. Line 1000 quotes the sentence's opening clause only, "Besides the kinds above, the button has the kind of the button of a cell of the body row", which is still a word-for-word part of the sentence.
- `shared-controls.test.mjs:913` (the health cell): was D-44 "The health cell is of that kind too (D-337)." That sentence no longer stands in D-44 or anywhere in `foundations/decisions.md`. It now quotes D-509, binding sentence: "The cells of temperature, satiety, health and nature energy are buttons of the kind of a cell of the body row (D-44)."
- `shared-controls.test.mjs:852` (D-40, bars of the body row): now quotes "The bar of the button of a cell of the body row (D-44) has its track in `highlight`, and its fill in `text-strong` stands white, though it is no text."
- `shared-controls.test.mjs:1525` (D-279): the reference now reads "the bar of the answer to a request for a password-reset link (D-222)".
- `item-details.test.mjs:102` and `resurrection-plaque.test.mjs:27` (D-40, first paragraph): the clause "and the lines of a bracket of a condition" is removed.

## Checks

- `node --check tests/view/shared-controls.test.mjs` — exit 0
- `node --check tests/view/item-details.test.mjs` — exit 0
- `node --check tests/view/resurrection-plaque.test.mjs` — exit 0
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 40 errors, none at a line of these three files. Before the change it listed 56 errors, 16 of them at lines of these files. The 40 that remain are all `decision:` lines of other files, listed below for the later slices.
- No `npm test` and no `npm ci` were run: the handoff's Checks name neither for this slice, and the full gate is held back.

## Own-work check (section 3)

- Requirement: every `decision:` line of the three files quotes a binding sentence of its decision, word for word, where that sentence now stands, and no test or assertion changes.
- Check: the foundation check, filtered to the three files, and `git diff` restricted to the 16 changed lines.
- Result: the foundation check no longer lists any of the 16 lines. The diff changes only `// decision:` comments.

## Remaining errors of the foundation check, for later slices

Each is a `decision:` line in a file of a later slice; none is in this slice's *Change*. Listed by file and line:

- `tests/view/body-row-cells.test.mjs`: 174, 276, 277, 319, 320, 381, 382, 410, 468
- `tests/view/character-screen.test.mjs`: 1362, 1408, 1564
- `tests/view/condition-window.test.mjs`: 757
- `tests/view/end-question.test.mjs`: 259
- `tests/view/end-window.test.mjs`: 611
- `tests/view/headquarters-screen.test.mjs`: 726, 1584, 1747, 2209, 2210, 2364, 2366
- `tests/view/menu-bar.test.mjs`: 471
- `tests/view/previous-save.test.mjs`: 1041
- `tests/view/program-list.test.mjs`: 112, 216, 580
- `tests/view/program-panel.test.mjs`: 1431
- `tests/view/rule-editor.test.mjs`: 483
- `tests/view/rule-window.test.mjs`: 540
- `tests/view/run-header.test.mjs`: 208, 209, 626, 627, 679
- `tests/view/scene.test.mjs`: 987
- `tests/view/send-card.test.mjs`: 301, 424
- `tests/view/trip-plan.test.mjs`: 505
- `tests/view/world-area.test.mjs`: 750

Output of the check is kept at `a scratch file outside the repository` (and the base run at `...\scratchpad\fc-base.txt`).

## Choices made

- Line 913: the sentence of D-44 no longer exists, so the line now quotes D-509's binding sentence and not its Rationale sentence "The health cell is a button of the kind of the other cells…", which the check does not read as binding. Rejected: keeping D-44 with the old sentence (the check flags it) and quoting the Rationale sentence (not binding). Cost if wrong: the check would flag line 913 again; it does not now.
- Line 1000: quoted the opening clause only, not the full sentence. Rejected: the full new sentence, which would also pass; it is longer and the shorter quote is enough. Cost if wrong: none found by the check.
- The decision's Verification of D-509 and D-44 was not changed. The check raised nothing about it, and this slice's *Change* does not name the decisions file.

## Unread material

- `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md`: read lines 50–55 only (item 7 at line 52). The rest of the frozen task was not needed for comment-only work.
- `tests/view/shared-controls.test.mjs`: read in full only the lines that carry the quoted decisions (148, 507, 561, 599, 852, 913, 1000, 1254, 1525, 4051, 4107, 4203, 4252, 4328) and the range 140–190. The other ranges named by the handoff (500–610, 845–860, 905–920, 990–1005, 1245–1260, 1515–1535, 4040–4060, 4095–4115, 4195–4210, 4245–4260, 4320–4335) were read in part, through the lines above.
- `foundations/decisions.md`: read D-40 (5156–5178), D-44 (5230–5252) and D-279 (5674–5689) as the handoff names. The decision D-507, D-508 and D-509 were read as reaches (see below).
- `guidelines/styleguide-browser-view.md`: read whole (lines 1–1658, in three reads).
- `guidelines/testing.md` and `guidelines/coding.md`: read whole.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-507 (5769–5800), D-508 and D-509 (12921–12940): to find where the health-cell and body-row sentences now stand. What: the decisions of the destructive buttons, of the place of sentences about shared controls, and of the body row. Why: the quotations of lines 913 and 1000 had no place in the plan's ranges.
- `foundations/decisions.md` grep over the whole file for the quoted phrases: to locate each moved sentence.
- `.the-way/task-cycle/change/SKILL.md`, `.the-way/task-cycle/change/slice.md`: read whole, as the method says.

## Working copies

None made. No worktree, clone or prepared input was created; the scratch files are two foundation check outputs kept in the session scratchpad, named above.

## Other places that state what changed

- Search: each old quotation was searched for in `foundations/decisions.md` and in the whole `tests/view/` directory (via the foundation check and `grep`). The places I changed are only the 16 lines above.
- The same old quotations also stand in other test files, listed under "Remaining errors" above. Those are changed by the later slices, not by this one.
- Places in `foundations/decisions.md` that state the moved sentences (D-44's line 5247, D-509's binding sentence, D-40 line 5171, D-279 line 5685) were read, not changed.

## Defects left uncorrected

none

## Searches not found or unclear

- "The health cell is of that kind too (D-337)." — not found verbatim in `foundations/decisions.md`. The closest current sentences are D-509's binding "The cells of temperature, satiety, health and nature energy are buttons of the kind of a cell of the body row (D-44)." and its Rationale "The health cell is a button of the kind of the other cells…". The first was quoted; see "Choices made".
- "of which the cells of temperature, satiety and nature energy are built (D-337)" — not found in `foundations/decisions.md`; D-44 now reads "Besides the kinds above, the button has the kind of the button of a cell of the body row: …" without that clause.
- The foundation check listed no problem with the Verification of D-509 or D-44 for these lines, so no decision was changed.
