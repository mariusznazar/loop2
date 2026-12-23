# Report of the executor of slice 22

## Status

Done. One commit on `task/zapisy-miedzy-wersjami`, not pushed: `7be50915` "feat: :sparkles: open a saved game through the reader and keep its notice until closed". The one failure left in `tests/view` is the announced one of `page-screens-by-address.test.mjs` (Slice 23).

## Files (added / removed lines, commit 7be50915)

- `src/browser/view/opened-save.ts` +74 (new)
- `src/browser/view/app.ts` +54 -38
- `src/browser/view/page-sentences.tsx` +63 -21
- `src/browser/view/page-places.ts` +25 -2
- `src/browser/view/page-game-acts.ts` +11 -8
- `src/browser/view/screen-registry.ts` +1 -1 (outside the Change list: `focusContainer` exported, so closing a sentence moves the focus to the screen by the existing function)
- `src/browser/styles.css` +22 -2 (outside the Change list: the row of a loss notice and its button)
- `tests/view/page-carried-save.test.mjs` +194 (new)
- `tests/view/page-saved-game.test.mjs` +16 -25
- `tests/view/page-document.mjs` +1 -1 (outside the Change list: the harness names the product's console lines, and `saved-game-rescue` is a new one; without it the rescue cases of three test files fail)

## Checks

- `npm test -- tests/view/page-carried-save.test.mjs` before the product code (slice base `25175830`): 4 tests, 0 pass, 4 fail, each for the missing behaviour (no carried notice; no rescue; the discard sentence gone after a change of screen).
- `npm test -- tests/view/page-carried-save.test.mjs` after: 4 pass, 0 fail.
- `npm test -- tests/view/page-saved-game.test.mjs`: 19 pass, 0 fail.
- `npm test -- tests/view/refused-load-mark.test.mjs`: 7 pass, 0 fail (3 pass, 4 fail before the harness line).
- `npm test -- tests/view/uncaught-failure.test.mjs`: 19 pass, 0 fail.
- `npm test -- tests/view/judging-cache-page.test.mjs`: 6 pass, 0 fail (5/1 before the harness line).
- `npm test -- tests/view/page-screens-by-address.test.mjs`: 22 pass, 1 fail, the announced case ("the page's sentence above the first screen leaves at the first change of screen").
- `npm test -- tests/view/page-document.test.mjs`: 59 pass.
- `npm test -- tests/view/*.test.mjs`: exit 2, refused by the runner (one file only); nothing ran. Then `npm run build` and `node --test tests/view/*.test.mjs`, one Node run: 3063 tests, 3062 pass, 1 fail (the announced one).
- `npm test -- tests/quality/test_function_and_file_size.py`: OK.
- `npm test -- tests/invariants/test_browser_view_token_values.py`: OK.
- `python -B .the-way/elements/common/foundation_check.py`: 33 errors after the quotes of this slice were fixed; none names a file of the Change or of this commit. It was not measured on the base; the errors listed are in other files (among them `page-screens-by-address.test.mjs:1016-1017`, Slice 23's).
- `npx prettier --check` and `npx eslint` on the changed files: clean.

## Own-work check

The requirement judged most likely not met: D-96's split of the discard sentence for a version that is carried (24, 25) whose game cannot be read, which is „uszkodzony”, not „z innej wersji gry” (my first draft of `opened-save.ts` could have decided it by the version alone). Check: the case "a game that is no object" at version 25 in `page-saved-game.test.mjs`; passes.

## Walk

Local game (`npm run local`), Playwright CLI, desktop 1280x720 at `https://127.0.0.1:63729`, phone 360x740 with touch at `https://127.0.0.1:62195`. Saves composed from `tests/sim/carried-documents.mjs` and `savedGame()`, sent by `PUT /api/saved-game` to fresh `example.test` accounts, then the page loaded.

| Step | Verdict |
| --- | --- |
| Version 24, outing going on: notice above headquarters, three sentences, „Zamknij” | ok |
| Reload after the carried save: no notice, game stands | ok |
| Version 25, outing going on | ok |
| Elements the game does not know (craft `hammerstone` in a rule, group condition `moonlit`, trip item and chest `hammerstone`): „Przepadło: hammerstone × 2.”, „Programy z elementami…: Las nocą.” | ok |
| Damaged version 26: „Zapis był uszkodzony. Gra wczytała z niego to, co się dało.” and „Przepadło: umiejętność nonsense (Ala).”; console one line `saved-game-rescue version=26 kind=shape place=view/app.startFrom accountId=…`, nothing of the document | ok |
| Notice stays on „Programy”, „Zamknij” removes it, focus on the screen (no focus ring after a tap) | ok |
| Marked elements stand with „nie działa w tej wersji: …” in the rule, the group condition and the trip plan | ok |
| Copy of the marked program; deleting a neighbouring rule leaves the marked ones | ok |
| Fix: rule action to „Eksploruj”, group condition to „Zdrowie poniżej”; delete the marked trip item; the copy has no mark, the source keeps three | ok |
| The new-element pickers: the gone trip entry is an option only of its own row | ok |
| Delete the marked source program | ok |
| Send the marked program („Las — głębiej”): outing runs, the trip takes berry 2 and bandage 1, not the gone item; edit beside the marked rule in the run, save as a new program, end | ok |
| Loop the marked program (map „Las”, „Puść w pętlę”, „Puść mimo to”) | ok |
| Phone: notice fits (scrollWidth 360, nothing outside), button 48 px high | ok |

Screenshots, to be shown by the request:
- `the screenshot of the notice of a carried game on a computer` (version 24)
- `the screenshot of the notice of a carried game on a phone` (the save with gone elements)

Found wrong and corrected in the walk: nothing in the product.

Walk incidents: the group's only condition cannot be removed („Usuń warunek” disabled), so it was replaced; the account limit (429) after several walk accounts was cleared by restarting the local game; one failed load of `/api/account` with 401 on the login card after that 429.

Not checked: a gone element as a part of a rule's condition (only as an action, a group condition and a trip item); the sentence about trees with points returned and a gone element with a former name (the composed saves have none; the former-name tables are empty); reset („Zacznij od nowa”) with a standing notice, neither walked nor tested — by the code `resetGame` builds the notices anew with `notice: null`; the „Zacznij od nowa” screenshot task.md:174 also asks for, not part of this slice. No full `npm test` gate.

Errors outside scope: none found.

## Reaches beyond the dispatch

- Read about lines 140-200 of `spec.md` (the handoff names 150-156) and grepped `task.md` beyond the named lines.
- Ran `page-screens-by-address`, `page-document`, the size and token tests and all of `tests/view` besides the listed checks.
- The three files outside the Change list named under Files.

## Working copies

No separate worktree or copy was made; the failing run was taken in the branch worktree before the product code. `.runs/executor-22/` (composed saves, send scripts, a test log) and `.playwright-cli/` are removed. Browser sessions closed, local game stopped.

## Other places that state what changed (not changed, not in the Change)

- `guidelines/coding-saved-game.md`, about lines 160-168: a current-version document naming an identifier the data no longer holds is rejected as damaged with the discard sentence. It is now rescued.
- `guidelines/coding-browser-module.md`, about lines 374-379 (a refused save makes a new game with the refusal sentence) and 409-411 (`PageSentence` draws the sentence of a save that did not load; it now draws the carried notice too, with „Zamknij”).
- `.claude/skills/loop2-play/SKILL.md`, about line 458: a refused document shows „Zapis był uszkodzony i nie dał się wczytać.” and a new game. A current-version one is now rescued.
- `guidelines/testing.md`, about line 179: after a refusal the game starts anew and saves over. True only of a discarded save now.
- `tests/view/page-screens-by-address.test.mjs`, about line 1016-1026: Slice 23.

## Unread material

Files of the record directory other than the handoff, the named lines and those above.

## Searches not found or unclear

None.

## Choices

- The carried notice is in `warning`, as the discard sentence. Rejected: `text`. Cost if wrong: one CSS rule.
- One „Zamknij” per notice; the focus goes to the shown screen. Rejected: focus left to fall to the page (against the styleguide).
- The rescue line is written in `app.ts` with `console.error` and the account id, as the load-failure line. Rejected: a line without the account. Cost if wrong: the line and four test expectations.
- After a conflict, a carried game keeps the conflict line; only a discarded save replaces it. Rejected: dropping it for both. Cost if wrong: one condition in `showGame`.

## Problems as observed

`npm test` accepts exactly one test file or none, so several files cannot be one `npm test` run.
