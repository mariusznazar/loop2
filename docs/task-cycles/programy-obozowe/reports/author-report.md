# Author report: camp programs (`programy-obozowe`)

## Status

`done`

No question is open. Base `db66b5da`, branch `task/programy-obozowe`, not pushed.

## Commits and files

- `e1f5b9c9` feat: give programs a kind and each character a map and a camp program (simulation, saved game state, its tests, decisions, glossary, two guideline files; 43 files, +4257/-448)
- `da129402` feat: write camp programs on Programy and assign both programs on Postać (view, styles, view tests, two guideline files)
- `5f49d350` test: refuse a save whose program kinds disagree and measure a camp program in the browser (`tests/sim/camp-programs.test.mjs`, `tests/browser/known-game.mjs`)

Lines, added/removed (`git diff db66b5da --numstat`):

- `foundations/decisions.md` +83/-100
- `foundations/glossary.md` +7/-1
- `guidelines/coding-browser-module.md` +2/-0
- `guidelines/coding-content-data.md` +1/-0
- `guidelines/coding-simulation-module.md` +1/-0
- `guidelines/styleguide-browser-view.md` +7/-4
- `src/browser/character-screen.css` +39/-1
- `src/browser/programs-screen.css` +19/-0
- `src/browser/sim/camp-programs.ts` +141/-0
- `src/browser/sim/carried-outings.ts` +3/-3
- `src/browser/sim/carried-programs.ts` +62/-46
- `src/browser/sim/carried-save.ts` +21/-7
- `src/browser/sim/data/camp-programs.ts` +68/-0
- `src/browser/sim/game.ts` +10/-11
- `src/browser/sim/judging.ts` +5/-5
- `src/browser/sim/loop.ts` +6/-12
- `src/browser/sim/program-check.ts` +37/-9
- `src/browser/sim/program.ts` +8/-3
- `src/browser/sim/programs.ts` +142/-44
- `src/browser/sim/reset-scope.ts` +4/-4
- `src/browser/sim/saved-game.ts` +51/-24
- `src/browser/sim/types.ts` +13/-5
- `src/browser/view/action-suggestion.ts` +20/-8
- `src/browser/view/character-entry.ts` +11/-0
- `src/browser/view/character-programs.tsx` +89/-0
- `src/browser/view/character-screen.tsx` +33/-7
- `src/browser/view/condition-field.tsx` +13/-4
- `src/browser/view/program-editor.ts` +7/-3
- `src/browser/view/program-head.tsx` +20/-8
- `src/browser/view/program-kind.ts` +14/-0
- `src/browser/view/program-list.tsx` +27/-12
- `src/browser/view/program-panel.tsx` +43/-19
- `src/browser/view/programs-entry.ts` +9/-3
- `src/browser/view/rule-editing.tsx` +8/-2
- `src/browser/view/rule-fault-words.ts` +1/-1
- `src/browser/view/rule-list.tsx` +8/-2
- `src/browser/view/rule-panel.tsx` +5/-1
- `src/browser/view/rule-pick.tsx` +46/-17
- `src/browser/view/rule-picks.ts` +77/-12
- `src/browser/view/rule-row.tsx` +12/-2
- `src/browser/view/rule-sentence.ts` +25/-15
- `src/browser/view/shared-condition-words.ts` +3/-3
- `src/browser/view/team-lines.ts` +37/-4
- `src/browser/view/tutorial-shared.ts` +18/-10
- `src/browser/view/tutorial-tracker.ts` +2/-2
- `tests/browser/known-game.mjs` +20/-3
- `tests/sim/camp-programs.test.mjs` +466/-0
- `tests/sim/carried-decisions.test.mjs` +1/-0
- `tests/sim/carried-document-34.mjs` +2768/-0
- `tests/sim/carried-fields.test.mjs` +12/-4
- `tests/sim/carried-outings.test.mjs` +3/-2
- `tests/sim/carried-programs.test.mjs` +5/-1
- `tests/sim/carried-save.test.mjs` +10/-9
- `tests/sim/carried-versions.test.mjs` +37/-3
- `tests/sim/content-revision.test.mjs` +28/-5
- `tests/sim/copy-actions.test.mjs` +23/-10
- `tests/sim/copy-save.test.mjs` +1/-0
- `tests/sim/copy.test.mjs` +43/-41
- `tests/sim/encounter-turns.test.mjs` +1/-1
- `tests/sim/flow.test.mjs` +2/-2
- `tests/sim/kept-copy.test.mjs` +1/-0
- `tests/sim/loop.test.mjs` +12/-12
- `tests/sim/over-limit.test.mjs` +7/-1
- `tests/sim/program-list.test.mjs` +88/-58
- `tests/sim/reset-scope.test.mjs` +2/-2
- `tests/sim/saved-game-fixture.mjs` +54/-12
- `tests/sim/saved-game-pieces.test.mjs` +1/-1
- `tests/sim/saved-game-spells.test.mjs` +2/-2
- `tests/sim/saved-game.test.mjs` +52/-5
- `tests/sim/simulation-inputs.test.mjs` +1/-1
- `tests/sim/trip.test.mjs` +2/-2
- `tests/view/camp-programs.test.mjs` +479/-0
- `tests/view/character-screen.test.mjs` +3/-2
- `tests/view/end-question.test.mjs` +7/-2
- `tests/view/page-programs.test.mjs` +2/-2
- `tests/view/program-list.test.mjs` +6/-6
- `tests/view/program-panel.test.mjs` +18/-18
- `tests/view/restore-control.test.mjs` +2/-2
- `tests/view/rule-editing-place.test.mjs` +2/-2
- `tests/view/run-screen.test.mjs` +1/-1
- `tests/view/saved-game-controls.test.mjs` +2/-2
- `tests/view/screen-address.test.mjs` +2/-2
- `tests/view/send-card.test.mjs` +13/-13
- `tests/view/start-anew-window.test.mjs` +1/-1
- `tests/view/team-lines.test.mjs` +3/-3
- `tests/view/trip-plan.test.mjs` +4/-4

`carried-document-34.mjs` is a frozen saved document, not logic.

## Checks

| Check | Exit | Result |
|---|---|---|
| `npm run typecheck`, `npm run build` | 0 | |
| `npx eslint src tests/view tests/sim tests/browser` | 0 | clean |
| `npx prettier --check` on the changed files | 0 | clean, `foundations/decisions.md` aside: it is not formatted at the base either and is in no pattern of the quality test |
| `node --test … tests/view/*.test.mjs` (whole directory) | 0 | 4261 pass, 0 fail |
| `node --test … tests/sim/*.test.mjs` without `carried-fields` | 0 | 3118 pass, 0 fail |
| `node --test … tests/balance/*.test.mjs` | 0 | 366 pass, 0 fail |
| `node --test … tests/sim/camp-programs.test.mjs` after the added test | 0 | 17 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `npm test -- <file>` for the eight tests of `tests/invariants` on imports, isolation of the simulation, type check, browser view and design tokens | 0 each | |
| `npm test -- tests/browser/<file>` for `screen-layout`, `screen-acts`, `end-window`, with the camp program in the team | 0 each | |
| `npm test -- tests/quality/<file>` for every file but `test_docker_gate.py` | 0 each | |
| `npm test -- tests/sim/carried-fields.test.mjs` | 0 | 11 pass, 0 fail, 11 minutes |

Failing runs on the way, each mended and passed after: an early batch of view tests 10 failures (2: the header of Postać has one child more; 8: a space after every program name, a fault of mine), the wider batch 2 (the `act` wrapping of my own tests), the half of `tests/sim` from `judging` on 4 (expectations of the save version and of the last program), `carried-fields` 9 of 11 (the frozen documents of older versions name a deleted program as last used, which the carrying now turns into an assignment only while the program is on the list; the full document of the test followed).

**Not run:** the whole gate `npm test` (forbidden here by the handoff); the tests that need Docker (`test_docker_gate.py`, `test_loop2_container_isolation.py`) and the rest of `tests/invariants` and `tests/tooling`, which touch nothing of this change; `tests/browser/credits-window` and `lost-answer`; Stryker, which `guidelines/testing.md` gives to the reviewer of the whole change. No balance measurement: no map changed.

**Order of tests and code.** The code of the simulation was written before its new tests and the code of the view before its new tests. In place of a first failing run I broke one line at a time and ran `node --test --test-reporter=tap tests/sim/camp-programs.test.mjs tests/view/camp-programs.test.mjs`. The line was broken in the built files under `dist/`, not in the source, and put back after each; the restored run exits 0.

| Broken line | Exit | Failed first |
|---|---|---|
| `programTakesAction` always true | 1 | a camp program takes each action and condition of the camp and refuses every other |
| `programTakesCondition` always true | 1 | the same |
| a camp condition keeps the row of a map | 1 | the same, and „the stock takes up to 60 and the campfire up to 1440” |
| the ready rule always written | 1 | a camp program made before its ready rule is discovered is empty |
| the program check skips `fitsCamp` | 1 | the refusals and the trip plan |
| „last program” in place of „last map program” | 1 | the last map program stays, and every camp program can go |
| `pickCampProgram` takes any kind | 1 | the two programs are assigned apart |
| the strict load takes a list with no map program | **0** | nothing: a gap. I wrote „the strict load refuses a document whose kinds and assignments do not agree”; with the line broken it exits 1 |
| the camp assignment read as one of a map | 1 | the kind and both assignments stand in the save |
| the carrying drops the map assignment | 1 | rescued camp program; `carried-save` |
| a character's row takes a camp program | 1 | no act of a map takes a camp program |
| the sentence above the editor gone | 1 | the editor of a camp program holds the sentence |
| a map run narrows the picks of the camp | 1 | a rule of a camp program is written from the lists of the camp, also in a run |
| „Program w obozie” holds every program | 1 | the header card ends with the lists of the two programs |

**Longer than 15 minutes:** none. `carried-fields` alone comes near: 11 to 12 minutes, about 65 to 75 seconds for each older version, one after the other inside one file, so each new save version adds a minute; it could run in parallel only if the file were split.

## Own-work check

The requirement I judged most likely unmet: 4, 5 and 7 together. The editor's lists and the program check are two pieces of code, so the editor could offer something the check refuses, or a number the save would not come back with. I ran a throwaway script over the built game: for each camp action discovered alone and for all of them, with one item known and with all, it takes every open cell of an action, target and condition, sends the result through `editProgram`, takes each number at its lowest, at its highest and one above, and loads the saved document of each accepted one. 210 edits, 0 wrong. The first runs of the script reported 16 false hits, from my misreading of the shape of a suggestion; the game was right.

## The walk

The change alters what a player sees. Checked on Windows 11 in Chromium through Playwright CLI 0.1.22, on `npm run local` (`https://127.0.0.1:56924` and `:62120`), accounts at `example.test`. Computer 1280 × 900; phone 360 × 740 with touch. Verdicts rest on readings of the page and of `GET /api/saved-game`.

| Case | By what | Verdict |
|---|---|---|
| A new game offers no „Nowy program obozowy”; Postać shows both lists, „bez programu” and the sentence | screens Programy, Postać | right |
| With „Zasil” discovered and no „Zjedz”: the button stands right after „Nowy program”, the camp program is empty, has the sentence and no trip plan; „+ reguła” gives „zawsze → zasil — Patyk” | composed state, Programy | right |
| A save of version 34, written by the game of the base, is carried: Ala has her picked „Las nocą”, Bartek the first program, no camp program, the line of the new version of the game | save sent through the API, Postać | right |
| A knowing player gets „Sytość poniżej 30 % → Zjedz — Jagoda”; the mark „obóz” stands at the name | Programy | right |
| „Zapas w skrzynce” in the group „Skrzynka”; 999 typed becomes 60 | editor | right |
| Actions only in Ogień, Żywność, Wytwarzanie, with „Wytwarzanie” opened after a stock condition | editor | right |
| „Kopiuj” of „Obóz” gives „Obóz (2)” with the mark | Programy | right |
| The map assignment is one in Postać and in „Wyślij na wyprawę”, which lists no camp program | both screens | right |
| After a reload both assignments and the kinds stand in the save, version 35 | API and Postać | right |
| In a map run: its list has no camp program, a change on Postać leaves the copy going, the camp editor has its own sentence and is not narrowed | screens of the run, Postać, Programy | right |
| Deleting the assigned camp program puts back „bez programu” | Programy, Postać | right |
| A name of 50 letters without a space: no side scroll in either layout, the mark stays in sight | measured boxes | right |
| Phone: no side scroll, the controls of the panels at least 48 px high, writing a rule by taps | measured boxes, taps | right; the only smaller control, the folder of a rule group (40 px), has a touch field of its own and stands so on a map program too |
| Side observation | console | one 401 before signing in and no other error; the limit on new accounts answered 429 after I had made several, as it should |

**What I did not check:** other browsers; a screen reader; `Zacznij od nowa` and `Przywróć poprzedni zapis` by hand (tests hold them); „Zapisz jako nowy program” and switching in a run by hand (tests hold them); two tabs with one save; the deployed server. Nothing fell wrong, so the walk led to no correction.

**The screens.** Looked at; the images show no address, password or token.

![Screen Postać with both program lists, computer](https://github.com/mariusznazar/screenshots/blob/4e522ab9f1a77d78955de2dc487f6fef1b2b19d3/loop2/programy-obozowe/postac-komputer.png?raw=true)
![Screen Postać with both program lists, phone](https://github.com/mariusznazar/screenshots/blob/4e522ab9f1a77d78955de2dc487f6fef1b2b19d3/loop2/programy-obozowe/postac-telefon.png?raw=true)
![Editor of a camp program, computer](https://github.com/mariusznazar/screenshots/blob/4e522ab9f1a77d78955de2dc487f6fef1b2b19d3/loop2/programy-obozowe/program-obozowy-komputer.png?raw=true)
![Editor of a camp program, phone](https://github.com/mariusznazar/screenshots/blob/4e522ab9f1a77d78955de2dc487f6fef1b2b19d3/loop2/programy-obozowe/program-obozowy-telefon.png?raw=true)
![A rule of a camp program being written, computer](https://github.com/mariusznazar/screenshots/blob/4e522ab9f1a77d78955de2dc487f6fef1b2b19d3/loop2/programy-obozowe/edytor-komputer.png?raw=true)
![A rule of a camp program being written, phone](https://github.com/mariusznazar/screenshots/blob/4e522ab9f1a77d78955de2dc487f6fef1b2b19d3/loop2/programy-obozowe/regula-telefon.png?raw=true)

## Foundation entries

| Entry | Mark | Meaning | Po polsku |
|---|---|---|---|
| D-991 (new) | row 1 | A program is of a map or of the camp; the kind is chosen when it is made, never changes, and both kinds share one list with the mark „obóz”. | Program jest na mapę albo obozowy; rodzaj wybiera się przy zakładaniu, nie zmienia się, a oba rodzaje leżą na jednej liście ze znakiem „obóz”. |
| D-992 (new) | rows 3 and 4 | A camp program takes five actions and five conditions, and its stock is the one of the chest, up to 60. | Program obozowy bierze pięć czynności i pięć warunków, a „Zapas” liczy rzeczy w skrzynce, do 60. |
| D-992, the group „Skrzynka” and a disabled „+ reguła” with nothing to add | the cycle's | The pick names its group after the chest, and the button that adds a rule waits for a first action. | Grupa warunku o zapasie nazywa się „Skrzynka”, a „+ reguła” czeka na pierwszą odkrytą czynność. |
| D-170 | row 2 | Each character has a map program and a camp program, both assigned on Postać, the first one also in the card „Wyślij na wyprawę”. | Postać ma program na mapę i program w obozie, oba przypisane na ekranie Postać, a pierwszy także w karcie „Wyślij na wyprawę”. |
| D-167 | rows 5 and 6 | A new camp program starts with the rule about hunger, and only the last map program must stay. | Nowy program obozowy zaczyna z regułą o sytości, a zostać musi tylko ostatni program na mapę. |
| D-164, D-165, D-171, D-243, D-384, D-402, D-180, D-182 | the cycle's | Sentences that spoke of „the program last used” or of any program now speak of the assigned or the map program, and a camp program has no trip plan. | Zdania o „ostatnio użytym” albo dowolnym programie mówią teraz o przypisanym albo o programie na mapę, a program obozowy nie ma planu wyprawy. |
| D-166, D-446 | the cycle's | The sentence that the camp does nothing yet stands above the camp editor and under its list, and both lists stand at the bottom of the header card. | Zdanie, że obóz jeszcze nie działa, stoi nad edytorem i pod listą, a obie listy są na dole karty postaci. |
| D-169 | the cycle's | Camp programs are named „Obóz”, „Obóz 2” and on. | Programy obozowe nazywają się „Obóz”, „Obóz 2” i dalej. |
| D-206 | the cycle's | In an older save every program is of a map, and the picked or else last used one becomes the assigned one. | W starszym zapisie każdy program jest na mapę, a wybrany albo ostatnio użyty staje się przypisany. |
| glossary „camp program”, and „program” made to fit | row 7 | A program by which a character works at the camp, with no trip plan. | Program, według którego postać pracuje w obozie, bez planu wyprawy. |

The entry about what a character at the camp does is not written, as it belongs to the next task. No pair of examples was added; where a changed decision listed its tests in *Verification*, that list went, as the commits before this one do, since the tests changed.

## Choices

- **The assignment replaces two older fields.** `mapPrograms` takes the place of `lastUsedPrograms` and `pickedPrograms`. Rejected: keeping both beside it, which would leave two answers to which program a character has. Cost if wrong: another version of the save.
- **The carried camp program is cleaned, not lost.** What the camp does not take becomes a gone part, as an action missing from the data does. Rejected: dropping the program. Cost if wrong: small, no real save holds such a program.
- **A character with no program assigned** falls back to the last entered map program and then to the first one, as D-170 did.
- **The editor of a camp program gets the state without its map run**, so nothing of the run narrows it. Rejected: a condition in each pick.
- **„+ reguła” is disabled** where no camp action could be added. Cost if wrong: one line.

Adaptations and tests changed by the requirement: `character-screen.test.mjs` reads the button of the header by its place, since the lists follow it; `program-list.test.mjs` expects „last map program”; `carried-fields`, `saved-game-*` expect version 35 and the assignment; about 60 quotations of decisions follow the changed sentences. No invariant's test in `tests/invariants` was changed, and no assertion was weakened.

## Reaches beyond the dispatch

`tests/browser/known-game.mjs`: the team of the browser tests now holds an assigned camp program, so the layout tests measure the mark and both lists. The rows of new files in the guidelines and the rules of the two screens in `guidelines/styleguide-browser-view.md` follow from the change.

**Other places that state what changed:** I searched the tracked files for the old field names, the old save version, „last program”, „first program of the list”, the picks' groups and the last used program. Changed: the decisions above, the glossary, `guidelines/coding-simulation-module.md`, `coding-content-data.md`, `coding-browser-module.md`, `styleguide-browser-view.md`, and a comment in `program-panel.tsx`. Named only: `loop2-deploy/references/backup_and_restore.md`, which speaks of the save version in general, and the „Program” list in the style guide, both still true.

**Unread material:** `cycle.md` and the other files of the record directory that the handoff keeps from me; of `foundations/decisions.md` I read the decisions the change touches and those they relate to, not the whole file.

**Searches not found or unclear:** no mark in the data at this base says that a thing needs a furnace, so „every thing that needs no furnace” is now every recipe.

## Problems observed

- **The furnace of the parallel task.** Whichever of the two tasks merges second must keep the furnace's things out of „Wytwórz” in a camp program: in `fitsCamp` (`src/browser/sim/camp-programs.ts`), in the carrying of an action (`carried-programs.ts`) and in the target pick of the view (`rule-picks.ts`). Nothing fails by itself if this is forgotten. Both tasks also raise `SAVED_GAME_VERSION`.
- **At the base already:** going from another screen to `#/postac/1/przejscie` right after a run starts reports „flushSync was called from inside a lifecycle method” in jsdom. I saw the same on the build of the base; I did not look for the cause. My test opens the run screen directly.

## Working copies

All removed before returning:

- `.runs/author/` (scripts, logs, composed states)
- `.playwright-cli/` (snapshots and images of the browser)
- `.runs/screenshots/` (clone; the branch `loop2/programy-obozowe` is pushed at `4e522ab9`)

The browser is closed and the local game is stopped; its database under `.runs/local-start/` goes at the next start.
