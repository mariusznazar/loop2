done

# Report of the executor of slice 18, task `siedziba-i-postac`

Worktree `the task's worktree`, branch `task/siedziba-i-postac`, base `6e559de18e7699bc736696b1e33b752a08323fb7`.

## Files changed and commits

- `tests/view/account-screen.test.mjs`: 154 lines added, 79 removed.
- Commit `fa67081d3b6d8dce56eacdd74438dcf96a5d742d` — `test: :white_check_mark: check the plaque of the resurrection instead of the removed line in the clock-tick cases of the account screen ...`. The tree is clean after it (nothing under `.runs/` committed).

## What was made

1. Case „a clock tick rewrites the resurrection line of the headquarters ...” (title changed, see Choices). It now:
   - takes the plaque `button.explain` on Siedziba and asserts its text `♥ Wskrzeszenia 0 z 3 ⓘ` (no time) and `danger`;
   - asserts the explanation is closed until a click, opens it with `press`, and asserts its whole text: the lead of D-217, „Następne za 1 godz. 0 min czasu realnego.” and „Śmierć zabierze wprawę i wykupione stopnie.”;
   - counts the writes of the explanation (a `MutationObserver` on the one `<p>`) and of the plaque separately: 0 writes at 20 s (59 min 10 s still rounds up to 60 min), 1 write of the explanation and 0 of the plaque at 31 s („59 min”), 0 at a second tick in the same minute;
   - at the return of the first use asserts the same plaque element reads `♥ Wskrzeszenia 1 z 3 ⓘ`, has lost `danger`, stays `aria-expanded="true"`, and that the same explanation element reads „Następne za 4 godz. 0 min czasu realnego.” with the sentence of a death gone; at the full stock the explanation is the lead alone;
   - keeps the „pokolenie 2” assertion and the assertion that a tick saves nothing (`waitingCalls(held)` is `[]`).
2. Case „a clock tick rewrites the resurrection line of Siedziba, of Postać and of Mapy while a manual map run waits ...” (title changed). For `#/` and `#/postac/1` it opens the plaque and checks the explanation text at the three moments; for `#/mapy/forest` it checks the line of the character in „Kto idzie” as it stood, and now also asserts `danger` at the first moment. Nothing is saved at any of them. `plaqueOf` takes the plaque that shows, because Siedziba is built once and stays in the page, hidden, with its own plaque.
3. Each `decision: D-217` line of the two cases now quotes a passage of the written D-217 (the plaque sentence; the sign „ⓘ” sentence; the explanation sentence; the sentence of the character in „Kto idzie”; the rounding sentence). The D-218 and D-219 lines stay.
4. The comment at the case of D-280, D-330 says that the first click may also be the main button „Wybierz mapę →” of the card of a character at the camp.
5. The case that looked for „+ postać” looks for the closed tile „+ nowa postać” (comment changed too).
6. The case of D-330 expects the buttons of Siedziba to be `["♥ Wskrzeszenia 3 z 3 ⓘ", "+ nowa postać"]` (the plaque first, the closed tile after the cards); the assertion stays, the message names the two buttons. „Wybierz mapę →” on the card is a link (`<a>`, `team-cards.tsx:155`), so it is no button of the list.

## Checks (command, exit code)

- Base, before any change: `npm test -- tests/view/account-screen.test.mjs` exit 1, 4 failing cases: „each act of the player that changes the game state is saved at once ...” (`Imię nowej postaci` field not found, the case that looks for „+ postać”), „a clock tick rewrites the resurrection line of the headquarters ...” (`Cannot read properties of undefined (reading 'textContent')` — the line is gone), „a player with one character, who has picked nothing, goes from Siedziba ... in three clicks” (expected `["+ postać"]`, got `["♥ Wskrzeszenia 3 z 3 ⓘ","+ nowa postać"]`), „a clock tick rewrites the resurrection line of Siedziba, of Postać and of Mapy ...” (`#/: expected a true value, got false`). These are the four cases the Goal names; each failed for the reason the Goal gives.
- After the change: `npm test -- tests/view/account-screen.test.mjs` exit 0, 135 pass, 0 fail.
- `node node_modules/prettier/bin/prettier.cjs --check tests/view/account-screen.test.mjs` exit 0.
- `node node_modules/eslint/bin/eslint.js tests/view/account-screen.test.mjs` exit 0.
- `python -B .the-way/elements/common/foundation_check.py` (run after `git add` of the file) exit 1, 16 errors, none about `tests/view/account-screen.test.mjs`: they are in `tests/view/character-gear-pick.test.mjs`, `character-gear-pieces.test.mjs`, `character-gear.test.mjs` and `character-parts.test.mjs` (quotations of D-461, D-467, D-217 that stand in no binding sentence, and malformed `decision:` lines). They are not in my *Change*, I did not check them on the base, and I did not touch them.
- A failure that passed on rerun: a first run of the second case failed at `#/postac/1` (`shown(plaque)` false: `plaqueOf` took the plaque of the hidden Siedziba); fixed by taking the plaque that shows, then `node --test tests/view/account-screen.test.mjs` exit 0 with 135 pass, and the `npm test -- ...` run above.

## Own-work check (WAY-164)

The requirement most likely not met: the explanation is rewritten at each reading of the clock while it stands open (D-217), and only when its text changed. Check: a mutation in `src/browser/view/resurrection-plaque.tsx` that freezes the explanation at its opening (`useRef(plaque.explanation)` passed to `Explanation`), then `npm test -- tests/view/account-screen.test.mjs`: exit 1 with exactly the two rewritten cases failing. The mutation was restored with `git checkout src/browser/view/resurrection-plaque.tsx` before the commit (`git status` shows only the test file). The case also catches a plaque rebuilt as a new element at a reading (same-element assertions) and an explanation rewritten when its text did not change (write counts 0 at 20 s and at the second tick). A deliberate decision cannot fail a case here beyond the written texts, which come from D-217.

## Reach beyond the handoff

- `rg` of the tests for `"+ postać"` and for the old line classes, to find other places (see below); `tests/view/headquarters-screen.test.mjs` lines 1438-1550 and `tests/view/character-screen.test.mjs` 425-480 read for how the other tests of the plaque are written (the class `explain`, the dialog selector `[role="dialog"] .resurrection-explanation`). The `.the-way/elements/decisions/template.md` section "Verification" read for the rule of the `decision:` quotation (binding sentences only, starting at a sentence start).
- `src/browser/view/headquarters.tsx` (lines 160-200), `src/browser/view/character-screen.tsx` (lines 90-200), `src/browser/view/over-screen.tsx` (head), `src/browser/view/team-cards.tsx` (line 155) and `src/browser/view/maps-screen.tsx` (line 304) read to know what the screens render.
- A temporary `console.log` in the test for a debug run (removed before the commit).

## Choices

- The two titles of the cases changed, since the old words (the resurrection line of the headquarters) are false now: the first reads „a clock tick rewrites the time to the next return in the open explanation of the plaque of the resurrection on the headquarters at the clock's moment, writes it only when it changed, and saves nothing”, the second „a clock tick rewrites the open explanation of the plaque of Siedziba and of Postać and the resurrection line of Mapy while a manual map run waits, and saves nothing”. Rejected: keeping the old titles, which would name a line that no longer stands on those screens. Cost if wrong: a later slice or a document that looks the cases up by their old title does not find them; I found no such place (see below).
- At the moments where a use returns and where the stock fills, the case asserts that the explanation and the plaque were written (`> 0`) instead of an exact count, since the sentence of a death leaves the paragraph and React records the number of its nodes, not one write; the exact count (0 or 1) is asserted where only the minutes change.
- The expected texts of the explanation are literals written from D-217, not read from `team-lines.ts`.
- The first case's `danger` check of the plaque follows D-217 („in `danger` at zero uses and in `text` otherwise”), through the class `danger` of the button as the other cases of the plaque do.

## Other places that state what changed

Searched: `"+ postać"` / „+ postać”, the classes `team-resurrection` and `character-screen-resurrection`, the phrase „rewrites the resurrection line” (with `\s+` between the words, over the files git lists, `.the-way` left out).
- `src/browser/view/game-view.ts:186`: the comment „Each reading of the clock rewrites the resurrection lines of the screen that shows (D-217)” — outside my *Change*, named only. It is still true of the line of the character in „Kto idzie” on Mapy, and no longer of Siedziba and Postać, where the plaque's explanation is rewritten instead.
- `guidelines/coding-browser-module.md:345`: „przerywany przycisk „+ postać” na Siedzibie” — outside my *Change*, named only; the closed tile now reads „+ nowa postać”.
- `tests/view/shared-controls.test.mjs:150` and `:1264`: `text: "+ postać"` as a sample text of the dashed button, and `tests/view/condition-window.test.mjs:546`, a comment that names the dashed look of „+ postać” — outside my *Change*, named only; they use the text as a sample, the shared control does not depend on it.
- `tests/view/headquarters-screen.test.mjs:1463` and `tests/view/character-screen.test.mjs:395` assert that the old line classes are gone, so they stay right.

## Unread material

- `guidelines/testing.md`: read in whole.
- `guidelines/coding.md`: read in whole. The coding-browser-module guideline is not in this slice's *Read* and I did not read it.
- `foundations/decisions.md` D-217 (6752-6784), D-219 (6807-6828), D-330 (11636-11655): read; in D-44 (5227-5249) I read the text through the verification and the start of the rationale (the rest of the *Rationale* and *Rejected*, cut by the line length of my output, I did not read). D-27, D-446 and the other rows named by the handoff for other slices are not in this slice's *Read*.
- `.runs/task-cycles/siedziba-i-postac/task.md:39-40` and `:65`: all three lines read whole; the rest of the task not read.
- `tests/view/account-screen.test.mjs`: read the head (1-130), the two cases, the three cases and the helpers named; the rest of the 6870 lines not read.

## Searches not found or unclear

- none that blocked. One thing unclear: the plan's Goal says the case at line 2615 „looks for the button „+ postać”” and the case at 4573-4581 expects `["+ postać"]` — as the Goal says, found and changed. The line numbers of the plan had moved, so I found the cases by their text.

## Walk

None: the slice alters no behaviour a user sees; it changes tests only.

## Working copies

My directory `.runs/executor-18/` held the logs of the runs (`run1.log`, `mut1.log`, `final.log`, `fc.log`) and a file of a script I did not use; `.runs/executor-18-base.log` held the log of the base run. Both are removed by their full paths before I return.
