# Slice 21 report — `rule-editor`, `rule-window` and `end-window`

**Status:** done

**Commits:** `af96e333` (test: :memo: decision lines of the three tests quote D-507 and D-44 where the sentences now stand). Base `b228eb0a`. Not pushed.

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/rule-editor.test.mjs` | 2 | 1 |
| `tests/view/rule-window.test.mjs` | 1 | 1 |
| `tests/view/end-window.test.mjs` | 2 | 1 |

Only comment lines (`// decision: …`) changed. No test code, assertion or expectation was touched.

## What changed

- `tests/view/rule-editor.test.mjs:483` — the single D-44 quotation that ran on into the destructive-button list is split in two:
  - D-44 now quotes its first sentence up to „the pick cell” (the kinds sentence), which still stands as a substring of D-44.
  - a new line quotes D-507: „The buttons „Zakończ”, „Usuń”, … „Odrzuć” … (D-173), are destructive buttons”.
- `tests/view/end-window.test.mjs:611` — same split as above.
- `tests/view/rule-window.test.mjs:540` — the quotation „„Usuń z regułami”, which deletes a rule group …, is a destructive button as well.” now names D-507 (where that sentence stands), not D-44.
- `tests/view/rule-window.test.mjs:509` — D-44 quotation up to „controls/`” already matched D-44 and was left as is.

## Checks

- `node --check tests/view/rule-editor.test.mjs` — exit 0
- `node --check tests/view/rule-window.test.mjs` — exit 0
- `node --check tests/view/end-window.test.mjs` — exit 0
- `python -B .the-way/elements/common/foundation_check.py` — exit 1 (12 errors, all in files of later slices, none in the three files). Before the change: 16 lines of output, including the three errors at `tests/view/rule-editor.test.mjs:483`, `tests/view/rule-window.test.mjs:540`, `tests/view/end-window.test.mjs:611` (`the quotation stands in no binding sentence of D-44`). After: those three are gone.
- Remaining errors, all outside this slice's *Change* and left for later slices:
  - `tests/view/condition-window.test.mjs:757` (D-44)
  - `tests/view/end-question.test.mjs:259` (D-44)
  - `tests/view/menu-bar.test.mjs:471` (D-44)
  - `tests/view/previous-save.test.mjs:1041` (D-44)
  - `tests/view/program-panel.test.mjs:1431` (D-44)
  - `tests/view/run-header.test.mjs:208` (D-44), `:209` (D-311), `:626` (D-40), `:627` (D-39), `:679` (D-39)
  - `tests/view/scene.test.mjs:987` (D-40)
  - `tests/view/world-area.test.mjs:750` (D-40)
- Not run: `npm test` (held back by the launch message); no full gate.
- No test was seen failing or passing by a run: the change is comments only, so no invariant test was written or run.

## Own-work check (section 3)

- Requirement: the quotations must match the binding sentences word for word, and no test code may change (`guidelines/testing.md`, "Changing an existing test").
- Check: `git diff` — only lines beginning with `// decision:` changed in the three files; `node --check` on each; foundation check on the three line numbers.
- Result: the diff touches comment lines only; the three line errors of this slice are gone; syntax is valid.

## Other places that state what changed

- Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -l "are destructive buttons"`.
- Hits outside this slice's *Change* (not changed, named only):
  - `foundations/decisions.md` — D-44 (the sentence stays in D-44 in its shortened form, quoting the destructive kind; D-507 carries the list) and D-507 itself.
  - `tests/view/headquarters-screen.test.mjs`, `tests/view/program-list.test.mjs`, `tests/view/account-screen.test.mjs`, `tests/view/trip-plan.test.mjs`, `tests/view/character-screen.test.mjs`, `tests/view/program-panel.test.mjs`, `tests/view/end-question.test.mjs`, `tests/view/run-header.test.mjs` — each contains the phrase in some form; the foundation check lists only `end-question`, `program-panel`, `run-header` among them as errors. The others pass the check as it stands and were not inspected further.
- No other place in the repository states the rule about destructive buttons that this slice's change altered.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/SKILL.md` read whole, and `slice.md` (named by section 1 for a slice).
- `guidelines/testing.md`: read the section "Changing an existing test" (lines 129–141) only. The rest of the file was not read.
- `foundations/decisions.md`: read D-44 (lines 5239–5256) and D-507 (lines 5769–5782) whole.
- `tests/view/rule-window.test.mjs:505–545` and `tests/view/end-window.test.mjs:608–615` read to see the test heads and the neighbouring decision lines.

## Working copies

None made. Nothing to remove.

## Unread material

- `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` (To do, item 7) — not read; the slice's goal was taken from the plan's section as copied in the handoff.
- `guidelines/styleguide-browser-view.md` — not read. The change alters only comment lines in test files and no product code, so the styleguide's rules on code and styles were not applied; the handoff named it for the slice.
- `guidelines/coding.md` — not read; no product code changed.
- `guidelines/testing.md` — read in part only (section "Changing an existing test"), as noted above.

## Searches not found or unclear

- A search for `D-44` quotations that still match only in some of the later-slice files — not pursued, out of scope.
- None otherwise.
