# Foundation entries, report

- **Status:** done with concerns: the foundation check reports 5 errors until Slice 5 changes the quotations of D-302 in the tests (expected by the plan).
- **Commits:** `54a26657e` docs: :memo: D-302 names the sentence of a map that asks that those fed stay fed. Nothing pushed.
- **Files changed:** `foundations/decisions.md` (+6 -4).

## Entries

### D-302 — row 1 (`Foundation entries, row 1`)

- English: the rule panel of the copy, on a map whose condition asks that those fed there stay fed, reads „Zmiana zeruje passę i czas najedzonych wędrowców.”.
- Polish: na mapie, której warunek prosi o najedzonych, panel reguły kopii mówi „Zmiana zeruje passę i czas najedzonych wędrowców.”.
- Mark: `row 1`.
- Beside the sentence: *Verification* (was `none`) now names the new sentence as unchecked and carries a pair of examples, kept only until the test of Slice 5 holds the sentence; the return step (or Slice 5) removes that part. *Rationale* has one added sentence, *Rejected* says for this sentence that what was weighed is unknown (the task keeps no way not chosen for its question 2).

Pair added, word for word:

- complies: the rule panel of the copy on a map that asks that those fed stay fed reading „Zmiana zeruje passę i czas najedzonych wędrowców.”
- violates: the rule panel of that copy reading „Zmiana zeruje passę tego przejścia.”

No new decision (D-1180 to D-1189 unused). D-131 unchanged: it already covers the count of those fed.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` before the edit: exit 0, `0 errors`.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` after the edit: exit 1, 5 errors.
- `python -B .the-way/elements/common/foundation_check.py` after the edit: exit 1, the same 5 errors, each `the quotation stands in no binding sentence of D-302`:
  - `tests/view/extraction-words.test.mjs:145`
  - `tests/view/program-panel.test.mjs:519`
  - `tests/view/rule-editing.test.mjs:449`
  - `tests/view/rule-editing.test.mjs:476`
  - `tests/view/rule-editor.test.mjs:1501`
- No test was run: the change touches no code and no test.

**For Slice 5:** all five quotations must be updated. `tests/view/rule-editor.test.mjs:1501` is not among the three test files the task's context names for point 8. `tests/view/rule-editing.test.mjs:409` quotes only the unchanged start and still passes.

## Own-work check

Requirement: D-302 gains the sentence of the row, only for a map that asks that those fed stay fed, and keeps the other three sentences' meaning. Check: read of the diff and the foundation check. The diff adds one „or, on a map…” clause and alters no other clause; the check reports only the test quotations above.

## Other places that state what changed

Searched: `Zmiana zeruje|zeruje passę`, `D-302`, and `licznik (zamówienia|wydobycia)`, `rule panel … streak` across tracked files (the pinned `.the-way` left out). Changed: `foundations/decisions.md` D-302. Named only, all outside my Change:

- `guidelines/styleguide-browser-view.md:1019` lists the three sentences of the panel that stand in `text-secondary`; the fourth is missing.
- `src/browser/view/rule-editing.tsx:62-69` (the sentence constants and their comments), `:283` (comment on `solving`: names only the count of made or extracted pieces), `:337` (comment on `RuleEditingBottom`: names only the count of an order or of extraction).
- the five quotations in the tests listed under Checks.

## Reaches, working copies, the rest

- **Reaches beyond the dispatch:** D-136 (`foundations/decisions.md`, whole) for the wording of the condition on those fed; lines 55-80 and 275-345 of `src/browser/view/rule-editing.tsx` and `fedStreak` lines of `src/browser/sim/fed.ts`, to see where the sentence is chosen.
- **Working copies:** `.runs/foundation/` of the worktree held the edit script and two check outputs; removed (the empty directory stays).
- **Choices:** the new sentence is a further „or” clause of the one binding sentence, cited as D-136; the way rejected, a separate second sentence that would leave the old quotations valid, would make the first sentence false for a map with wanderers.
- **Unread material:** of the element's template, `elements/decisions/template.md` was read by the sections on fields, binding sentences, changing a decision and verification, not whole; `elements/common/rules.md` whole; `read.md` beside the skill only as far as shown; the decisions' examples were not read. No decision index was built: the entry is a named row and the log was searched for the sentences.
- **Searches not found or unclear:** none.
