# Author's report: zapis-podrozy

**Status:** done

Branch `task/zapis-podrozy`, pushed, base `cf8c8a405`. Commits:

- `ad61ba0f7` feat: keep a journey in the saved game and close it at a new version or a reset
- `5efdc8d90` refactor: compare the outings of the reset window in one helper and hold the pause of a loaded journey by a test
- `46272d243` test: refuse a journey whose seed is not that of its world by a test of that alone

The saved game version is 50.

## Files changed (added / removed lines, base to head)

- Foundation and guidelines: `foundations/decisions.md` 65/43, `guidelines/coding-saved-game.md` 23/3, `guidelines/testing.md` 3/1.
- `src/browser/sim/`: `saved-game.ts` 247/90, `carried-closing.ts` 151/73, `reset-scope.ts` 61/29, `carried-save.ts` 59/23, `closed-outings.ts` 29/6, `journey-world.ts` 17/6, `kept-copy.ts` 14/5, `carried-outings.ts` 7/5, `types.ts` 2/2.
- `src/browser/view/`: `start-anew-lines.ts` 43/12, `previous-save-lines.ts` 14/6, `programs-entry.ts` 11/7, `programs-reset.ts` 9/5, `start-anew-window.tsx` 9/4, `carried-notice.ts` 8/4, `save-failures.ts` 7/3, `state-store.ts` 5/1, `page-swap-acts.ts` 4/8, `saved-game-controls.tsx` 4/3, `game-saver.ts` 1/1.
- New tests: `tests/sim/saved-game-journey.test.mjs`, `carried-journey.test.mjs` (287), `carried-document-49.mjs` (2496, a full document of version 49), `carried-fields-49.test.mjs` (8), `journey-size-fixture.mjs` (96).
- Changed tests in `tests/sim/`: `carried-fields-fixture.mjs` 51/5, `carried-fields.test.mjs` 7/3, `carried-save.test.mjs` 4/2, `carried-sweep-fixture.mjs` 18/1, `carried-versions.test.mjs` 48/3, `closed-outings.test.mjs` 83/1, `journey-beside.test.mjs` 6/7, `journey-size.test.mjs` 37/91, `journey-world.test.mjs` 1/1, `kept-copy.test.mjs` 24/6, `reset-scope.test.mjs` 137/1, `saved-game-documents.mjs` 71/1, `saved-game-fixture.mjs` 233/5, `saved-game.test.mjs` 11/3, `saved-game-spells.test.mjs` 4/4, `saved-game-dish`, `-fight`, `-pieces` 1/1 each.
- Changed tests in `tests/view/`: `carried-notice` 43/0, `game-saver` 27/0, `page-reset-scope` 57/1, `start-anew-window` 60/1, `state-store` 4/0.

## Foundation entries

Rows 1-4 are choices the day's advisor made in the author's name; the author has not confirmed them, and the entries do not say otherwise.

| Entry | Mark | English | Polish |
|---|---|---|---|
| D-212 | row 1 | A loaded journey that goes on stands paused at the minute of the save until „Wznów”; one that ended comes back as it ended. | Wczytana trwająca podróż stoi w pauzie w minucie zapisu do „Wznów”, a skończona wraca tak, jak się skończyła. |
| D-169 | row 2 | A program kept from a journey the game closed is named „{name} (z podróży)”. | Program zachowany z podróży zamkniętej przez grę nazywa się „{nazwa} (z podróży)”. |
| D-546 | rows 3 and 8 | At a carrying a going journey ends as a safe return, its backpack takes room after that of the map run and before those of the loops, and a journey whose end cannot be read gives nothing back. | Nowa wersja kończy trwającą podróż jak bezpieczny powrót, jej plecak dostaje miejsce po plecaku z przejścia, a przed pętlami; podróż, o której nie wiadomo, czy się skończyła, nic nie oddaje. |
| D-208 | row 4 | While the save holds a journey, the line of a save too large also advises ending it. | Gdy zapis obejmuje podróż, komunikat o za dużym zapisie radzi też ją zakończyć. |
| D-1450 (new) | the cycle's (row 5) | The notice above a carried game says the journey ended in a safe return and names the program kept from it in a sentence of its own. | Komunikat o przeniesionej grze mówi o bezpiecznym powrocie z podróży i osobnym zdaniem wymienia zachowany z niej program. |
| D-1451 (new) | the cycle's (row 6) | What each field of a reset does with a journey, and what the window and the sentence after it say of one. | Co każde pole wyzerowania robi z podróżą i co mówią o niej okno oraz zdanie po wyzerowaniu. |
| D-1010 | row 7 | The camp takes satiety and nature energy from a journey that a carrying ends; a reset leaves those from before it set off, unless it had returned. | Po nowej wersji gry obóz przejmuje sytość i energię natury z podróży, a wyzerowanie zostawia te sprzed wyruszenia, chyba że postać wróciła. |
| D-213 | the cycle's | The load refuses missing pieces of a resource that is not on the journey's tile, and admits more missing than the tile was made with. | Wczytanie odmawia, gdy brakuje sztuk rzeczy, której na kafelku nie ma, a przyjmuje ich nadmiar. |

D-1450 and D-1451 are new because the sentences did not fit: D-96 stands at 582 and D-402 at 600 of the 600 words an entry may have. D-213 was not in the settlements: it said that only one agreement of the document reads game data, and this change adds a second. The content comes from item 3 of the task. The two projected entries were not written. No invariant and no glossary term changed.

## Checks

Last state, commit `46272d243`:

- All tests on GitHub, `gh workflow run tests.yml`, run 53068451553: **success**, all 4 parts (about 11 minutes).
- `npm run typecheck`, `npx eslint src/browser tests/sim tests/view`, `npx prettier --check` of the changed files, `node tests/quality/eslint-size-rules.mjs`: exit 0. After the last commit, which changes one test file, only that file was linted, checked for its form and run (35 pass).
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn.

Focused local runs (`node --test --test-concurrency=2`, built `dist/`):

- Tests of the save in the simulation: 684 pass, 0 fail (578 s).
- Sweeps, fields of versions 47 and 49, version groups, journey tests: 126 pass, 0 fail (681 s).
- View tests of the changed modules: one comparison failed at first because a test helper refuses Maps; fixed, then 0 fail.

Runs that failed on the way:

- GitHub run 53065336314 on `ad61ba0f7`: failure. `createProgramsEntry` had 201 lines, over the 200 of D-425. Corrected in `5efdc8d90`.
- GitHub run 53068222308 on `5efdc8d90`: cancelled by me, as a newer commit replaced it.
- The size test written first failed: 57 954 bytes against the limit of 57 344 (see the choice of steps below).
- The first run with a journey inside the shared full document: 43 of 408 failed, all from the fixture or the version number. The journey then got a document of its own.

Tests seen failing on code broken on purpose, in `dist/` only, each test run alone (exit 1 each):

| Break | Test that caught it | Invariant |
|---|---|---|
| camp not revealed accepted | journey whose world holds the camp's tile not revealed | save-version |
| tile revealed twice accepted | journey whose world holds a tile revealed twice | save-version |
| seed of the journey not compared with its world's | journey with a seed that is not that of its world | save-version |
| character in the map run and on the journey accepted | journey whose character is ... in the manual map run | save-version |
| going journey loads without a pause | a journey that goes on loads paused | save-version |
| unsettled death left | a death of a journey nobody settled | death-settled-once |
| returned journey gives again | „Mapy” closes a journey that returned | saved-game-reader area |
| backpack of a going journey lost | a journey that goes on ends as a safe return | saved-game-reader |

Two of these breaks were **not** caught at first and showed weak tests: the pause (the fixture was saved paused, so nothing was shown) and the seed (the test changed the world's seed, which the count of resources refused anyway). Both tests were corrected and then seen failing. Removing the condition `!journey.deathSettlement` in `closeJourney` fails no test, since `settleJourneyDeath` checks the same again; the code is guarded twice for a listed character.

Not run: the whole set and the whole directories locally (the machine's rules); the gate on a pull request (none yet). No command ran over 15 minutes. No long measurement is left. The change does not touch how the game counts minutes, so the comparison of 109 500 runs was not made.

## Sizes measured (limit of the test 57 344 bytes)

| Whole save | Bytes |
|---|---|
| without a journey | 38 293 |
| with the worst exploring journey, 1800 minutes | 52 479 |
| with the worst gathering journey, 1800 minutes | 51 978 |
| with the typical journey, 3600 minutes | 46 934 |

The world of the journey alone: 6 168, 5 676 and 362 bytes. The full document is 38 KB, not the 30 KB of the plan's account.

## Own-work check

The requirement I held most likely unmet was that an ended journey gives nothing twice, in a load, a carrying and a reset. Check: the tests for each of the three, plus the breaks above. It held; the check showed the weak pause test named above instead.

## Walk

The change alters what a user sees only where a save holds a journey, which a player cannot start yet. I put saves with a journey from the tests' documents into a local game through the page's own request. Where: Windows 11, headless Chromium of Playwright CLI 0.1.22, `https://127.0.0.1:61380`, account `agent@example.test` with the previous-save privilege given by the project's command. The console held no error during the cases after signing in.

| Case | By what | Verdict |
|---|---|---|
| A save with a going journey loads, and the map run beside it as today | browser | right |
| The game's own save keeps the journey and the map run unchanged | browser, then `GET /api/saved-game`, journey compared whole | right, minute 96 before and after |
| The reset window names a going journey only with „Mapy”; the sentence on unsaved changes of a map run and of a journey, kept or lost with „Programy” | text of the window | right |
| Confirming „Mapy” closes map run and journey, names the kept program | page and the stored save | right |
| A damaged part elsewhere: notice with the safe return and „Las nocą (z podróży)” | page and the stored save | right |
| A journey with an unreadable world: both sentences, outings and journey | page and the stored save | right |
| A save too large, with a journey: the new sentence | 27 copied programs, then „Kopiuj” | right |
| Phone layout, window open, 360 x 740 | `phone-measure.js` | nothing scrolls sideways, no text over its frame, no small touch target |
| side observation | | see "Outside the task's scope" |

Nothing fell wrong in the walk. What I did not check in the browser, each covered by tests only: a resumed journey moving on (no screen of it exists), an ended journey, a true carrying from version 49 (such a save has no journey), two kept programs in the sentence after a reset, „Postacie”, „Odkrycia” and „Wszystko”.

Screenshots for the request, in `mariusznazar/screenshots`, branch `loop2/zapis-podrozy`, commit `4ac5c71c8dc407d6247b5172dd1e87f600d5369c`, all with made-up data:

- https://github.com/mariusznazar/screenshots/blob/4ac5c71c8dc407d6247b5172dd1e87f600d5369c/loop2/zapis-podrozy/window.png?raw=true — the reset window with a journey going on
- https://github.com/mariusznazar/screenshots/blob/4ac5c71c8dc407d6247b5172dd1e87f600d5369c/loop2/zapis-podrozy/notice.png?raw=true — the notice after a damaged save
- https://github.com/mariusznazar/screenshots/blob/4ac5c71c8dc407d6247b5172dd1e87f600d5369c/loop2/zapis-podrozy/too-large.png?raw=true — the line of a save too large

## What I found for "Do sprawdzenia po scaleniu"

After przebieg-podrozy:

- The journey stands in the optional key `GameState.journey` (type `GameJourney`), with its own rule counts, pause, discovery and part of a second. It has no settlement of a first completion, no marks at rules and no tutorial pause.
- A return settles in its own minute, in `advanceJourney`. A death waits for `settleJourneyDeath`, which needs the clock; so the load refuses a death nobody settled, and the carrying settles it first.
- Until now `savedGame` dropped the journey from the save. That is gone.
- It took version 49. `isAtCamp` knows the character is away through `isOnJourney`.
- Map run and journey share the type `RunBody`, so one reader (`runBody` in `saved-game.ts`) now reads it for both.

After zasady-z-kafelka: neither rule lists nor the results of searching for marks entered the game state.

After tusze: places are counted through `clipTrip`, `chestRoom` and `placesOf`, and what does not fit is measured with them; version 48; no new field of a run that the journey would need beyond the shared keys.

No creature attacks on a journey yet. The load already admits the shape of a fight, which plan task 8 fills.

## Choices, the way rejected and the cost if wrong

- **Revealed tiles are saved as steps from the tile before**, not as absolute places. With places the worst save was 57 954 bytes, over the limit. Cost: a saved world is harder to read by eye. This changes the form `saveJourneyWorld` made in the last task; no stored save held it.
- **A row of missing pieces that are all zero is refused**; the game never writes one. Rejected: load it. Cost if wrong: a strange save goes to the rescue instead of loading.
- **The journey's seed must equal its world's**, and furnace and people to feed must be empty. Plan tasks that give a journey either must lift that check.
- **Satiety of the camp is not compared with that of an ended journey** (D-213 keeps such rules out of the load).
- **A character claimed by several outings in a damaged save** stays with the loop first, then the map run, then the journey, as the order between loop and run was. Cost: the journey is the one named as lost.
- **The data that decide missing pieces:** a later change of what the seed puts on tiles must raise the save version, or saves with a journey are refused and rescued. `guidelines/coding-saved-game.md` now says so.
- **`KeptGame` carries the state beside the document** so the line of a save too large knows of the journey. Rejected: reading the document back.
- **`revealedTile` takes a negative stock as none**, which only a save with more missing pieces than the tile had can give.

## Tests changed, and why

- The version number 49 to 50 in the tests that name it, and the quotations of the changed sentence of D-546.
- `journey-beside.test.mjs`: its last test said the save leaves the journey out; it now says the save holds it.
- `journey-size.test.mjs`: the fixtures moved to a file shared with the test of the whole save.
- `journey-world.test.mjs`: the new saved form of revealed tiles.
- `kept-copy.test.mjs`: `keepCopy` takes the kind of outing.
- No invariant's test was weakened. The field and value sweeps now cover the journey, under the current version alone, since no earlier one has a journey.

## Outside the task's scope

- In the local game a character on a journey stands in Siedziba as „Przejście: Las — głębiej · minuta 212”, the map run of another character, with „Podejrzyj wyprawę”. Seen with the tests' full save, where Ala is in the map run and Ula on the journey. The screens know only a manual map run; a player cannot reach this before plan task 4, which has to settle what Siedziba shows for such a character. I read no code to find the exact place.
- The glossary terms *copy* and *completion* speak of map runs only, as they did after the journey came in. Not changed.

## Reaches beyond the dispatch

- Read: D-173, D-425, D-1011, D-1168's neighbours, D-1244; `tests/quality/eslint-size-rules.mjs` and two server files, for the size rule and the walk; `.claude/skills/loop2-play/SKILL.md`; the lines of the project's definition and plan that a search for the journey gave.
- Three screenshots pushed to the repository for screenshots, by the route of D-418 and D-419.

## Working copies

All stood in `.runs/author/`: scripts, outputs, prepared saves, pictures and a clone of the screenshots' repository. Removed. The browser tool's `.playwright-cli/` in the worktree: removed. The local game was ended and the browser closed.

**Other places that state what changed:** searched in all tracked files outside `.the-way`, with words allowed to break over lines: "journey is/stands/stays out/not", "holds no journey", "version 49" in both languages, "not saved" and „poza zapisem”, "a form from elsewhere", "map run and the loops", "manual map run or an earning loop", „stan gry jest za duży”, „z wyprawy”. Changed: the comments of `journey-world.ts` and of `carried-save.ts`, D-213, both guidelines. Named and left: `src/browser/sim/journey.ts:4` (still true); D-164 and D-169's sentences on the copy of a map run (true of map runs); D-1150 in `foundations/decisions.md`, which says „Programy” leaves the map run and the loops going on with their copies (true, D-1451 says it of a journey); the fixed explanations of the fields in `src/browser/view/start-anew-lines.ts`, which the task leaves as they are. Repeats: the reading of a map run's shared part was taken into one reader for both; no other copy found.

**Unread material:** `guidelines/styleguide-browser-view.md` read in part (lines 1-400, 503-531, 562-722, 809-860, 932-950, 1270-1310, 1404-1428).

**Searches not found or unclear:** none
