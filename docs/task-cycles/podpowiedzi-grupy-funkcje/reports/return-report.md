# Report — the return step

- **Status:** done with concerns
- **Range read:** 089ac980d..eff25be47 · **Commit:** b417cdf2810a62b245f4a8afcb3f00f57104f35c (not pushed)
- **Changed:** `foundations/decisions.md` (Verification of D-482, D-536, D-1190, D-1191, D-1192) · `tests/view/program-advice-words.test.mjs` and `tests/view/tutorial-program-advice.test.mjs` (lines `decision:` only) · `src/browser/view/over-screen.tsx` and `src/browser/view/controls/tutorial-reach.ts` (one comment each)

## What no longer matched, and how it was corrected

- D-482, D-536, D-1192: parts named unchecked, and their pairs, that tests of the change now hold were removed. D-536 and D-1192 now read `Verification: none`. D-482 keeps its two older unchecked parts and their older pair.
- D-1190, D-1191: "no test checks any part" was no longer true. Each now names only what no test holds, with a pair for that part.
- Lines `decision:` were added to existing tests for sentences those tests already held without a line (D-1190, D-1191, D-1192). No test body changed.
- The comment of the sheet in `over-screen.tsx` said a hint scrolls only to bring its element into sight; the hint also scrolls for the window's room and before the blank room goes. The header of `tutorial-reach.ts` said only a step scrolls; the window does too.
- No binding sentence was changed, so no entry takes a new mark. D-810, D-1193, D-396, D-525, D-526, D-1142 and the part map entries of browser-view and simulation match the code.

## Where each settlement and choice stands

- Rows 1-3: D-1190, D-1191, D-1192; rows 4, 6, 7: D-536; row 5: D-482 (the foundation step, reports/foundation-report.md). No row or projected entry was missed. No new decision, number, glossary term, environment fact or part map change.
- Choice (a), „zapisz program” only over a copy that is to be saved: the game's data (`src/browser/sim/data/hints.ts`, the text `copyProgram` and its comment), held by `tests/view/program-advice-words.test.mjs` and `tests/view/tutorial-program-advice.test.mjs`. No entry.
- Choice (b), the header of a group on a phone does not depend on its counts: `guidelines/styleguide-browser-view.md`, the rule of the header of a group, held by `tests/browser/screen-layout.test.mjs`. No entry.
- Choice (c), the last sentence of point 9 stays: the game's data, the four texts of `sameRules`, held by `tests/sim/hints.test.mjs`. No entry.
- A step waits at an open sheet only where closing it would give the frame a place: D-536 already says it ("where the sheet leaves it no room"), and `waitsAtSheet` does that. No word added.

## Rows of the questions table (no entry)

- P-7 of the plan: a closing leaves the hint that stands, while it fits, and brings no other. It is held by the test „a closing leaves the hint that stands while it fits”. D-1192 does not say it, and neither the task nor its rows give the words, so by the handoff's limit it did not go into the foundation. This is the one concern: a reader of D-1192 alone could expect the common condition to take the place of a standing hint of a long group.
- A scroll a hint makes closes no open sheet: the behaviour stood before this change, stays in the code's comment and its tests.

## Parts and their checks

- **D-482, blank room:** held (`tests/view/tutorial-step.test.mjs`, `tests/browser/tutorial-phone.test.mjs`). Unchecked as before: what a text says, that screens take words from the data.
- **D-536, bottom place first; above pinned zones and an open sheet; the one scroll; waiting at a sheet:** held (`tests/view/tutorial-step-place.test.mjs`, `tests/view/tutorial-step.test.mjs`, `tests/view/tutorial-layer.test.mjs`).
- **D-810, the altered sentence (Programy without a map run, as the steps of D-1190 and D-1191):** unchecked, as its Verification names (where the step stands, that it stops no map run).
- **D-1190:** the closing and eight rules, the split that acts as before, header and count, „Rozumiem”, Programy, once and again: held. Unchecked: a folded group, changes nothing, the screen of a map run and no stop there.
- **D-1191:** the closing and the same rules, the function that acts as before, the second place and its order, a group with a use, „Rozumiem”, both screens, once: held. Unchecked: a folded group, changes nothing, rules split by another one, differing conditions of the two groups, an element that does not work, coming again after the hints are brought back.
- **D-1192:** all three sentences held (`tests/view/tutorial-program-advice.test.mjs`).
- **D-1193:** unchanged; its unchecked part stays.

## Checks

Free memory before the runs: 12.3 GB.

- `npm test -- <file>`, one file a run: `program-advice-words` 9/9, `tutorial-program-advice` 8/8, `over-screen` 31/31.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings. Prettier on the four changed source and test files: clean.
- Not run: the full gate and `tests/quality` (CI on the request is the gate), no browser.

## Rest

- **Working copies:** `.runs/return/` held one edit script; script and directory removed.
- **Other places:** searched `src`, `tests`, `guidelines` and `.claude` for the altered statements and the numbers D-482, D-536, D-810; nothing else to correct.
- D-501 says a step "stands beside" its element; on a phone a later step stands at the bottom of the window. D-501 speaks of the kinds of controls and D-536 gives the place, which already had the bottom of the window before this change, so it was left.
