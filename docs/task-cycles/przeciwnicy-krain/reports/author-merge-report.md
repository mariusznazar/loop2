# Author report: merge of main into task/przeciwnicy-krain

## Status

Done. Both merges are committed and pushed, and the CI run on the tree that holds PR 340 passed.

## Files and commits

- `e3dab1961` merge of `origin/main` at `c194ad0fa` (PRs 337, 338, 339).
- `713b1bea3` merge of `origin/main` at `52232642d` (PR 340, the journey in the background). PR 340 was on main.
- Screenshots: `mariusznazar/screenshots`, branch `loop2/przeciwnicy-krain`, commit `935b5013eb2c9ff1801588dce88e201fdca52390`.

## Conflicts resolved

First merge:
- `src/browser/sim/saved-game.ts` and the version asserts in `tests/sim/saved-game*.test.mjs` and `saved-game-fixture.mjs`: version stays 55.
- `tests/sim/carried-document-52.mjs` (added on both sides, same data): main's file.
- `tests/sim/carried-versions.test.mjs`: main's loop with the pace per document.
- `.claude/` and `.agents/skills/loop2-play/SKILL.md`: my paragraph on attacks and main's text on the two drawings of a journey, both kept; the copies are identical.
- `guidelines/testing.md`: one line, main's wording "starsze wersje od 50".

Added for version 53: `tests/sim/carried-document-53.mjs` (`WITH_JOURNEY` of the fixture at `c194ad0fa`), `carried-fields-53.test.mjs`, the document in `carried-versions.test.mjs` and `carried-journey.test.mjs`, versions 53 and 54 in the list of `carried-save.test.mjs`. `carried-fields-versions.test.mjs` lists only 54 with no document.

Second merge: no textual conflict. Four view tests failed (`journey-clock` two, `journey-hints` one, `journey-saving` one): each needs a journey to die of cold within one reading, and with journey attackers a fight holds that minute and slows the journey's clock (D-830). Each now calls `nobodyAttacks(t)`, as their subject is the order and the save of two ends, not a fight. No product code changed in either resolution.

Decision numbers D-1510 to D-1513 are not taken on main (main brought D-1550, D-1551 and D-1595 among others).

## Anything a user sees changed by the resolution

No.

## Main's changes beside this change

- The journey page and the fight scene on a journey look as before on desktop (1280x720) and phone (360x740); the page scrolls in no direction sideways.
- A journey fight goes on while the player is on another screen: a bear fight 30 tiles out kept going from Siedziba, its numbers were the grown ones (maximum 106) on return, and its clock passed slower during the fight (D-830).
- An attack of a creature the account does not know, off the journey screen: the journey stops, the menu shows "Podróż: nowe odkrycie →", and the screen of the journey shows "Odkryto: Niedźwiedź." with the fight at its start.

## Screenshots

New:
- https://github.com/mariusznazar/screenshots/blob/935b5013eb2c9ff1801588dce88e201fdca52390/loop2/przeciwnicy-krain/desktop-away-discovery-sign.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/935b5013eb2c9ff1801588dce88e201fdca52390/loop2/przeciwnicy-krain/desktop-back-discovery.png?raw=true

Outdated earlier ones (commit `eb958a72a9e1fab4b99b332f9ce8cf8273c1e6d0`): none that I found. The new desktop journey page is pixel-identical to the earlier one, the phone page differs in one pixel, and the fight shots show the same landscape of the land. `phone-creature-card` was not retaken; main added maps where a wolf attacks, and I did not check whether the card's "Skąd" reads differently for that account.

## Checks

- Build: exit 0 after each merge. Prettier and ESLint on the changed files: exit 0.
- First merge, affected test files through the heavy queue, 2 processes: 1447 pass, 0 fail.
- Second merge, affected test files: 891 pass, 4 fail (above); the three files after the fix: 36 pass, 0 fail.
- `test_loop2_play_skill.py`: 8 pass.
- All-maps comparison, first merge against a build of `origin/main` at `c194ad0fa`: 424 runs identical. Not repeated for the second merge, which changes nothing under `src/browser/sim`.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors. Private paths check before the push: 0 listed.
- CI run 53144628130 on `713b1bea3`: success (four test parts and tests-manual).

## Own work check

The frozen document of version 53 comes from main's own fixture, not from this branch's. The new test lines were run. No test was broken on purpose in this step.

## Walk

Local game (`npm run local`), headless, one browser at a time, made-up account on example.test, 16 GB free: a watched fox fight and the journey page on desktop and phone, and on desktop a bear fight that runs or starts while the player is on Siedziba. The console showed no error.

## Reaches

Saved game: version stays 55; a game of version 53 is carried like the other older ones.

## Working copies

Stood under `.runs/author/` (a worktree of `origin/main`, walk scripts, old screenshots, a clone of the screenshot repository), `.playwright-cli/` and `.runs/screenshots/`; all removed, and the local game stopped.

## Other places that state what changed

None beyond the merged files.

## Unread material

Main's changes under `src/browser/view` and most of its new decisions; I read what bears on the journey, its fights and discoveries.

## Searches not found or unclear

None.

## Choices

The four tests were given `nobodyAttacks` instead of a longer pass of time: their subject is two ends in one reading.

## Problems

None open.
