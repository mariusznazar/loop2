# Report: executor-27 (Slice 27, the sign of the move stands at the condition)

**Status:** done with concerns (the greying of the Goal, choice 1 below).

## Files and commit

Commit `b6f22272f` (not pushed):

| File | Added / removed |
|---|---|
| `src/browser/announced-sign.css` (new) | +16 |
| `src/browser/index.html` | +1 |
| `src/browser/view/rule-sentence.ts` | the piece of the move's words carries `icon` |
| `src/browser/view/rule-row.tsx` | `SentenceParts` draws `GameIcon` and the words in `.announced-words` |
| `src/browser/view/function-rows.tsx` (outside *Change*) | the lines „teraz:” / „potem:” draw the condition through `SentenceParts` |
| `tests/view/announced-sign.test.mjs` (new) | +170 |

Total of the commit: 216 insertions, 5 deletions. `condition-field.tsx`, `variable-choice.tsx` and `react-button.tsx`, named in *Change*, needed no edit: the first two already draw through `SentenceParts`, and the button takes the sentence as it is.

## Checks

| Command | Result |
|---|---|
| `heavy.py -- npm run build`, then `heavy.py -- node --test --test-concurrency=2 tests/view/announced-sign.test.mjs`, before the code | 4 of 4 fail on assertions (no sign drawn) |
| `heavy.py -- npm run build` | built; `dist/public/announced-sign.css` present |
| `heavy.py -- node --test --test-concurrency=2` on `announced-sign`, `condition-lines`, `rule-plaques`, `game-icon`, `shared-controls`, `rule-legend`, `function-rows`, `function-variable-rows`, `variable-choice`, `opponent-prepares-pick`, `gone-part-lines` (all `tests/view/*.test.mjs`) | 280 pass, 0 fail |
| `heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_design_token*.py"` | 7 tests OK |
| `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 2 tests OK (`rule-row.tsx` has 955 lines) |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 7 errors, all quotations in test files this slice does not touch (`tests/sim/saved-game-spells`, `tests/view/chronicle-game`, `gear-words`, `program-editor`, `spell-trees`, `tabs-area`); not measured on the base |
| `npx eslint` on the three changed view files and the new test | no output |
| `npx prettier --check` | the new test only; fixed with `--write` before the commit. Run again after that formatting: 4 pass, 0 fail |

## Own-work check

Requirement most likely missed: "wherever a condition stands in the line of a rule inside a function". The lines of a folded use wrote the condition as one string, so no sign would stand there. A test case for that line failed first and passes now; the walk showed it in both layouts.

## Walk

The change alters what a screen shows. Checked on Windows, Chromium through Playwright CLI, `npm run local` at `https://127.0.0.1:63162`, made-up account `walk27@example.test`; computer layout 1280 x 720, phone layout 360 x 740 with touch. States composed with the simulation: the wolf met, a program with the move in a group condition, in rules and in a function; one state in a live fight with the wolf.

| Case | By what | Verdict |
|---|---|---|
| Rows and group header in a map run | screen, DOM reading | pass, both layouts: 16 px, own colours, no plate, `aria-hidden`, no filter |
| Line „potem:” of a folded use | screen, DOM | pass, both layouts |
| Rows and header on „Programy” (the panel) | screen | pass, both layouts |
| Editing of a rule: its sentence and the rows of „Kiedy” | screen | pass, both layouts; at 360 px the line breaks before the sign, which stays with its words |
| Rules of the function on its page | screen | pass, computer layout |
| Choice of variables made from a group | screen, DOM | pass, phone layout |
| Signs of the blows against those over the wolf | frames of the scene in a fight | pass: the same orange „!” and red „!!” |
| Phone measure (`phone-measure.js`) on „Programy”, editing, variable choice, map run | script | all lists empty, no side scroll |
| Side observation | screen, DOM | on the phone the row of a folded use leaves its sentence 116 px wide (collapser, number and side column), so „potem: …” stands in a narrow column of several lines. The sentence column is set by rules this slice does not touch; not compared with the base |

Console: no error on the last run; no `uncaught` or `scene-not-drawn` line found. Saved at `.runs/checks/executor-27-console.txt`.

**Not checked:** a greyed sign (no state found, choice 1); the editing of a group condition in the browser (same field as a rule's, its header and rows were not opened); unfolded rows of a use (the rows of a rule, covered by the same component); the variable choice in the computer layout; Firefox and Edge; a real phone.

## Screenshots (public repository, commit `4f5c9a95569a40750b7060e1cef68ac62b1190cb`)

```text
![The list of rules in a map run with the signs, and the signs over the wolf](https://github.com/mariusznazar/screenshots/blob/4f5c9a95569a40750b7060e1cef68ac62b1190cb/loop2/walka-z-zapowiedzia/announced-sign-run-desktop.png?raw=true)
![The editing of a rule on a phone with the signs beside their words](https://github.com/mariusznazar/screenshots/blob/4f5c9a95569a40750b7060e1cef68ac62b1190cb/loop2/walka-z-zapowiedzia/announced-sign-editing-phone.png?raw=true)
```

## Choices

1. **Greying.** The sign is the shared `GameIcon`, so it greys in a disabled or `aria-disabled` button by the rule of `styles.css` that greys the icons of actions; no code of its own. I found no screen that today draws a condition with a move in such a button, and nothing else marks a condition as one that "does not work now". Rejected: greying a condition that is not met now (the marks and bars already say that, and "cannot be picked" is another state). Cost if wrong: one CSS rule and the class that selects the condition meant.
2. **`function-rows.tsx` changed outside *Change*** (a small mismatch of the plan): without it the Goal's "rule inside a function" is not met on a folded use. Rejected: leaving the line as text. Cost if wrong: revert of 4 lines.
3. **The whole words of the move stay on one line** with the sign (`white-space: nowrap` on „mocny cios”), not the first word alone. Cost if wrong: one CSS rule.
4. **Strings stay without a sign:** the chronicle, the end window, the fault explanations and the tutorial write a condition into a sentence of text; the Goal names the lines of rules, groups and the editing.

## Reaches beyond the dispatch

- `function-rows.tsx:40-135`, `rule-editing.tsx` (`inSentence`), `rule-pick.tsx` (action sentence): to find every user of the sentence pieces.
- `foundations/decisions.md` D-1242, D-1243 (the latter is the entry of row 9): the wording of the sign.
- `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs`: for the walk.

## Working copies

`.runs/executor-27/` (composed states, scripts, screenshots), `.runs/screenshots/` (clone) and `.playwright-cli/`: removed. `.runs/checks/executor-27-console.txt` stays until the end of the cycle, as the skill of the game gives. The local start and the browser are closed.

## Other places that state what changed

Searched `program-functions.css` for lists of the stylesheets (only `src/browser/index.html`, changed) and the words about the sign at the condition (only the rationale of D-1243 found, which stays). Updated the head comments of `SentencePiece` and `SentenceParts`. No code was taken over.

**Unread material:** none.

**Searches not found or unclear:**
- What "a condition that does not work now" refers to (choice 1).
