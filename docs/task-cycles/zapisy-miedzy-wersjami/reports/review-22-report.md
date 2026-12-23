PASS 7be50915b30de8f571bd258186575f5da5526c01

# Review of slice 22, range 25175830..7be50915

No blocking finding. The road of a saved document through `openedSave` and `startFrom`, the mark, the save at once, the console line, the notice and its button do what the slice, D-96, D-206, D-213 and D-286 say. HEAD matched the head given.

## Critical

None.

## Important

None.

## Minor

1. **The test claims that „Zamknij” takes the notice alone, and asserts nothing for it.** `tests/view/page-carried-save.test.mjs:128-131` and `:153-157`. By the time the button is pressed (line 157), the confirmation sentence has already left at the change of screen (asserted at line 154), so only the notice stands. A `closeSentence` that set `notices: []` (`src/browser/view/page-places.ts:319-329`) would pass. D-286 names „one button that closes the notice and every other sentence together” as a violation. The code is right. Pressing the button above Siedziba, before the change of screen, and asserting that the confirmation sentence stays would cover it. D-286 has its pair of examples for this part, so this is not the WAY-419 case.

2. **No test for a carried game built after a conflict.** `src/browser/view/app.ts:209-210`: the conflict line is dropped only for a discarded save and stays beside a carried game (D-209). The only conflict case loads a discarded save. A condition changed to `start.notice === null` would drop the line for a carried game with every test green.

3. **Instructions and comments still state the old behaviour.** None is in the slice's Change list. They need fixing before the branch merges, by whichever step owns them.
   - `.claude/skills/loop2-deploy/references/backup_and_restore.md:278-286` and `:506-513` — the executor's report does not list these, and they are the costliest. They say every other version is discarded, and the restore check „passes when … the game starts a new game” with „Zapis pochodził z innej wersji gry…”. A backup holding version 24 or 25 is now carried, so an operator following the text would see the check fail and go the way back on a good restore.
   - `.claude/skills/loop2-play/SKILL.md:458` — a refused composed document of the current version is now rescued.
   - `guidelines/coding-saved-game.md:160-166` — a current-version document naming a gone identifier no longer ends at that sentence.
   - `guidelines/coding-browser-module.md:374-379` (refusal gives a new game; the page takes the state from `loadSavedGame`) and `:930-931` (`PageSentence` draws the sentence of a save that did not load).
   - `guidelines/testing.md:178-182` — „po odmowie gra zaczyna od nowa”.
   - `src/browser/view/app.ts:367` — the comment of `startApp` says „else the game the load gives”.

4. **`closeSentence` rebuilds what the screen registry knows.** `src/browser/view/page-places.ts:320-323` finds the shown screen with `:scope > [tabindex="-1"]:not([hidden])` on the game's element, while `focusShown` of `screen-registry.ts` already holds that screen. The selector rests on an unstated contract (every screen's element is a direct child with `tabindex` -1). A screen that breaks it would send the focus to the page with no error. It holds for the screens today. A `focusShown` on the game view would remove the second copy.

5. **The walk leaves one part of task item 6 unchecked and gives no reason.** The executor's report lists „a gone element as a part of a rule's condition” as not checked, with no reason (the slice asks for „the marked element in a rule”; the walk did it as an action).

## Out of scope

None.

## Declined to judge

- Correctness of the reader (`carried-save.ts` and its units) and the wording of the notice: Slices 18 and 21. I only drove crafted input through them (below).
- The failing case of `tests/view/page-screens-by-address.test.mjs`: settled, Slice 23.
- That the notice stands until closed: settled by ruling A2.

## Trust boundary

`openedSave` on crafted documents: every path of the version-24 and version-25 full documents, and of the version-25 one relabelled to the current version, replaced in turn by `null`, 0, -1, 1.5, 1e300, `""`, `"__proto__"`, `"toString"`, `true`, `[]`, `{}`, `[null]`, an object with one foreign key, and deleted. Result: 76 289 carried, 1 193 loaded, 78 discarded, 0 `failed`, and no notice with two equal sentences (they are React keys). Names from the document are drawn as React text. The rescue line carries the version, the refusal kind, the place and the account id, nothing of the document.

## Checks

- `npm test -- tests/view/page-carried-save.test.mjs`: 4 pass, 0 fail.
- `npm test -- tests/view/page-saved-game.test.mjs`: 19 pass, 0 fail.
- `npm test -- tests/view/refused-load-mark.test.mjs`: 7 pass, 0 fail.
- `npm test -- tests/view/uncaught-failure.test.mjs`: 19 pass, 0 fail.
- `npm test -- tests/view/judging-cache-page.test.mjs`: 6 pass, 0 fail.
- `npm test -- tests/quality/test_function_and_file_size.py`: OK, 2 tests.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 33 errors; a search of its output for the changed files found none.
- `node .runs/review-22/fuzz.mjs`: the probe under Trust boundary.
- Screenshots `the screenshot of the notice of a carried game on a computer` and `the screenshot of the notice of a carried game on a phone` of the record directory, looked at: the notice stands above Siedziba in `warning`, with „Zamknij” under it; at 360 px nothing crosses the frame. No screenshot is among the commits.
- The changed existing tests have their reason in the changed D-96 and D-206.
- Not run: the walk in a real browser (taken from the executor's report and its screenshots); `page-screens-by-address` and `page-document` tests; ESLint and Prettier; the whole gate. StrykerJS does not apply, no `simulation` file changed. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-286 and D-323 in `foundations/decisions.md` (D-286 is what the slice builds; D-323 follows it in the same read).
- `src/browser/sim/carried-save.ts`, `src/browser/view/carried-notice.ts`, `screen-registry.ts`, `game-view.ts` and the screen entries: callees of the change and the focus selector.
- `backup_and_restore.md`, `loop2-play/SKILL.md`, `coding-saved-game.md`: the search for other places that state what changed.

## Working copies

`.runs/review-22/` (the probe `fuzz.mjs` and the output of the foundation check). Removed. No finding rests on the probe. No process left running.

## Unread material

None.

## Searches not found or unclear

None.
