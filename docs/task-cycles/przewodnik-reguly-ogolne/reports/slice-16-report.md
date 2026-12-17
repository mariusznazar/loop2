# Slice 16 report: Postać, Wiedza and the list of accounts

**Status:** done with concerns (two comment citations in `knowledge-screen.css` name a rule the styleguide no longer carries; see Questions)

**Base:** `23cb89e3` · **Head:** `8c813632` · **Branch:** `task/przewodnik-reguly-ogolne`

## Commits

- `8c813632` test: :memo: the decision lines of the character screen test quote the sentences where they now stand, ..., and the stylesheets of Postać and of the list of accounts cite the rules where they now stand

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/character-screen.test.mjs` | 4 | 3 |
| `src/browser/character-screen.css` | 5 | 3 |
| `src/browser/accounts-screen.css` | 2 | 1 |

Total: 11 insertions, 7 deletions. Only comments and the `decision:` lines changed. No test was removed, weakened or skipped; no expectation changed.

### Test decision lines (`tests/view/character-screen.test.mjs`)

- `:1362` — `D-39` → `D-447`. The quoted sentence ("`positive` also stands as the frame of a character's card on Siedziba and as the dot „●” …") now stands in D-447, word for word.
- `:1408` — one line → two lines:
  - `D-507`: "The buttons „Zakończ”, „Usuń”, … „Odrzuć” … are destructive buttons (D-44)" (the destructive list moved here).
  - `D-44`: the new first paragraph of D-44, which now reads "… and the destructive buttons (D-507) have their text and their frame in `danger` …". This keeps the test's "kinds" claim tied to the sentence that still holds it.
- `:1564` — `D-40` → `D-513`. The sentence "The bar of the practice of a tree on the screen Postać has a darker track …" stands in D-513, unchanged in wording. The line `:1565` (D-199) is unchanged.

### CSS comments

- `src/browser/character-screen.css:12-13` (header comment of the screen Postać): the citation now names `The screen Postać` and `Menu bar, the menu „Konto” and the list of programs` (the 1344 px width, which that section now states). `:17-18`: the "no card, no heading" part now also cites `Section headings, group headings and cards`, which states it (the tab's name is the heading).
- `src/browser/accounts-screen.css:12-13`: the 24 px / no-belt title now also cites `Section headings, group headings and cards`, which states the title rule. The `The list of accounts` citation stays; that section still says the title is in `text-strong`.
- Kept as they are, because the cited section still stands: `src/browser/character-screen.css:47` (← Siedziba rule, still in The screen Postać), `:299` (header card picture rules, still in The screen Postać), `src/browser/knowledge-screen.css:9` (The screen Wiedza, which lists D-416 as the decision carrying the layout).

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Syntax | `node --check tests/view/character-screen.test.mjs` | 0 | ok |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 1 | 21 errors, none at the three files changed by this slice (see below) |
| Focused test | `npm test -- tests/view/character-screen.test.mjs` | 0 | 47 pass, 0 fail, 14:13:31 to 14:13:42 |

Foundation check: the 21 errors (none in this slice's files) are all "the quotation stands in no binding sentence" errors on `decision:` lines of later slices:

- `tests/view/condition-window.test.mjs:757` (D-44)
- `tests/view/end-question.test.mjs:259` (D-44)
- `tests/view/end-window.test.mjs:611` (D-44)
- `tests/view/menu-bar.test.mjs:471` (D-44)
- `tests/view/previous-save.test.mjs:1041` (D-44)
- `tests/view/program-list.test.mjs:112`, `:216`, `:580` (D-44)
- `tests/view/program-panel.test.mjs:1431` (D-44)
- `tests/view/rule-editor.test.mjs:483` (D-44)
- `tests/view/rule-window.test.mjs:540` (D-44)
- `tests/view/run-header.test.mjs:208` (D-44), `:209` (D-311), `:626` (D-40), `:627` (D-39), `:679` (D-39)
- `tests/view/scene.test.mjs:987` (D-40)
- `tests/view/send-card.test.mjs:301`, `:424` (D-329)
- `tests/view/trip-plan.test.mjs:505` (D-44)
- `tests/view/world-area.test.mjs:750` (D-40)

The full output is at `.runs\executor-16-fc.txt`.

Not run: the full gate (held back by the launch message); `npm ci` (not needed, `node_modules` was already present in the worktree although the handoff said it was absent).

## Own-work check (section 3)

- Requirement: every `decision:` line of the three test lines quotes a binding sentence where it now stands, and the test code and expectations stay as they were.
- Check: the foundation check reports no error at `tests/view/character-screen.test.mjs`; `npm test -- tests/view/character-screen.test.mjs` passes 47 of 47; `git diff` shows only the three quote lines and comments.
- Nothing failed; no rerun was needed.

## Other places that state what changed

- Search: `git ls-files` plus `rg` for "The screen Postać", "The screen Wiedza", "The list of accounts" and for the three test-line quotations, across `src/`, `tests/`, `foundations/` and `.claude/skills`.
- Found and changed (within this slice): the three CSS comments listed above, and the three test decision lines.
- Found and not changed (outside the slice's Change, named only):
  - `src/browser/view/character-skills.ts:70`, `src/browser/view/character-screen.tsx:2`, `src/browser/view/knowledge-screen.tsx:2`: they cite the screen names as decision references, which still hold.
  - `tests/view/character-gear.test.mjs:180` (D-454), `tests/view/knowledge-screen.test.mjs:546` (D-416), `tests/view/headquarters-screen.test.mjs:1469`, `tests/view/account-screen.test.mjs:3435,5432`, `tests/view/team-lines.test.mjs:227,235` (D-217 with its "The screen Postać" quote): these are other slices' `decision:` lines; their quotes still match their decisions.
- No decision's *Verification* was edited.

## Questions

1. `src/browser/knowledge-screen.css:62` — citation `styleguide rule "The screen Wiedza"` for "a column is at least 12em wide, a width in which an icon and a name such as „Wytwórz — ognisko” stand on one line, but at most half the area …". This rule stood in the Wiedza section of `guidelines/styleguide-browser-view.md` before commit `039d2650` ("the rules … of Wiedza leave for length but one") and no longer stands there. `rg "12em"` finds nothing in the styleguide or in `foundations/decisions.md`. Left uncorrected: I did not restore it or invent a citation.
   - Recommended answer: the orchestrator decides with the human whether the rule goes into D-416 (the decision of the Wiedza layout) through `the-way-record-decision`, or whether the comment keeps the number and loses the citation. Restoring it into the styleguide breaks its token limit, as the orchestrator's notes say.
2. `src/browser/knowledge-screen.css:86-92` — citation `(D-416, D-487; styleguide rule "The screen Wiedza")` for "Every line breaks between its words in the column of its thing …". D-416 and D-487 cover the name, the description and the source lines, but the line-breaking part was in the same removed Wiedza rules (`039d2650`) and no longer stands in the styleguide or the log.
   - Recommended answer: the same as question 1; decide together.

## Unread material

- `guidelines/coding.md`: read the first 6000 of 17861 characters only (the start, the list of kinds and the Linter and Formatter rules). The rest was not read; no product code beyond CSS comments changed, so the comment-only change did not need its later rules. Named by the handoff as "read before changing product code".
- `foundations/decisions.md`: read D-447, D-44 and D-507 whole in their ranges; D-416 and D-487 read only in their first paragraphs; D-513 read by grep (the sentence). The handoff names ranges `5005-5031` and `5230-5252`, read in full.
- `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `task-frozen.md` (lines 50-56 only, items 7 and 9): read whole or in the named range.
- `foundations/part_map.md`: not read (the handoff names it only as the guide to the part's files; no file outside the three changed was touched).

## Searches not found or unclear

- "a column is at least 12em" (Wiedza) — not found in the styleguide or the decisions; see Question 1.
- "Every line breaks between its words" (Wiedza) — not found in the styleguide or the decisions; see Question 2.
- The header-card "no heading" wording in the comment at `src/browser/character-screen.css:299` — only partly stated in the Postać section; kept because the picture rules still stand there.

## Defects left uncorrected

- `src/browser/knowledge-screen.css:62` and `:86-92`: citations of a removed styleguide rule (Questions 1 and 2).

## Working copies

None made. The logs `.runs/executor-16-fc.txt` and `.runs/executor-16-npmtest.txt` are output files in the worktree's ignored `.runs/` (the foundation check and the focused test output), kept as evidence; they are not working copies.
