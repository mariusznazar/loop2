# Report — slice 9: what each colour role means

**Status:** done with concerns

## Files and commit

Commit `89d0407267a979c7227cb10304cefb3f988e076c` (base `fd12fad3d121e05ae3f195696a5ebe560c395f38`).

| File | Added | Removed |
| --- | --- | --- |
| `foundations/decisions.md` (D-40) | 4 | 4 |
| `guidelines/styleguide-browser-view.md` (row `text-label`) | 1 | 1 |
| `tests/view/item-details.test.mjs` | 1 | 1 |
| `tests/view/resurrection-plaque.test.mjs` | 1 | 1 |
| `tests/view/shared-controls.test.mjs` | 2 | 3 |

D-40 has 597 binding words after the change (598 on the base; limit 600). Paragraphs: 204, 64, 44, 43, 53, 69, 48, 36, 36.

## Concerns

1. D-40 *Rationale* still says, of the bar of a condition that does not hold, "so it keeps loop's dark grey". The token `--condition-unmet` (`src/browser/tokens.css:25`) is the value `--disabled` of the mockup, not a grey of loop. No ready wording covers this sentence, so it is unchanged.
2. `src/browser/tokens.css:32`, the source comment of `--text-label`, names "the names of fields, dates and joining words" and not a number or measure. It is outside the slice's *Change*.

## Checks

| Command | Exit |
| --- | --- |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `npm test -- tests/view/item-details.test.mjs` | 0 (13 pass) |
| `npm test -- tests/view/resurrection-plaque.test.mjs` | 0 (2 pass) |
| `npm test -- tests/view/shared-controls.test.mjs` | 0 (191 pass) |
| `npm test -- tests/invariants/test_design_token_contrast.py` | 0 (5 tests) |
| `python .../heavy.py -- npm test -- tests/quality/test_quality_invariants.py` | 0 (8 tests) |

No test was written first: the slice changes prose and quotation comments only. The full gate was not run.
No check ran longer than 15 minutes. No long measurement was left to the orchestrator.

## Own-work check

Requirement most likely missed: the ready words taken word for word, with each `decision:` line that quotes a changed sentence following it. Check: the edit replaced exact strings with an asserted number of matches, and the foundation check compares each quotation with the binding sentences; it passed. The contrasts named were recomputed from the token values: `--condition-unmet` 2.358:1 on `panel` and 2.095:1 on `highlight`; `--chill-zone` 2.765:1 and `--danger` 2.59:1 against `#5e5348`. All agree with the ready words.

## Walk

The change alters no behaviour a user sees: only foundation prose, the styleguide and test comments.

## Choices and adaptations

- The whole sentence of *Rationale* that began "Accepted with it: the backgrounds of the two rules take the green and the blue of loop" is replaced by the ready words joined by "Accepted with it:". It drops the old statements that the backgrounds are loop's with lowered opacity, paler than loop's, with a small margin. Rejected: keeping them beside the new words, which say the backgrounds are not computed from loop. Cost if wrong: one sentence of *Rationale* to restore.
- No line "what was weighed is unknown" added to *Rejected* for the widened sentence of `text-label`: the task keeps no way for it, and this branch has added no such line. Rejected: adding the line, as the template's point on a rewritten sentence can be read to ask. Cost if wrong: one clause to add.
- Styleguide row in Polish: "Nazwa pola, data, liczba albo miara obok treści albo słowo, które łączy warunki albo warunek z czynnością."
- The line `decision: D-267` is removed; the test and its comment `Breaks:` stay. D-267 has no clause `tests:` and its *Verification* already asks an agent to compare a change with the decision, so the entry is unchanged.
- No invariant test was changed.

## Other places that state what changed

Searched, over the files git tracks without `.the-way`: "name of a field, a date", "names of fields", "Nazwa pola, data", "The button of a cell of the body row (D-44) takes", "loop's dark grey", "same value as `highlight`", "2.9:1 and 2.7:1", and `text-label` or "field" within a line of "date"/"data". Changed: the places in the files of the *Change* listed above. Named only: `src/browser/tokens.css:32` (outside the *Change*, concern 2) and the words "loop's dark grey" in D-40 *Rationale* (concern 1). D-40 *Verification* "the date of a row written in `text-label`" stays true. The comments of `src/browser/styles.css:827`, `src/browser/view/controls/react-button.tsx:361` and `src/browser/kitchen-sink/control-samples.tsx:330` name the button of a cell and do not state the changed sentence.

## Reaches beyond the dispatch

- `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`: searched for `text-label`, D-40 and "Settlements to record", to see whether the task keeps a rejected way for D-40; none found.
- D-267 in `foundations/decisions.md`, read whole: to see what removing its test line does to the entry.
- `src/browser/tokens.css`: values of the colours, to recompute the contrasts.

## Working copies

`.runs/slice-09/` (edit script, contrast and word-count scripts, test logs) under the worktree; removed.

## Unread material

`.the-way/elements/decisions/template.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`: read whole. `guidelines/coding.md`: read lines 1-150 (kinds of code, linter, formatter); no code is changed.

## Searches not found or unclear

None.

## Correction sent by the orchestrator: concern 1

Commit `9baa396eee77216a22061b4b7c89dd5b1dc6fb87`: `foundations/decisions.md`, 1 line added, 1 removed. In D-40 *Rationale* "so it keeps loop's dark grey" is now "so it takes the dark grey the mockups give disabled things", as `--condition-unmet` is the value `--disabled` of the mockup (`src/browser/tokens.css:25`). Concern 1 is closed. Concern 2 (`src/browser/tokens.css:32`) is left to a later slice, as the orchestrator says. The status stays done with concerns for concern 2 alone.

Check: `python -B .the-way/elements/common/foundation_check.py`, exit 0. No test was run again: the change alters *Rationale* prose, which no `decision:` line quotes. No working copy was made.
