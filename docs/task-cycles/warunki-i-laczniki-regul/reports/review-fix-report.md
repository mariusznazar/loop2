PASS 8362b317e0d6012bd31569feccca1c97d78c97c5

# Review of the fix — warunki-i-laczniki-regul

Range de129b92..8362b317 (4 commits, 16 files), reviewed in the worktree
`the task's worktree`; `git rev-parse HEAD` gave
8362b317e0d6012bd31569feccca1c97d78c97c5. Bounded by `reports/review-whole-findings.md` (1 blocking,
15 Minor within the task) and `reports/author-fix-report.md`.

Counts: 0 blocking findings remain; 1 Minor remains (Minor 7, contested and kept); 1 new Minor in the
fix diff; 1 out-of-scope note.

## Each finding of the findings file

### Important 1 — D-288 and the stop of the indent: fixed

`foundations/decisions.md` D-288 now holds, as the last sentence of its third paragraph, „From the
fifth list on, the whole condition counting as the first, the indent grows no more: such a list stands
at the indent of the list it is in, in the window with „poziom {n}” at its top.” It qualifies both
„a list within a list standing indented” and „a bracket indented”, and agrees with the code
(`src/browser/view/condition-field.tsx` `INDENTED_LEVELS = 4`, `src/browser/view/rule-list.tsx`
`INDENTED_LISTS = 4`). The *violates* example now reads „a bracket of the field „Warunek” of the
second, third or fourth list drawn with no indent”, which the code no longer contradicts; the
`tests:` clause names the stop in the window and in the row, and both are held:
`tests/view/condition-window.test.mjs:1270` quotes the new sentence over the window's test, and
`tests/view/condition-lines.test.mjs:227` quotes it over a test that now asserts the columns
`[1, 2, 3, 4, 4, 4, 4, 4, 4]` (the author saw it fail with `INDENTED_LISTS = 5`). The words are the
cycle's and the fix report quotes them for the request. Contradiction with D-288: gone.

### Minor 1 — fixed

`tests/sim/condition-tree.test.mjs` „a kind with a target that is not held is named by its kind,
whether its target is held or not” covers „Zapas poniżej”, „Mam co najmniej” and „Tu leży mniej niż”
with the kind not held; the author saw it fail under the review's surviving mutant at
`src/browser/sim/understanding.ts:226`. I did not rerun StrykerJS; the test reads the case the mutant
changes.

### Minor 2 — fixed

`balance/describe.mjs` `conditionText` words a list by the connective's word from `CONNECTIVES`, a
bracket in parentheses, and throws naming a connective the data lack; held by the new case of
`tests/balance/cli.test.mjs`. Its header („A program of the game's shape … comes in”) is true again.

### Minor 3 — fixed

`src/browser/view/rule-list.tsx:286-287` gives 140 px and 112 px, as measured
(`reports/author-fix-walk-row-widths.json`).

### Minor 4 — fixed

`tests/invariants/test_program_closed_lists.py:35` „all eleven condition kinds”.

### Minor 5 — fixed

`tests/sim/program.test.mjs:306` quotes D-23 „Rule groups stand one level deep” alone; the test's
corruptions include a group holding groups, refused.

### Minor 6 — fixed

`src/browser/view/chronicle-entries.ts:77` and `tests/view/chronicle-entries.test.mjs:5` speak of the
rule in one string, as the chronicle gives it.

### Minor 7 — remains; contested, kept

The author contests it with evidence: no source of the task (To do 2, question 14, the plan's Choice
„the edits of a joined condition”) gives a way to take the parentheses off a bracket and keep its
rows, and each way of making one changes what „Usuń nawias” does or adds a control, D-288 and D-44
with it. I keep the finding: the defect stands on the new head — after „W nawias” of a lone row or of
the whole condition the parentheses cannot be taken off without deleting the rows and picking them
again (`src/browser/view/condition-field.tsx`, `ListControls`, „Usuń nawias” off where the bracket
holds the whole condition). I agree with the author that the remedy is a choice for the human, not for
the fix: the fix report's options a), b), c) are the question the request carries. Minor, so it
blocks nothing.

### Minor 8 — fixed

D-40 gives `text-label` „the name of a field or section, a date, or a word joining conditions, or a
condition to an action, „i”, „lub” or „→””, with a *Rationale* sentence; the table Roles of
`guidelines/styleguide-browser-view.md:30` follows. To stay within 600 binding words the fix
shortened five wordings of D-40's first paragraph; I read each pair (fix report, Minor 8) and the
meaning of each role stays. No `decision: D-40` line quotes the first paragraph, and the foundation
check passes. The words are the cycle's, for the human at the merge.

### Minor 9 — fixed

`src/browser/program-panel.css:976-1022`, phone block: the open part of a row in one, two or three
brackets goes back to the left edge of the field and covers the brackets' lines with `panel`; the
values are tokens alone (`tests/invariants/test_browser_view_token_values.py` passes). The walk
(`reports/author-fix-walk-open.json`, `reports/author-fix-walk-phone-measure.json`) shows the open
part at 22–338 px and cells of 151 px at depths 1–6, no side scroll, no text over a frame, no control
under 48 px. Held by the walk alone, as the fix report says; the testing guidelines leave the phone
stylesheet to the browser check (D-88).

### Minors 10–15 — fixed

- 10: the copy and its base hold a bracket in group 1 (`tests/sim/saved-game.test.mjs:2244-2245`),
  asserted as a precondition of the load test.
- 11: the version-20 programs are appended and keep `EXPLORE` and `LAS`
  (`tests/sim/previous-programs.test.mjs:410-420`).
- 12: the comment names `CONDITION_DEPTH_BOUND` of `src/browser/sim/programs.ts` instead of the task.
- 13: the reader's sweep runs over the version-21 document as well, with a precondition that it
  reaches a connective and an item inside a bracket; the load's sweep asserts four places inside lists.
- 14: the two rows of `guidelines/testing.md` name the `CRAFTED` entries of the lists, the depth case
  and the sweeps; I checked that each of the six `CRAFTED` names they cite stands in
  `tests/sim/saved-game.test.mjs`.
- 15: the version-21 document's Understanding holds `itemAtLeast`, asserted, and the document loads.

## New in the fix diff

- **Minor (new): the qualifying sentence of D-288 stands in the paragraph of the list's rows, though
  it speaks of the window too.** `foundations/decisions.md` D-288, third paragraph, after „The
  chronicle gives the same sentence in one string.”: the sentence qualifies the window's „a list within
  a list standing indented” of the second paragraph, and names the window („in the window with
  „poziom {n}””), yet follows the sentence on the chronicle. It reads correctly, so no reader is misled
  on what binds; a reader of the second paragraph alone does not see its exception. Within the task;
  a move of the sentence, or a pointer from the second paragraph, would mend it.
- Nothing the fix broke found: the code changes are the CSS of the phone block, `balance/describe.mjs`
  and comments; no code passes a test without meeting its requirement.

## Out of scope

- The fix report's "Defects left uncorrected": the number of a rule, its time and its count stand in
  `text-label` in the row, which D-40 does not name — so at the base of the change; outside the task.

## Declined to judge

- The pairs „until a test holds …” still in D-288 and the other entries — the cycle's return step's,
  as before.
- Whether the human takes D-288's and D-40's new words — the request shows them.

## Checks run

In the reviewed worktree, 16:43:46–16:45:11:

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 125 info |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | 4 tests OK |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 | 3 tests OK |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |
| `npm test -- tests/view/condition-lines.test.mjs` | 0 | pass |
| `npm test -- tests/view/condition-window.test.mjs` | 0 | pass |
| `npm test -- tests/sim/condition-tree.test.mjs` | 0 | pass |
| `npm test -- tests/balance/cli.test.mjs` | 0 | pass |
| `npm test -- tests/sim/program.test.mjs` | 0 | pass |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | pass |
| `npm test -- tests/sim/previous-programs.test.mjs` | 0 | pass |
| Reading: the fix diff whole (word diff for `foundations/` and `guidelines/`); searches for other places stating D-40's old words („name of a field or section”, „is being carried out”, „one chosen in its group”) — none states them as D-40's | — | above |

Not run: the full `npm test` and the full `progression` measurement (the dispatch forbids both;
`tests/sim/reference-programs.mjs` is unchanged); StrykerJS (no simulation code changed in the fix);
a walk in the running game (the author's walk and its records stand in `reports/`). No check ran longer
than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/task-cycle/review/fix.md`, which the method names for this review.
- `tests/sim/saved-game.test.mjs` by search for the `CRAFTED` names cited in `guidelines/testing.md`.

## Working copies

`.runs/review-fix/` in the reviewed worktree held the log of the checks above; removed. `npm test`
rebuilt `dist/`, the product's own output. No tracked file changed.

## Unread material

- `reports/author-fix-compose-deep.mjs`, `author-fix-open-measure.js`, `author-fix-row-measure.js`
  and the walk's JSON files: named, not opened; the verdicts above that rest on the walk rest on the
  fix report's reading of them.
- D-40 read in its changed first paragraph and *Rationale* through the diff, not whole.

## Searches not found or unclear

none
