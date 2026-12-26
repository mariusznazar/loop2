PASS 958cf5986a491f9da051b4ce259bb75a0c415ec3

Whole change `238c6ce5657765d2bdbc53707fd464b41335db56..958cf5986a491f9da051b4ce259bb75a0c415ec3`. No slice had a review of its own; I judged the foundation entry D-931 and slices 1 to 11, each with its own-work check.

## Findings

### Critical

none

### Important

none

### Minor

1. `guidelines/styleguide-browser-view.md:931-936`, slice 8 (8727d112). The rule "A picture of a character and the dot before its line name no one" now holds a heading and fields only: Good `none`, Bad `none`, no text. The template of guidelines (`.the-way/product-guidelines/template.md`, "Required form") has a rule followed by how to apply it. A reader gets no sentence saying that the picture and the dot are hidden from a screen reader, and the decisions the rule names are not where the list of removals places that requirement. The removal itself keeps the task's criterion: the removed sentences spoke only of Siedziba and Postać, and the four test cases named in `removed-sentences.md:488-490` assert `aria-hidden` there (I read their bodies). One short sentence would restore the rule.
2. `guidelines/styleguide-browser-view.md`, slices 4, 7 and 9. For some removed sentences the place that now holds the requirement is a decision the rule's *Decision* field does not name, so the reader is not led there from the rule: D-533, D-331, D-329 and D-274 for the row `accent` of the table of Roles (line 24 names D-499 and D-288), D-515 and D-502 for the rule on the main button, D-539 and D-181 for rules of slice 9. The requirement stands in each of those decisions and `removed-sentences.md` names them, so nothing is lost; the change left every *Decision* field as it was.
3. `reports/executor-10-report.md`, slice 10. Its comparison of the reasons of the kitchen-sink page cites the rule at lines 331-705, which do not fit the shortened file, so it was apparently made against an older version. The result stands: I compared the five changed comments of `run-control-samples.tsx`, `sample-parts.tsx` and `tile-kind-samples.tsx` and the remaining mentions of the styleguide with the finished file, and they are true. The same report names a short edit of the main checkout, which it says it reverted; I did not check the main checkout.

Outside the task, all standing the same at 238c6ce5:

4. `src/browser/view/rule-row.tsx:151` cites a styleguide rule "The marked words" that the styleguide does not hold.
5. `tests/invariants/test_design_token_contrast.py`: its list of pairs lacks `text-secondary` on `text-disabled`, which the invariant `design-token-contrast` states with 3:1 (found by executor 4). The sentence removed on that pair stands in the binding text, so its removal is allowed, but no test holds the pair.
6. `guidelines/styleguide-browser-view.md:448`: the last item of the list of the drawings page ends with "bez rysunku;" and nothing follows it.

## Declined to judge

- Whether the finished styleguide reads well to an agent that changes a screen: no check of the task measures that. I judged only that no requirement is lost.

**Parts neither checked nor named:** none. The one new decision, D-931, has its first binding sentence held by `tests/quality/test_styleguide_length.py`, and its *Verification* names the other two parts with examples.

## Checks run

- `git rev-parse HEAD`: 958cf598, the head of the handoff; `git status --short`: clean before and after the review. `.the-way` stands at the pinned commit 41f4444b.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `python -B .the-way/task-cycle/change_file_sizes.py 238c6ce5 958cf598`: 17 files; no code file near a threshold of D-425.
- `npm test -- tests/quality/test_guideline_tables.py` through `heavy.py`: exit 0, 2 tests.
- `npm test -- tests/quality/test_styleguide_length.py` through `heavy.py`: exit 0, 2 tests.
- `node node_modules/prettier/bin/prettier.cjs --check` on the three changed `.tsx` files: exit 0. Not run with the flags of D-32.
- Slice 1, by a script: all 17 files `guidelines/*.md` at 238c6ce5 and 2a55bdc3 have the same lines, cells and indentation once padding is stripped. After slice 1 only the styleguide changes under `guidelines/`.
- Slices 2 to 9 and 11, by a script and by reading: the styleguide holds 130 638 characters (196 043 after slice 1, limit 170 000), its general rules 81 013 (146 418). No heading and no *Decision* or *Invariant* field is removed or changed; the one heading added is "What a general rule holds"; the sections of the screens are the same. The text gone from the general rules is listed in `removed-sentences.md` or is rewording.
- `removed-sentences.md`: all 243 quoted test names exist in the files named. I compared a sample of removed sentences with the binding text of the decisions named and read a sample of the test bodies from several slices; every one sampled holds the requirement. The rest of the list I checked for the existence of the place only.
- Pointers from code and tests to rules of the styleguide: sampled in `styles.css`, `run-screen.css`, `program-panel.css`, `credits.css`, `maps-screen.css`, `over-screen.css`, `character-screen.css`, `programs-screen.css` and tests of `tests/view/`; the rule named exists in each, save finding 4.
- Reasons for "state does not apply" on the kitchen-sink page: present for the controls whose reasons the guide dropped, by reading.

Not run:

- the full `npm test`: the handoff leaves it to CI on the request. I did not see a result of CI;
- a browser: the handoff forbids it, and only comments change in `src/`;
- mutation testing: no file of the part `simulation` changes;
- the two new tests seen failing: I did not repeat it; I read their control cases and the reports of executors 1 and 11.

No check took more than 15 minutes.

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-whole/` held my scripts, the text of the styleguide at the base and the index of decisions; removed. No copy of the repository was made.

## Unread material

Of the 61 decisions my index lists in full I read the binding sentences of all, and opened whole, with rationale and verification, D-931 alone. Unread: the 48 decisions the index lists by heading alone, save where a removal named one; of these D-73, D-78, D-81, D-82, D-83 and D-84 bear on the two new tests, which I judged by `guidelines/testing.md`. Guideline files read whole: the styleguide, `coding.md`, `testing.md`, `coding-python-script.md`. Not read whole: `coding-browser-module.md` and the other `coding-*.md` files, which change only in the padding of tables; the three `.tsx` files change only in comments, which I compared with `### Comments` of `coding.md`.

## Searches not found or unclear

none
