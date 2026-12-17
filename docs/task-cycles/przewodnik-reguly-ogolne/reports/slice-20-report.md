# Slice 20 report: `styles.css`, `trip-plan` and `program-list`

**Status:** done

## Commits

- `b228eb0a` (base `20e5675c`): test comments and one stylesheet comment only; no code, no expectation changed.

## Files changed

- `src/browser/styles.css`: 1 line changed (comment at `:1834`).
- `tests/view/program-list.test.mjs`: 9 lines (+6 / -3 net of the split and the rewrite of the waiting line).
- `tests/view/trip-plan.test.mjs`: 3 lines (+2 / -1 net of the split).

Totals against base: 3 files, 9 insertions, 5 deletions.

## Changes made

1. `src/browser/styles.css:1834`: the citation of the hint frame now reads "(D-482; its accent frame D-40 and D-499, its shared control D-44; styleguide rule "Hints of the tutorial")". Reason: the frame sentence "framed in `accent`" stands in D-40 (`foundations/decisions.md:5175`, "A block over the screen, a hint (D-482) … framed in `accent`") and in D-499 (`:5724`); the shared control of the hints is named in D-44 (`:5249`, "The screens build every hint of the tutorial (D-482) from a shared control, the hint frame").
2. `tests/view/program-list.test.mjs:112` and `:580`, and `tests/view/trip-plan.test.mjs:505`: the single D-44 line that quoted the first sentence through "are destructive buttons" is split in two:
   - `decision: D-44` quoting the kinds sentence up to "the pick cell" (the test holds the kind: `className` "button destructive").
   - `decision: D-507` quoting "The buttons „Zakończ”, … are destructive buttons" (D-507, `:5771`).
3. `tests/view/program-list.test.mjs:216`: the old D-44 line quoted the waiting texts, which no longer stand in D-44 (the text "„Zacznij od zera” while its reset waits" is in no decision of the log now). Replaced by:
   - `decision: D-44` "A control awaiting a server response is disabled with text in `text-disabled`, and the fields of the form whose button waits are disabled" (`:5243`);
   - `decision: D-514` "The button „Wyślij ponownie” reads „Wysyłanie…” while it waits, and the button „Wciągnij programy z poprzedniego zapisu” reads „Wciąganie…” while its pull waits (D-401)" (`:5801`).

No test was removed, weakened or re-expected.

## Checks

- `node --check tests/view/trip-plan.test.mjs`: exit 0.
- `node --check tests/view/program-list.test.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 15 errors, none at `tests/view/program-list.test.mjs` or `tests/view/trip-plan.test.mjs` (or the stylesheet). The 15 remaining errors, all `the quotation stands in no binding sentence`, are at: `tests/view/condition-window.test.mjs:757` (D-44); `end-question.test.mjs:259` (D-44); `end-window.test.mjs:611` (D-44); `menu-bar.test.mjs:471` (D-44); `previous-save.test.mjs:1041` (D-44); `program-panel.test.mjs:1431` (D-44); `rule-editor.test.mjs:483` (D-44); `rule-window.test.mjs:540` (D-44); `run-header.test.mjs:208` (D-44), `:209` (D-311), `:626` (D-40), `:627` (D-39), `:679` (D-39); `scene.test.mjs:987` (D-40); `world-area.test.mjs:750` (D-40). None is in this slice's files; they belong to later slices' files.
- `npm test -- tests/view/program-list.test.mjs`: exit 0; 27 tests, 27 pass. (`node_modules` was present in the worktree, so `npm ci` was not run.)
- `npm test -- tests/view/trip-plan.test.mjs` (run in addition, as a focused check of the same comment changes): exit 0; 14 tests, 14 pass.
- Full gate: not run (held back by the launch message).

## Own-work check (section 3)

- Requirement: each `decision:` line of the two test files quotes a sentence that stands in the named decision as the decision now reads, and the stylesheet comment names where the frame sentence stands.
- Check: the foundation check, which compares every quotation with its decision's binding sentences; its report lists no error at any line of the two files. Reading the quotations against `foundations/decisions.md` by hand: the D-507, D-514 and D-44 sentences quoted match the text word for word.
- Result: as stated above. The stylesheet comment is not checked by the foundation check; it was checked by reading only.

## Other places that state what changed

- Search: `D-44` quotations of the destructive-button list and of the waiting texts in the repository (`git ls-files` search for „Zakończ”, „Wciąganie…”, "awaiting a server response" in `tests/`). The hits in the two files of this slice are the ones changed. The other `decision:` lines quoting the destructive list in other test files are those of the later slices (listed under the foundation check above), not changed here. Result: none outside the slice's `Change`.
- Styleguide rule "Hints of the tutorial" still stands unchanged at `guidelines/styleguide-browser-view.md:1461`, with its Decision list (D-482 · D-40 · D-42 · D-43 · D-44 · …). It was not edited: the slice's Change does not name it and the styleguide measure is at its limit.
- `src/browser/styles.css` comment: the rule name is kept; only the decisions cited beside it changed.

## Unread material

- `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:50-55` (To do items 7 and 9): read only lines 50-55 of the frozen task; not the rest. The slice's plan text in the handoff was used for the mapping.
- `guidelines/styleguide-browser-view.md`: read only the rule "Hints of the tutorial" (`:1461-1468`) and the neighbouring `react-hint` entry (`:610-616`); not whole. Not changed, so no whole read was required.
- `guidelines/testing.md`, `guidelines/coding.md`: not read whole. The change is comments only, and the testing rule "Changing an existing test" was taken from the handoff's own citation (move a comment, weaken and remove nothing). This is a gap in the reach I made; the change does not alter test code.
- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`: not read. The change alters no behaviour a user sees (comments only), so neither applies.
- `foundations/decisions.md` D-40 (`:5167`), D-499 (`:5720`) and D-44 (`:5239`) were read in part (the sentences named above), not whole.

## Searches not found or unclear

- "reset waits for the server" (the quoted phrase „Zacznij od zera” while its reset waits, from the old D-44 line at `program-list.test.mjs:216`): not found in any decision now. Taken as moved out with the waiting texts; the D-44 sentence now carries only the disabled rule. Not checked whether the sentence was dropped by an earlier slice or only moved: no decision of the log holds it.
- The plan says the stylesheet comment should name where the cited rule "no longer says it". The styleguide rule "Hints of the tutorial" still says what the comment cites (its heading and Decision list stand at `:1461`), so the wording of the comment was read as: name the decisions that now hold each sentence the comment cites. If the orchestrator meant that the rule itself moved, this is the one reading to check.
- `tests/view/trip-plan.test.mjs:92` and `tests/view/program-list.test.mjs` `decision: D-43` / other D-180 and D-402 lines were not in this slice's Change and were not checked beyond the foundation check.

## Working copies

None made. The files `.runs/executor-20-fc.txt`, `.runs/executor-20-test.txt` and `.runs/executor-20-test-tp.txt` are output captures of the checks above, written into the ignored `.runs/` of the worktree; they are removed below.

## Choices

- Split of the destructive line into a D-44 kinds line and a D-507 destructive line (plan rule). Way rejected: keep one line quoting D-44 with the destructive list, which would quote a sentence no longer in D-44 and fail the foundation check. Cost if wrong: none found; the check is clean on these files.
- The stylesheet comment names D-40 and D-499 for the accent frame instead of rewording the rule. Rejected: editing the styleguide rule, which the slice does not name and which is at its token limit. Cost if wrong: the comment cites two decisions for one frame; a later reader needs both.

## Problems observed

- `node_modules` was present in the worktree despite the handoff saying it was absent; no `npm ci` was run. No consequence observed.
- The commit hook (`rules-on-demand`) asked for a re-run of the commit call once; the second call went through with the same content.
