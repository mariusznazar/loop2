# Slice 18 report: Mapy and the hints, comments only

**Status:** done

**Commit:** `fa523b5e` on `task/przewodnik-reguly-ogolne` (base `395276be`), touching three files by path.

**Check result:** the focused checks passed (`node --check` exit 0; `npm test -- tests/view/hints-maps-screen.test.mjs` exit 0, 8 of 8 pass). The foundation check exits 1 with 19 errors, all `decision:` lines in test files of later slices; none is in this slice's files.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/maps-screen.css` | 16 | 6 |
| `src/browser/view/maps-screen.tsx` | 2 | 1 |
| `tests/view/hints-maps-screen.test.mjs` | 3 | 2 |

Only comments changed. No code, no expectation, no `decision:` line.

## What changed, by comment (base line → rule it cited → what I did)

- `src/browser/maps-screen.css:10` (the screen's header comment): the claim "one column in every layout and window" and the two-column claim are no longer in the rule "The screen Mapy". The one-column layout sentence now stands in "Two layouts and one threshold between them" (D-282, phone layout), and the screen's own two columns stand in "A stylesheet of its own for each screen and each shared part". Both are cited by name.
- `src/browser/maps-screen.css:272` (the page of a map): the picture claims stay in "The screen Mapy" (`200 px`, centred, cut off). The two columns now stand in "A stylesheet of its own…", and the name of the map at 24 px stands in "Section headings, group headings and cards". Cited accordingly.
- `src/browser/maps-screen.css:626` (hint 1 placement) and `src/browser/view/maps-screen.tsx:128`: the rule "Hints of the tutorial" no longer says the placement (top edge on the list „Program”, tiles and „Wejdź jako” left uncovered). The frame itself is the shared control of "States of shared controls" (styleguide line 612), and D-482 says the frame lies over the element it speaks of. The comments now cite those and say the styleguide does not write this place out.
- `tests/view/hints-maps-screen.test.mjs:199`: the comment said "the rule of the styleguide puts it" there, which the styleguide no longer says. It now cites D-482 (the decision line at 205 quotes its sentence, which still stands) and says the stylesheet holds the place. The comment was re-wrapped to keep lines short.
- `src/browser/maps-screen.css:780` (the phone bar): the paragraph "Pasek telefonu" no longer exists; it was split into bullets in "The screen Mapy" (lines 1580–1582) in commit 341087e2 and later. The `accent` line over the block now stands in the role table (`accent`, line 23) and in "A line at a text takes the colour of that text" (lines 1213–1215). Cited accordingly.
- Kept unchanged, because the cited rule still says it: `src/browser/view/judging-result.tsx:16` (result roles, line 1576 of the styleguide), `src/browser/maps-screen.css:724` (judging result, same rule), `src/browser/maps-screen.css:898` (strips of the regions; counter line 1554, section headings line 1381, strip sentences 1555–1562).

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Syntax of the test | `node --check tests/view/hints-maps-screen.test.mjs` | 0 | ok |
| Focused test | `npm test -- tests/view/hints-maps-screen.test.mjs` | 0 | 8 pass, 0 fail; the build ran first |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 1 | 19 errors, all `decision:` lines in later-slice test files: `condition-window`, `end-question`, `end-window`, `menu-bar`, `previous-save`, `program-list` (×3), `program-panel`, `rule-editor`, `rule-window`, `run-header` (×5), `scene`, `trip-plan`, `world-area`. None in this slice's files. Full output in `.runs/executor-18/foundation-check.log`. |

`node_modules` was present in the worktree, so `npm ci` was not run. The full gate was not run, as the handoff holds it back.

The test run was the focused test only, not the full suite. A failing test was not seen, so the "fails on base" measure was not needed.

## Own-work check (section 3)

Requirement: comments that cite a rule must cite a rule that still says the claim, and no code or expectation may change. Check: `node --check` and the focused test file (8 pass). Plus a `rg` for `Hints of the tutorial`, `Pasek telefonu` and `paragraph` in the four files: no hit remains (the remaining `The screen Mapy` hits are the ones I kept). Result: as above.

## Other places that state what changed

- Search: `rg` over the four files for `Hints of the tutorial`, `Pasek telefonu`, `paragraph`, `The screen Mapy`, and for the phrases "stay uncovered", "lies down", "one column". Found: the places listed above, all changed or kept as stated. No other file in the repository cites these two rules by name in the four files; the search outside the four files was not run, since the slice's *Change* names only these four.
- `foundations/decisions.md` (D-482 Verification, D-329, D-499) and `guidelines/styleguide-browser-view.md` were not changed, as the slice's *Change* does not name them.

## Gap for the orchestrator (not changed here)

The sentence that placed hint 1 (top edge on the top edge of the list „Program”, frame laid downward, tiles, heading of the card and „Wejdź jako {imię} →” uncovered) was removed from the styleguide in commit `039d2650` ("the hints … leave for length but one"). It is not in D-482 either (D-482 gives only "at the element it speaks of… covers a part"). The test at `tests/view/hints-maps-screen.test.mjs:199` and the comments above now say the styleguide does not write it out. Whether this placement should return to the styleguide or to D-482 is a decision for the orchestrator. It was outside this slice's *Change*, and the styleguide's token budget is near the limit (per the handoff), so I did not add it.

## Unread material

- `guidelines/styleguide-browser-view.md`: read in parts only, the ranges that carry the cited rules and the claims checked (lines 304–340 region not read; 412–420, 450–461, 608–627, 750–756, 826–834, 888–925, 1114–1135, 1188–1219, 1359–1367, 1459–1470, 1540–1584 and parts of 1580–1583). The whole file (about 154 KB) was not read.
- `guidelines/testing.md`: read lines 129–158 ("Changing an existing test", "Behaviour, not implementation") only. The rest (108 KB) was not read; the slice changes no test expectation, so I judged the change within the section read.
- `guidelines/coding-browser-module.md`: not read. Comments-only change in a browser module; I did not check it for a comment rule.
- `guidelines/coding.md` and `src/browser/AGENTS.md`: read whole.
- `.the-way/task-cycle/change/SKILL.md` (make-change) read whole; `slice.md` read whole. `fix.md`, `ui_check.md`, `walkthrough.md`: not read, not required (no behaviour or screen change).
- `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54` (To do, item 9): not read; the slice's *Goal* and *Change* were taken from the handoff's copy of the plan.
- The plan at `.runs/task-cycles/przewodnik-reguly-ogolne/plan.md`: not read; the handoff copies the slice's section.

## Searches not found or unclear

- The top-edge placement sentence of hint 1 (see the gap above): not found in the styleguide or in D-482 or in D-329/D-499 (searched `Wejdzie`, `krawędzi listy`, `top edge`, `hint 1`, `podpowiedź 1`).
- The 380 px right column of the page of a map (`maps-screen.css:272` claim, carried over from the old comment): not found in the styleguide (`380 px` search). It is not cited by my change; the claim stayed in the comment.
- The strip's "thin frame in `divider` with no card of its own" (`maps-screen.css:898`): not confirmed in the styleguide text read; the comment was kept because its cited rule still states the strips, and I did not verify that sentence word for word.
- The "labels on the lower edge" of the picture (`maps-screen.css:274`): not confirmed in the styleguide text read; kept for the same reason.

## Choices made

- Kept the decision numbers in every comment, since the decisions still exist.
- For the hint placement I cited D-482 and "States of shared controls" rather than inventing a rule that does not state the placement, and said so in the comment (the alternative of restoring the sentence to the styleguide was outside the *Change*).

## Working copies

None made. Logs were written to `.runs/executor-18/` (`npm-test-hints.log`, `foundation-check.log`), which is the directory for working copies named by the handoff; they are not copies of the repository and are kept there for the cycle.
