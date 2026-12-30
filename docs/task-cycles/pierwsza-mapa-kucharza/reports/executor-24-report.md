# Report — executor of slice 24

**Status:** done with concerns (three places where the plan's Goal and the code or a decision differ, under *Choices and adaptations*, points 1 to 3; one check fails for a file outside the slice)

**Commit:** `88b3215cd` feat: raise the saved game to version 43 with those fed on a map (base `7f806f1cf`)

## Files (added / removed lines)

- `src/browser/sim/saved-game.ts` 7/7: `SAVED_GAME_VERSION` 42 -> 43, and one over-long comment reflowed. The reader of `fed`, `fedStreak` and `longestFedStreak` already stood there from slice 7 and needed no change.
- `guidelines/coding-saved-game.md` 7/2: the agreements between fields name the count and the longest stretch of the fed; the list of what the load reads from the data names those fed.
- `tests/sim/carried-document-42.mjs` 2038/0 (new, `DOCUMENT` of commit `84515fc1f` unchanged), `tests/sim/carried-fields-42.test.mjs` 8/0 (new)
- `tests/sim/saved-game-fed.test.mjs` 325/0 (new)
- `tests/sim/saved-game-fixture.mjs` 34/6, `tests/sim/carried-versions.test.mjs` 77/4, `tests/sim/saved-game.test.mjs` 12/6, `tests/sim/saved-game-dish.test.mjs` 5/3
- Outside the *Change* list, needed for it: `tests/sim/saved-game-documents.mjs` 56/15 (a full document with those fed in both runs), `tests/sim/carried-fields-fixture.mjs` 5/1 (the new fields listed as skipped, step 2 of the guideline), `tests/sim/saved-game-pieces.test.mjs` 2/2 and `tests/sim/saved-game-spells.test.mjs` 3/3 (they write out the number of the current version)

`src/browser/sim/carried-save.ts` is in *Change* and was not changed: it reads nothing of a map run's course, and no new field stands outside a map run.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `node --test --test-concurrency=2 tests/sim/carried-fields-42.test.mjs tests/sim/saved-game-fed.test.mjs`, before the raise | 1 | 13 of 16 fail, the load answering `version`. The case of `carried-fields-42` passed already (the reader carried 42 as the current version), so it was not seen failing; two played cases passed too, as they save and load under whatever version is current |
| the same, after the raise | 0 | 16 pass |
| the plan's long list, with `carried-fields-41`, `carried-fields-42`, `carried-team`, `carried-outings`, `carried-programs`, `saved-game-archetypes`, `saved-game-tiers`, `saved-game-spells-cast`, `saved-game-fed`, `fed`, `fed-map`, `feed` added; heavy queue, 236 s | 1 | 567 of 568 pass; failed: `saved-game-pieces.test.mjs` "a document of version 13 is refused as version", which asserts the number 42. Corrected to 43, with 41 and 42 added to its list of refused versions |
| `carried-sweep-1` to `-4`, with `saved-game-pieces`, `camp-programs`, `run-record`, `tests/view/refused-load-mark`, `tests/view/page-restore`; heavy queue, 94 s | 0 | 90 pass, the corrected case among them |
| `python -B -m unittest tests.quality.test_function_and_file_size`; heavy queue | 1 | fails on `tests/view/strip-lines.test.mjs:78` alone (a function of 205 lines, limit 200). That file is byte for byte the one of my base (`git diff --quiet 7f806f1cf -- <file>`), so the failure is not of this slice; I did not run the check on a copy of the base |
| `python -B .the-way/elements/common/foundation_check.py`, after `git add` | 0 | 0 errors |
| `npx eslint` on five of the changed files, `prettier --check` on every changed code file | 0 | |

The six files the Goal names as failing in CI (`furnace-walk`, `saved-game-camp`, `saved-game-extracted-here`, `saved-game-made-here`, `saved-game-meal`, `enchanted-piece`) pass with no change of their own.

**Invariant `save-version` seen failing.** Eight breaks of `saved-game.ts`, one at a time, each built and run with `node --test tests/sim/saved-game-fed.test.mjs`, exit 1 each time (failed cases in brackets): `fed` let through on a map without them (2), their number not compared (2), a satiety under 0 (2), `fedStreak` above the minute (1), the longest stretch under the present one (1), the longest stretch above the minute (1), the longest stretch replaced by another number (2), the dish of the fed dropped (5). Source restored and rebuilt; the script is `reports/executor-24-mutate.py`.

Not run: `npm test` (rule of this computer), the other files of `tests/sim` and `tests/view`.

## Own-work check

Most likely unmet: that a map run with those fed, one hungry and one with a dish, goes on after a save as it would have without one. `saved-game-fed.test.mjs` plays 40 more minutes of the manual run and 43 of the loop, from the state never saved and from the loaded one, and compares both and hand-reckoned values (28 -> 2.2 and 88 -> 75.1 satiety, 47 minutes of the soup left). Both pass.

## Walk through the running product

`npm run local`'s start through `tests/browser/local-game.mjs`, Windows 11, headless Chromium, page area 1280 x 720, `https://127.0.0.1:<port>`; 16 GB free. Input and command: `reports/executor-24-walk.test.mjs`; its imports are relative to a directory two levels under the root (`.runs/<dir>/`). Exit 0.

| Case | By what | Verdict |
|---|---|---|
| A manual run on Las — rozstaje with „Starzec” hungry and „Dziewczynka” with a dish opens with their values | the screen of the map run | right: 24 % and 88 %, „Najedzeni wędrowcy 0/240” |
| After six more minutes the server holds them in version 43, with the dish's minutes and the longest stretch | `GET /api/saved-game` | right: 20.9 and 84.4, dish 84 minutes, count 0, longest 12; the loop's two fed at 100; 17.8 KB of the 64 KiB allowed |
| After a reload the same minute and values stand, with no notice of a lost save | the screen after the reload | right: minute 18 paused, 20 % and 84 %, no „Zapis …” notice |
| A saved game of version 42 opens with its team and programs | Siedziba | right: „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.”, „Trwające wyprawy i pętle zostały zakończone.”, all four characters |
| Side observation | the same screens | nothing amiss; no unhandled error in the console |

Not checked: the phone layout (no look changed); a loop's fed on a screen after the reload (read from the server's save only); the report after a long absence with such a loop. None of the walk is left to a later slice.

## Choices and adaptations

1. **"An old game is carried over with every map run as it was" is not what the reader does.** D-206 and D-546 end every map run and loop of an older version, giving back its backpack and practice, and D-206 names this as accepted. I followed the decisions; the new test of version 42 holds that the run and the loops end. So no old run gets "null and zero counts". Cost if wrong: players' runs in progress end at this deployment, as at every earlier raise.
2. **"In another order" cannot be refused.** The state of one of the fed holds only `satiety` and `dish`; their place in the list says who they are, so a document in another order is a well-formed one. The tests refuse one too few, one too many and an entry that carries a name (a foreign key). Rejected: an identifier for each person, a change of `types.ts` and of the simulation outside this slice. Cost if wrong: a later reordering of `people` in a map's data would swap two satieties with no signal.
3. **A satiety above 100 loads as it stands**, as the Goal's addition says (D-386); a case holds it.
4. A count of the fed above 0 on a map with nobody to feed loads as it stands: the reader of slice 7 does so and the Goal lists no refusal. Seen, not changed.
5. `saved-game-documents.mjs`: the move of both runs to another map is now one helper, `bothOn`, that the furnace and the fed use; the furnace document is what it was.
6. The guideline also gained the sentence on what the load reads of those fed from the data, beside the agreements the Goal asks for.

## Reaches beyond the dispatch

- `src/browser/sim/fed.ts`, `types.ts`, `map-rows-cook.ts`, `tests/sim/fed.test.mjs`: how the fed are held and how they fall.
- Commit `84515fc1f`: how the raise to 42 was made.
- `tests/sim/carried-fields-fixture.mjs`, `carried-reading.mjs`, `saved-game-documents.mjs`, `carried-sweep-fixture.mjs`: what a new field asks of the tests.
- `.claude/skills/loop2-play/SKILL.md` (first 28 KB), `tests/browser/local-game.mjs`, `known-game.mjs`: the walk.
- D-425 in part: the failing check of size.

## Working copies

`.runs/executor-24/` (scripts and outputs), removed. No worktree was made. The walk and the script of the breaks were kept in `reports/`.

**Other places that state what changed:** searched `version 42`, `version: 42`, `SAVED_GAME_VERSION`, `24 to 41`, `DOCUMENT_OF_41`, „the two dishes”, „wersji 40–43” in `tests`, `src`, `guidelines`, `foundations`, `balance`, `scripts`, `.claude`. Found and changed: the files above. Outside the *Change* and changed because the slice's own checks fail without it: `saved-game-pieces.test.mjs:284`, `saved-game-spells.test.mjs:230,233,704`. Only named: `tests/sim/furnace-walk.test.mjs:2`, whose head says no map of the game holds a furnace yet, and `tests/sim/fed.test.mjs:3` and `tests/view/fed-row.test.mjs:3`, whose heads say no map holds those fed; all three are out of date. `tests/sim/saved-game-fixture.mjs`, the comment over `SEEN`, gives 19 trees and 23 actions where the document holds 20 and 25; it was so before this slice.

**Unread material:** `ci-52631972119.log` searched for its failing names, not read whole; `tests/sim/saved-game.test.mjs` and the frozen documents read in the passages changed; the persisted middle of `saved-game-fixture.mjs` (part of the loop's tiles and combat) not read.

**Searches not found or unclear:** none

**Problems:** the check of size fails on `tests/view/strip-lines.test.mjs:78`, 205 lines against 200; it will fail in CI until it is split.
