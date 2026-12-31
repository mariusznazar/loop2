# Report of the return step

**Status:** `done`

**Committed: yes.** One commit, `ad7c7b66680fd020016133ba6aaa4d4eda7107f9`, on `task/reguly-bez-skakania` over `96c0f3845`; not pushed. It holds tests, three comments or names of tests and one link in *Relations* of D-1373. No product code and no binding sentence changed, so a review of the code at `96c0f3845` reads the same product code.

Compared: `fb2698582..96c0f3845` with the frozen task, the entries it writes or changes, those the task names (D-93, D-288, D-293, D-305, D-308, D-309, D-310, D-334, D-335, D-396, D-1147, D-1263), those my search found (D-518, D-1243) and the part map.

## What was corrected

- `foundations/decisions.md`, D-1373, *Relations*: `narrows D-1371` added. D-1371 puts the reason after the action on a computer and the count under the action on a phone; the folded row of a function keeps both elsewhere, which D-1373 says, and no precedence was recorded. A link does not change the mark of the entry.
- `tests/browser/rule-row-heights.test.mjs`: three parts of binding sentences had no check.
  - On a computer the reason stands after its action, on its line (D-1371).
  - On a phone only a row with „!” is narrower (D-1371).
  - The count of a function stands at the end of the condition's line, not just after the condition (D-1373).
  - The sentence that the count, the time and the caption are never cut was checked there with no `decision:` line; it has one now.
- `tests/view/open-rule-reason.test.mjs`: a `decision:` line for the changed sentence of D-288. `tests/view/function-rows.test.mjs`: lines for D-1147 and D-1373 at the test of the reason in the folded row.
- `tests/view/condition-lines.test.mjs`: the name of a test case said the time and the count stand „in the column at the right of the row”, which holds on a computer alone. `tests/view/rule-editor.test.mjs`: an overlong comment line broken.

## Settlements and where they went

| Entry | Mark | Place |
|---|---|---|
| D-1370, new | `row 1` | `foundations/decisions.md` |
| D-1371, new | `row 2` | `foundations/decisions.md` |
| D-1372, new | `row 3` | `foundations/decisions.md` |
| D-1373, new | `row 4` | `foundations/decisions.md` |
| D-1147, changed | `row 4` | `foundations/decisions.md` |
| D-293, changed | `projected` | `foundations/decisions.md` |
| D-288, changed | `projected` | `foundations/decisions.md` |

The sentences of meaning in English and Polish stand in `author-report.md`, with the addition to D-1371 in `fix-report.md`; this step alters none of them. No row and no projected entry was missed.

**For the human to see:** the sentence of D-1371 that a long action on a computer breaks early enough to leave room for a reason came with the fix of the review. It carries out point 4 of the task („…” where a reason does not fit), and no answer of the task states it in these words. The 48 px of that room stand in the styleguide.

No other entry was written:
- environment facts: the change rests on no new source outside the product;
- glossary: the change uses no new word in a meaning of its own;
- invariants: no rule of the task asks for one;
- part map: `src/browser/view/**` and `tests/browser/**` already claim the new files, and the text and *Depends on* of both parts still hold.

**Parts and their checks:**

| Part | Held by |
|---|---|
| D-1370: a row is as high with a reason, a plaque and a fight as without, both layouts, all kinds of row | `tests/browser/rule-row-heights.test.mjs`, „every row of a map run…” and „a row is as high with its reason…” |
| D-1370: the same after the end of a map run | unchecked, named in *Verification* |
| D-1370: a row with „!”, or one the player unfolds or changes, may be higher | a permission; nothing to hold |
| D-1371: phone, time or caption at the end of the action, reason and count on the line under it | `rule-row-heights`, „the time or the caption ends the line…” |
| D-1371: phone, the line under the action stands with no reason too | the same test, over the rows with no reason |
| D-1371: computer, the reason after the action on its line | `rule-row-heights`, „every row of a map run…” (added in this step) |
| D-1371: computer, room for a reason after a long action, also with none | the same test, and „a row is as high with its reason…” |
| D-1371: a reason cut with „…”, never on a new line | `tests/view/rule-plaques-look.test.mjs`, „a reason that does not fit…” |
| D-1371: count, time and caption never cut | `rule-row-heights`, „every row of a map run…” |
| D-1371: the editing gives the reason, its place empty with none | `tests/view/open-rule-reason.test.mjs` |
| D-1371: that reason in `warning` | `rule-plaques-look`, „the reason in the editing…” |
| D-1371: its place has room for the longest reason | `rule-row-heights`, „the longest reason fits…”; a new kind of longer reason is unchecked, named in *Verification* |
| D-1371: „!” on the phone beside the whole sentence, only that row narrower | `rule-row-heights`, „the mark of a fault…” (the second half added in this step) |
| D-1372: plaques under the number, one under the other, moving nothing | `rule-plaques-look`, `tests/view/rule-plaques.test.mjs`, `rule-row-heights` |
| D-1372: at least 62 px on a computer | `rule-row-heights`, `rule-plaques-look` |
| D-1373: one line with the reason, the rule now, the next one, or empty | `tests/view/function-rows.test.mjs`, four tests |
| D-1373: „teraz” alone where two rules act | `function-rows`, „the folded row of the running use…” |
| D-1373: phone, the count at the end of the condition's line | `rule-row-heights`, „the count of a function…” |
| D-1147: one folded row with one line under the name | `function-rows`, „the folded row of the running use…” and „…gives the reason of the first…” |
| D-1147: the same after the end of a map run | unchecked, named in *Verification* |
| D-1147: the number of a rule by its place in the function | `function-rows`, „the folded row of the running use…” |
| D-1147: the plaques on the folded row, save „potem”, and on the rule's row once unfolded | `function-rows`, three tests |
| D-293: phone, the caption in the place of „tura” | `rule-row-heights` and `rule-plaques-look` |
| D-288: the reason under the sentence, in the copy | `open-rule-reason` |
| D-288: the switch „over two parts or more”; the indent from the fifth list on (both reworded) | `tests/view/condition-window.test.mjs` |

No invariant was taken away or changed. The entries the change touches hold no clause `tests:` of the earlier form. The change removed one test of D-1243, the sign of a move in the line of a folded function, since that line no longer holds a condition; other tests of `tests/view/announced-sign.test.mjs` still hold its sentence.

## Checks

| Check | Exit code | Result |
|---|---|---|
| `node --test --test-concurrency=2` on `open-rule-reason`, `function-rows`, `rule-editor`, `condition-lines` of `tests/view` | 0 | 84 pass |
| `node --test tests/browser/rule-row-heights.test.mjs`, first run | 1 | 9 pass, 1 fail: my new check of the full width compared two edges that lie 4 px apart by the padding of the row; the check was corrected, not the product |
| the same, after the correction | 0 | 10 pass |
| trial break: the reason under the action on a computer, with its test | 1 | fails, as intended |
| trial break: every phone row as narrow as one with „!”, with its test | 1 | fails, as intended |
| trial break: the count of a function away from the end of the line, with its test | 1 | fails, as intended |
| `npx eslint` on the changed tests | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `python -B -m unittest discover -s tests/quality -p test_function_and_file_size.py`, through `heavy.py` | 0 | 2 pass |

After each break the stylesheets were restored and built again. **Not run:** the full gate and the merge of `main`, as the message says.

**Other places that state what changed:** searched in Polish and English for the column at the right, the row's side, the plaques, the lines of a folded function and the names of the new parts, in `foundations/`, `guidelines/`, `src/`, `tests/` and `.claude/skills/`. Changed: the test name in `tests/view/condition-lines.test.mjs`. Named only: D-335 „the number at the right of the row” is the row „Potem” under the scene, and the table of files to copy in `guidelines/coding-browser-module.md` does not list every file of the view, so the new `rule-reasons.ts` needs no row.

**Unread material:** none

**Searches not found or unclear:** none

## Working copies

`.runs/author/` held two scripts, removed whole. One script of the comparison stood outside that directory, in the session's scratch directory, `a file in the session's scratch directory`, against the rule of the handoff; it is removed too.
