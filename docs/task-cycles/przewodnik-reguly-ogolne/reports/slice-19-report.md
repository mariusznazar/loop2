# Slice 19 report — the editor, the window of a rule and the hints

**Status:** done

**Commits:** `20e5675c` — test: :memo: the comments of the program panel's stylesheet, of the hint control and of the run screen cite the rules where their sentences now stand (base `fa523b5e`).

**Check result:** focused test `tests/view/hints-run-screen.test.mjs` passed 8/8 (exit 0). Foundation check exits 1 with 19 errors, all `decision:` lines of test files of slices 20–25 (listed below); none is in this slice's *Change*. The full gate was not run (held back by the launch message).

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/program-panel.css` | 4 | 3 |
| `src/browser/view/controls/react-hint.tsx` | 2 | 1 |
| `src/browser/view/run-screen.tsx` | 1 | 1 |

Comments only; no code, no test, no expectation changed.

## Each comment at the plan's base

Judged against the current `guidelines/styleguide-browser-view.md` (the rules were trimmed by the styleguide slices; the body text moved to the decisions) and `foundations/decisions.md`.

1. `src/browser/program-panel.css:94` — cites "The window of a rule and of a rule group". The rule still says the window lies in an `accent` frame directly under its row. Kept.
2. `src/browser/program-panel.css:241` — cited "Program editor" for the row and header typography. That rule now names D-292, D-293, D-93, D-279 and nothing about typography; D-295 is named by "The screen Programy". Changed to cite the decisions with the two rules that name them. D-297 is named by no rule; the comment cites it as a decision only, and the report says so.
3. `src/browser/program-panel.css:579` — cited "Program editor" for the rule panel block. The window rule names D-288, D-302, D-306; "Program editor" names D-290, D-293. Changed to cite both rules.
4. `src/browser/program-panel.css:601` — cites "The window of a rule and of a rule group" for the window's place, width and frame. The rule still says the `accent` frame directly under the row, and the decisions D-288, D-311 are cited in the comment. Kept.
5. `src/browser/program-panel.css:740` — cites the window rule for the field "Warunek" as a list. The window rule still names D-288 and D-306, which carry the field. Kept.
6. `src/browser/program-panel.css:866` — cites the window rule for the row controls; the rule still says "Usuń warunek" is not a plain button, and D-44 / D-288 are cited in the comment. Kept.
7. `src/browser/view/controls/react-hint.tsx:120` — cited "Hints of the tutorial" and "Focus does not fall to the page". The focus sentence is still in "Focus does not fall to the page" (it still says focus falls to the page on an out-of-reach element). The `✕` reach sentence is in D-482 (the decision names the `✕` staying in reach, save under a window of a rule). Changed: "Hints of the tutorial" replaced by D-482; the focus rule kept.
8. `src/browser/view/run-screen.tsx:134` — cited "Hints of the tutorial" for the stacking of hints under „Teraz” (those of the body row in the stack of the one under „Teraz”; one stack at the place of the topmost). That sentence no longer stands in the styleguide or in the log (see Searches). Changed to cite D-482 and D-334 for the hints and for „Teraz”, and not the stacking order. The gap is reported below and not filled.

## Own-work check (section 3)

- Requirement: the comments name the rule where its sentence now stands; a comment whose cited rule still says it stays; only comments change.
- Check: `git diff fa523b5e..20e5675c --stat` shows 3 files, comment lines only (read in the diff); `npm test -- tests/view/hints-run-screen.test.mjs` runs the modules and the real stylesheets: exit 0, 8 pass, 0 fail. The test log is `.runs/task-cycles/przewodnik-reguly-ogolne/reports/slice-19-focused-test.log`.
- Foundation check: `python -B .the-way/elements/common/foundation_check.py` exit 1, output `.runs/task-cycles/przewodnik-reguly-ogolne/reports/slice-19-foundation-check.log`, 19 errors, all "the quotation stands in no binding sentence" for `decision:` lines of tests in slices 20–25 (`condition-window.test.mjs:757`, `end-question.test.mjs:259`, `end-window.test.mjs:611`, `menu-bar.test.mjs:471`, `previous-save.test.mjs:1041`, `program-list.test.mjs:112/216/580`, `program-panel.test.mjs:1431`, `rule-editor.test.mjs:483`, `rule-window.test.mjs:540`, `run-header.test.mjs:208/209/626/627/679`, `scene.test.mjs:987`, `trip-plan.test.mjs:505`, `world-area.test.mjs:750`). Each is named by the plan for a later slice (Slices 20–25).
- No walkthrough: the change alters no behaviour a user sees and no screen look; `walkthrough.md` and `ui_check.md` were not read.

## Working copies

- `npm ci` ran once in the worktree (exit 0; `node_modules` now present). This is the environment, not a working copy.
- A copy of the base styleguide (`git show 27e72a9e:guidelines/styleguide-browser-view.md`) was made in `.runs/executor-19/` to compare the rule sections; it and the check logs were removed from there, the directory removed. The two logs were kept in `reports/` as above.

## Other places that state what changed

Search: `rg -n "Hints of the tutorial|Program editor|window of a rule|The screen Programy|Focus does not fall" src tests`, read as hits.

- Changed by this slice: the three comment sites above.
- Named, not changed (outside *Change*):
  - `src/browser/styles.css:1834` — "styleguide rule "Hints of the tutorial"" over the frame of a hint and the stack of hints (the stacking claim of item 8 again).
  - `src/browser/run-screen.css:107` — "Hints of the tutorial" for the hint itself.
  - `src/browser/view/team-cards.tsx:174`, `src/browser/view/maps-screen.tsx:21`, `src/browser/view/condition-field.tsx:25`, `src/browser/view/rule-window.tsx:331` — "Focus does not fall to the page" citations; that rule still says it, so they stay.
  - `src/browser/programs-screen.css` and `src/browser/view/program-panel.tsx`, `src/browser/view/rule-panel.tsx`, `src/browser/run-screen.css:69` — cite the window rule for the area; not named by the plan for this slice; left.
  - `tests/view/*.test.mjs` — `decision:` lines and comments quoting rules; those are the later slices' files.

No other place in *Change* holds the stacking sentence.

## Unread material

- `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md` — the handoff names them; I read only the parts of the styleguide I cited (its "Program editor", "The window of a rule and of a rule group", "Hints of the tutorial", "Focus does not fall to the page", "The screen of a map run", "The screen Programy" sections) and the base styleguide's hint and window sections. The testing and coding guidelines were not read: this slice changes comments and runs no test that needs them, but that is a gap of reading, not a check.
- `foundations/decisions.md` — read by search and by the parts of D-482, D-334, D-288, D-292–D-297, D-507–D-511 found, not whole.
- The plan `plan.md` — only its header; the slice section is the copy in the handoff.
- `task-frozen.md` — the handoff's "To do, item 9" line range was not opened by me; the slice's Goal is taken from the handoff copy.

## Searches not found or unclear

1. The stacking sentence of "Hints of the tutorial" (base `guidelines/styleguide-browser-view.md`, the list of hint placements, base lines ~2130–2140: hints 4, 7, 8 and 5 "w jednym stosie w kolumnie programu" and hint 3 "tuż pod „Teraz”", and the order of the stack). Searched the current styleguide for "stos", "stack", "jednym stosie", "tuż pod „Teraz”", and the decisions for "stack", "one over another", "topmost", "under „Teraz”", "in its stack": no hit that states the order. The list of hint placements was removed from the styleguide when its rule was trimmed, and no decision carries it. The comment at `src/browser/view/run-screen.tsx:134` and `src/browser/styles.css:1834` still state it. Needs a decision by the orchestrator: a sentence for D-482 (or a styleguide sentence), or a removal from the comments.
2. "The screen Programy" names D-295 and "Program editor" names D-292/D-293/D-93/D-279; D-297 is named by no rule or section of the styleguide. The comment at `program-panel.css:241` cites it as a decision only.
3. The typography of the program editor's rows and headers (`text`, `text-label`, `text-strong` per part) is no longer in the styleguide's "Program editor" rule; I found no decision sentence that states it in those words. The comment cites the decisions named above, which the rule lists. Unclear whether the decisions state the colours of each part.

## Defects left uncorrected

- The stacking claim of item 8 and of `styles.css:1834` (see Searches, item 1): the sentence stands nowhere now. Not corrected here, since the sentence has no place to point to and inventing one is outside this slice.
