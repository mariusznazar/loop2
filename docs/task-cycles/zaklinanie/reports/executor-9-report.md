# Report — executor of slice 9: the words of a piece tell its enchantment

## Status

done

## Files and commits

Commit `de38df5b` `feat: :sparkles: tell the enchantment of a piece after its numbers` (base `fbb9262f`), not pushed.

- `src/browser/view/gear-lines.ts`: `ENCHANTMENT_WORDS` and `enchantmentWords`; the former body of `pieceNumbers` is now `kindNumbers`, and `pieceNumbers` is that plus the enchantment.
- `tests/view/gear-words.test.mjs`, `tests/view/wearable-words.test.mjs`, `tests/view/hand-piece-words.test.mjs`: 128 lines added before Prettier rewrapped `gear-words.test.mjs`.

## Checks

Failing runs first, before the code (all three failed on the missing enchantment words):

- `npm test -- tests/view/hand-piece-words.test.mjs`: exit 1
- `npm test -- tests/view/wearable-words.test.mjs`: exit 1 (2 new cases)
- `npm test -- tests/view/gear-words.test.mjs`: exit 1

After the code:

- `npm test --` on `hand-piece-words`, `wearable-words`, `gear-words` (run again after Prettier), `item-badges`, `item-details`, `chest-pieces` under `tests/view/`: exit 0 each
- `npm run typecheck`: exit 0
- `npx eslint` on the four changed files: exit 0
- `npx prettier --check` on the four changed files: one warning, on `gear-words.test.mjs`; fixed with `npx prettier --write` before the commit
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: **exit 1, 27 errors**. The same command on a working copy of the base `fbb9262f` gives exit 1 with identical output, so none is this slice's. The errors are quotations in other test files that stand in no binding sentence of their decision (D-495, D-337, D-306 among them). The run without the switch gives the same output.
- Full `npm test` and `tests/quality`: not run (handoff; CI runs the gate).

No check ran longer than 15 minutes.

Memory: 5.3 GB was free before the first test run. I did not read it again before the second round of test files and the typecheck, and a reading after them showed 4.3 GB, so the 5 GB limit may not have held there. The walk waited until more than 6 GB was free.

## Own-work check

Requirement most likely unmet: a place that writes the numbers of a piece without going through `pieceNumbers` (To do, point 6, "wszędzie tam, gdzie stoją jego liczby"). Check: searched `src/` for `pieceNumbers`, `pieceWords`, `mainHandWords`, `usesWords`, then walked each place. The only other writer is `usesWords`, the badge of a tool in a pocket, and a tool takes no enchantment (D-791). All places walked showed the words.

## Decision and tests

The new cases carry `decision: D-467` with its sentence on the words of an enchanted piece. D-467's *Verification* still says "No test holds yet the words of an enchantment". As the handoff tells, I left the entry as it is: **that sentence is now out of date**.

## Walk

The change alters what the player sees. Run on Windows 11, headless Chromium through Playwright CLI, `npm run local` at `https://127.0.0.1:52867`, with a state composed by the simulation and sent by the save request. Computer layout 1280 x 720; phone layout 360 x 740 with touch.

| Case | By what | Verdict |
|---|---|---|
| Chest: each enchanted club and tunic has its own tile beside the unenchanted one, name and `title` with the enchantment | screen Siedziba, tab Skrzynka, both layouts | passed |
| Chest details write the numbers and the enchantment under the name | details of all six tiles on the computer; the warm tunic on the phone | passed |
| Postać: lines and tile names of the flame club and the tunic with „ciepło 60 min” | screen Postać | passed (lines in both layouts, tile names read on the computer and in the phone snapshot) |
| Pick of the main hand: heading; cells for plain, „szron”, „żar 5 na turę”, „płomyk 4” | screen Postać, both layouts | passed |
| Pick of the torso: heading with 60 min; a plain cell and a cell with 90 min | screen Postać, both layouts | passed |
| Badge of the main hand on a map run with „płomyk 4” and with „żar 5 na turę” (the longest) | screen of a map run; computer (płomyk), phone tab Plecak (both) | passed; at 360 px the badge is 318 px wide |
| Phone layout: no sideways scroll, no text over its frame | `phone-measure.js` on the chest with details open, both picks and the map run | passed; with the details sheet open the measure lists the controls under the sheet as taking no touch, which is the sheet covering them |
| Side observation | all of the above | one, below; console errors on the phone run: 0 |

What I did not check:

- The badge with „szron” on the screen of a map run (the unit tests and the chest and pick cells cover the word).
- The computer layout of the map run with „żar”.
- „tu nie działa” on a map that suppresses enchanting (D-467): not in this slice's *Goal*, so left to the slice that owns it. I did not check which one that is.
- The chronicle of the walk was not saved: the map runs stood paused at minute 0. The console was saved to `.runs/checks/executor-9-console.txt` (since the last load only).

Outside the task's scope, observed and not corrected: at 360 px the details sheet of the chest lays the values of its pairs („Skąd”, „Bazowo, bez wprawy i umiejętności”) in a narrow column, wrapping almost word by word. This slice does not touch that layout; I did not check it on the base.

Screenshots (public repository of screenshots, made-up account only):

![Postać on a phone: lines and pick of the tunic with their enchantments](https://github.com/mariusznazar/screenshots/blob/1a3ca19587763e61c02a37baf2715fae66e02009/loop2/zaklinanie/slice9-gear-phone.png?raw=true)

![Map run on a phone: the badge of the club with ember](https://github.com/mariusznazar/screenshots/blob/1a3ca19587763e61c02a37baf2715fae66e02009/loop2/zaklinanie/slice9-run-badge-phone.png?raw=true)

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md` and `walkthrough.md`: the method names them.
- `src/browser/view/character-gear.tsx:120-230` and `.claude/skills/loop2-play/compose-state.mjs`: to see how the pick keys its cells and to compose the state of the walk.
- `src/browser/sim/data/items.ts`, the rows of the tunics: the kind of „kaftan ze skóry” for the test.

## Working copies

All under `.runs/executor-9/`: a detached worktree `base` of `fbb9262f` (with a copy of `.the-way`), a clone of the screenshot repository, walk scripts, states, logs and screenshots. The worktree was removed with `git worktree remove --force` and pruned, then the whole directory was removed, and `.playwright-cli/` with it. Three logs that my first test run wrote directly under `.runs/` were removed too. The local game was stopped. Nothing remains but the console file above and the database of the start under `.runs/local-start/`.

## Other places that state what changed

Searched the files git tracks, without `.the-way`, for `pieceNumbers`, `pieceWords`, "words of a piece", "numbers of a piece", „słowa egzemplarza” and „Liczby egzemplarza”.

- Changed: the doc comment of `pieceNumbers` in `gear-lines.ts`.
- Named only, outside my *Change*: `guidelines/styleguide-browser-view.md:1724` (the numbers in the details, „16/22 ciosów, 14 obrażeń”) and `:1751` (the words of a wear line by kind). Both give examples that stay true for a piece with no enchantment and say nothing of the „, płomyk 4” an enchanted one adds.
- Checked and left: the comments in `item-details.tsx` and `item-details.css` ("the numbers of a piece") stay true.

No code was taken over.

## Choices

- The words are a table by power in the view (`Record<EnchantmentKind, …>`), so the compiler asks for a word when a power is added. Rejected: a name field in `ENCHANTMENTS`, which lies outside the *Change*. Cost if wrong: a few lines.
- The number is the piece's own `value`; „szron” writes none.

## Unread material

- The files and ranges of *Read* were read; `guidelines/testing.md` in the two ranges named.
- D-791 was read by search, with three long lines cut by the tool and two paragraphs of it therefore unread; its *Verification* and first paragraphs were read.

## Searches not found or unclear

- `--skip-test-citations` in the slice's *Checks* does not silence the 27 quotation errors, so this check cannot pass at this slice's base.
