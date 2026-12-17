# Slice 17 report: Mapy — send-card, catalog-lines and maps-record

**Status:** done

**Commits:** `395276be` on `task/przewodnik-reguly-ogolne` (base `8c813632`). Files changed: `tests/view/send-card.test.mjs` (+6 / −5, comments and decision lines only). No test removed or weakened.

**Check result:** `node --check` passed for all three files (exit 0). `foundation_check.py` exited 1 with 19 errors; none names `send-card.test.mjs`, `catalog-lines.test.mjs` or `maps-record.test.mjs`, so this slice leaves no error. The 19 remaining errors are listed below for the orchestrator.

## Changes

1. `tests/view/send-card.test.mjs:301` and `:424`, decision lines of D-329. The sentence now ends „…stands before it (D-447).” (was „(D-39)”), matching `foundations/decisions.md:11703`. Quotation words are otherwise unchanged. The foundation check accepts both lines.
2. `tests/view/send-card.test.mjs:2546-2548`, comment before the test "the sentence over „Puść mimo to” takes the role warning…". The citation „The screen Mapy” was replaced by „Main button, secondary action and tab”, where the rule that the „Puść mimo to” button keeps the look of a section stands (`guidelines/styleguide-browser-view.md`, section at heading "Main button, secondary action and tab"). The "sentence is warning" claim is attributed to D-243 itself, because neither the styleguide nor "The screen Mapy" states it. The comment was rewrapped to keep lines short.

## Searched and kept unchanged (named in the plan, checked, still true)

- `tests/view/catalog-lines.test.mjs:262`: the order of „Co daje” (fewest open maps first, solved first in a group) still stands in "The screen Mapy". Kept.
- `tests/view/catalog-lines.test.mjs:565` and `tests/view/maps-record.test.mjs:176`: the „z”/„ze” rule for the bear's record (sie/sze/st) still stands in a bullet of "The screen Mapy" ("Rekord niedźwiedzia …"). Kept.

## Own-work check (section 3)

- Requirement: each decision line quotes D-329 in its new wording, and each citation of "The screen Mapy" names where the rule now stands.
- Check: `foundation_check.py` lists no error at the three files; `git grep` for „so no dot „●” stands before it” finds only the D-329 entry and the two lines now in the test (no other quotation with „(D-39)”).
- Result: passed.

## Other places that state what changed

- Searched for „so no dot „●” stands before it” across the repo (excluding `.the-way`): `foundations/decisions.md:11703` already says (D-447); no other quotation found. Nothing to change there.
- Searched for the rule about the „Puść mimo to” look and the warning in the styleguide: only the "Main button, secondary action and tab" section (line 1071 area) states the look. No other place states it.
- Searched for the "The screen Mapy" citations in `tests/view/` (grep "The screen Mapy|styleguide rule|styleguide's rule"): the three named comments were the only ones this slice's files contain that cite Mapy. Other citations in `tests/view/` belong to other slices' files and were not changed.

## Foundation check: remaining errors (not in this slice's files)

Each is "the quotation stands in no binding sentence of …" from `python -B .the-way/elements/common/foundation_check.py` (full output in `.runs\executor-17\fc.txt`):

- tests/view/condition-window.test.mjs:757 (D-44)
- tests/view/end-question.test.mjs:259 (D-44)
- tests/view/end-window.test.mjs:611 (D-44)
- tests/view/menu-bar.test.mjs:471 (D-44)
- tests/view/previous-save.test.mjs:1041 (D-44)
- tests/view/program-list.test.mjs:112, :216, :580 (D-44)
- tests/view/program-panel.test.mjs:1431 (D-44)
- tests/view/rule-editor.test.mjs:483 (D-44)
- tests/view/rule-window.test.mjs:540 (D-44)
- tests/view/run-header.test.mjs:208 (D-44), :209 (D-311), :626 (D-40), :627 (D-39), :679 (D-39)
- tests/view/scene.test.mjs:987 (D-40)
- tests/view/trip-plan.test.mjs:505 (D-44)
- tests/view/world-area.test.mjs:750 (D-40)

## Unread material

- `guidelines/coding.md`: not read. The handoff names it for product code; this slice changes only test comments, so no product code was touched.
- `guidelines/testing.md`: read whole (required before changing a test).
- `guidelines/styleguide-browser-view.md`: read by section only (heading "The screen Mapy", "Main button, secondary action and tab", and grep hits). The rest not read.
- `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54`: read, as named.
- `foundations/decisions.md:11587-11611` (D-329): read only the binding paragraph at 11691-11710 (via sed), not the whole entry. The *Verification* and *Rationale* were not read.
- `foundations/decisions.md:6458-6472` (D-466): not read. The slice does not change it, and the comments it governs were checked by the styleguide instead.
- `.the-way/task-cycle/change/SKILL.md`: read whole. Named files `slice.md`, `walkthrough.md` and `ui_check.md` not read: the change alters no behaviour a user sees, and no plan-versus-code disagreement arose.

## Searches not found or unclear

- Styleguide wording "the sentence over „Puść mimo to” is warning" (the warning rule): not found in any styleguide section; it lives only in D-243. Unclear whether a styleguide rule was meant to state it.
- Line numbers: the Read tool and `grep -n` disagreed on `guidelines/styleguide-browser-view.md` (for example, the heading "The screen Mapy" is at grep line 1540, while Read showed other text at that offset). The likely cause is a non-newline line break in the file. I used `sed`/`grep` numbers for the styleguide.

## Reaches beyond the dispatch

- `guidelines/styleguide-browser-view.md` read by section (see above), and `foundations/decisions.md` at lines 11691-11710 (D-329) and one heading lookup for D-447 and D-505 (`### D-447`, `### D-505`), beyond the named ranges only as needed for the sentence's new place.

## Working copies

- `.runs/executor-17/` was created in the worktree for the foundation check output `fc.txt`. It is an output file, not a worktree or clone; it stays until the orchestrator reads it: `.runs\executor-17\fc.txt`. No worktree, clone or script copy was made.

## Defects left uncorrected

- none (the slice's scope is comments and decision lines; the 19 foundation-check errors above belong to later slices and were not touched).

## Problems as observed

- None beyond the unclear points above.
