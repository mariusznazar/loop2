# Plan — loop2: the records of journeys and the practice of a farther way

- Task: .runs/task-cycles/rekordy-i-wprawa/task.md
- Spec: none
- Base: 52232642d

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| new decision, its identifier from D-1530 on — What does a journey pay, and what does its end cost? | decision | projected entry of the task | Slices 1, 4, 8, 9, 11 |
| new decision — Which records of its journeys does a character keep? | decision | projected entry of the task; Settlements 6 | Slices 1, 2, 3, 4, 8, 11 |
| new decision — What does a change of the program during a journey do to its result? | decision | projected entry of the task | Slices 1, 4, 11 |
| `journey-practice` | invariant, method `test`; its check is `tests/sim/journey-practice.test.mjs` | projected entry of the task | Slice 1 writes the sentence, Slice 4 its test and the code |
| D-190 — a death that takes all practice also zeroes „Najdalej z powrotem” | decision, changed | Decisions in play | Slices 1, 4 |
| D-206 — both records are carried | decision, changed | Decisions in play | Slices 1, 2, 3, 8, 12 |
| D-546 — a carried journey pays its practice and raises both records; the exception of an older save | decision, changed | Decisions in play | Slices 1, 8, 12 |
| D-402 — a reset of „Mapy” alone leaves both records | decision, changed | Settlements 5 | Slices 1, 8 |
| D-200 — a rank bought on a journey acts at once; „Restart” takes the present skills | decision, changed | Settlements 9 | Slices 1, 9, 10, 11 |
| D-492 — no take-back while the journey goes on | decision, changed | Settlements 9 | Slices 1, 9, 10, 11 |
| D-287 — the sentence of the tab „Umiejętności” during a journey | decision, changed | Settlements 9 | Slices 1, 10, 11 |
| D-201 — what the screen of a journey says of its practice | decision, changed | Settlements 3 | Slices 1, 7, 11 |
| D-368 — the new record and the practice in the window of the end | decision, changed | Settlements 4 | Slices 1, 7, 11 |
| D-447 — the line of the records in Siedziba, and none on Postać | decision, changed | Settlements 1 and 8 | Slices 1, 5, 11 |
| D-1013 — the switch also picks whose records the strip shows | decision, changed | Settlements 2 | Slices 1, 6, 11 |
| D-1470 — the records on the strip and the section of the character on the page | decision, changed | Settlements 2 and 7 | Slices 1, 6, 11 |

## Slices

The order, and what may be made side by side (each *Goal* says it too):

| Step | Slices | Made side by side |
|---|---|---|
| A | 1, then 2 | no |
| B | 3, 4, 5, 6, 7 | yes, all five: no file in common, none needs another |
| C | 8, 9 | yes, with each other and with those of 5, 6 and 7 that still go on; both after 4, and 8 after 3 |
| D | 10 | after 9; beside 8 |
| E | 11 | no; after every slice before it |
| F | 12, then 13 | no; after the merge of the main branch with versions 55 and 56 |

### Slice 1 — the entries of the foundation

- **Goal:** The foundation says what the task settles, before the code does: Foundation entries, rows 1-16
  are written or changed through the recording methods of the-way, each with its identifier from
  D-1530 on for the new decisions. The sentences of Foundation entries, rows 1-4 are those the task
  gives under „Decisions in play”, taken as they stand, except that a distance, a name or a reference that is no
  longer true is named in the report. A standing sentence that stays true stays word for word and the
  new matter comes in a sentence of its own, since tests quote the standing ones; changed are only the
  sentences that become false: in D-200 that a rank is bought in a pause of the journey or after its end
  alone and acts from the next start, and that „Restart” of a journey takes the skills of the journey it
  replaces; in D-287 what the tab „Umiejętności” says at the character of a journey; in D-546 that the
  carrying ends a journey with no practice paid. In D-546 the new sentence names the one exception of
  Foundation entries, row 4: a journey of a save from before this change also pays what was done on the
  camp tile. In D-200 the sentence of a manual map run that goes on and closes the purchases stays and
  holds for the traveller too. The rejected ways are those of „Questions to settle”; the one in D-200's *Rejected*, a
  rank bought at any moment and acting from the next journey, stays, since this choice is another.
  The public repository gets no path and no title of a private note, and no name of a person.
  The slice leaves the tests `tests/sim/carried-journey.test.mjs`, `tests/sim/carried-versions.test.mjs` and
  `tests/sim/closed-outings.test.mjs` (repaired by Slice 8) and `tests/sim/journey-beside.test.mjs` and
  `tests/sim/journey-run.test.mjs` (repaired by Slice 9) quoting words that no longer stand, and the test of the
  invariant `journey-practice` unwritten, which Slice 4 writes. It may be made beside no other slice: the
  slices after it read its entries.
- **Change:** `foundations/decisions.md` · `foundations/invariants.md`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:23-69` To do · `.runs/task-cycles/rekordy-i-wprawa/task.md:77-115` Questions to settle · `.runs/task-cycles/rekordy-i-wprawa/task.md:117-133` Context · `.runs/task-cycles/rekordy-i-wprawa/task.md:143-168` Decisions in play · `.runs/task-cycles/rekordy-i-wprawa/task.md:170-186` Settlements to record · `.runs/task-cycles/rekordy-i-wprawa/task.md:188-192` Out of scope ·
  `.the-way/elements/decisions/template.md` · `.the-way/elements/decisions/skill/SKILL.md` · `.the-way/elements/decisions/skill/read.md` · `.the-way/elements/decisions/skill/decide_entry.md` · `.the-way/elements/invariants/template.md` · `.the-way/elements/invariants/skill/SKILL.md` · `.the-way/elements/invariants/skill/decide_entry.md` · `.the-way/elements/invariants/skill/draft.md` · `.the-way/elements/invariants/skill/write.md` · `.the-way/elements/common/rules.md` · `.the-way/elements/common/way_of_working.md` ·
  `foundations/decisions.md:11341-11363` D-183 · `foundations/decisions.md:7322-7340` D-190 · `foundations/decisions.md:8716-8729` D-193 · `foundations/decisions.md:8731-8747` D-194 · `foundations/decisions.md:8845-8862` D-200 · `foundations/decisions.md:8864-8881` D-201 · `foundations/decisions.md:4130-4180` D-206 · `foundations/decisions.md:13862-13927` D-287 · `foundations/decisions.md:14426-14449` D-368 · `foundations/decisions.md:4571-4590` D-402 · `foundations/decisions.md:5277-5299` D-447 · `foundations/decisions.md:8991-9024` D-489 · `foundations/decisions.md:9026-9037` D-492 · `foundations/decisions.md:4623-4634` D-545 · `foundations/decisions.md:4636-4659` D-546 · `foundations/decisions.md:7574-7589` D-1010 · `foundations/decisions.md:13655-13668` D-1013 · `foundations/decisions.md:17699-17712` D-1166 · `foundations/decisions.md:17783-17794` D-1450 · `foundations/decisions.md:17796-17809` D-1451 · `foundations/decisions.md:17811-17824` D-1470 · `foundations/decisions.md:17856-17867` D-1473 · `foundations/decisions.md:17944-17957` D-1550 ·
  `foundations/invariants.md:1388-1396` loop-practice-payment · `foundations/invariants.md:1638-1646` journey-tiles · `foundations/invariants.md:1438-1446` saved-game-reader · `foundations/invariants.md:1118-1126` death-settled-once ·
  `foundations/invariants.md:1638-1657` the end of the log and its withdrawn identifiers ·
  `foundations/glossary.md:211-215` practice · `foundations/glossary.md:236-240` resurrection · `foundations/glossary.md:155-159` manual map run · `foundations/glossary.md:248-252` earning loop · `foundations/glossary.md:461-465` journey ·
  `foundations/part_map.md:3-35` the part browser-view · `foundations/part_map.md:37-57` the part simulation · `foundations/part_map.md:152-171` the part agent-workflow
- **Model:** same — the new sentences bind three parts and have to agree with sixteen standing entries
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`, right after the entries are written, with no error; the printed added lines of `git diff -U0` read for a path or a title of a private note and for a name of a person, of which there is none. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** none

### Slice 2 — the new numbers in the state, the strict load and the reader

- **Goal:** The game state holds the two records of every character and the two numbers a journey binds at its
  start; „Najdalej” rises during a journey; the strict load reads the new numbers and refuses impossible
  ones; the reader of the characters of an older document gives them. The version number of the save
  does not change here: Slice 12 sets it to 57 after the merge of the main branch. `Character` in `src/browser/sim/types.ts` gets two whole numbers, `farthest` („Najdalej”) and `farthestReturn` („Najdalej z powrotem”), both 0 at creation. `GameJourney` keeps its `farthest` („Najdalej w tej podróży”) and gets two numbers bound at its start and never changed: `practiceFrom`, the character's `farthestReturn` at the start, which is the threshold of practice, and `farthestBefore`, the character's `farthest` at the start.
  „Najdalej” rises in `advanceJourney`, with the journey's own `farthest`, at the end of each span of minutes, so after every call the character's `farthest` is not below the `farthest` of its journey. The strict load checks only what every game state the rules make keeps: each of the four numbers is a whole number from 0 up to the largest safe one; `farthestReturn` is not above `farthest`; `practiceFrom` is not above `farthestBefore`; and the character of the journey, which the team holds, has a `farthest` neither below `farthestBefore` nor below the `farthest` of the journey. It does not compare `practiceFrom` with the character's present `farthestReturn`, which a death may have set to 0, nor the practice of the journey with the distance. In this slice nothing raises „Najdalej z powrotem” and no practice is paid: Slice 4
  brings both, and Slice 8 the closing of a carried journey. The reader of the characters
  (`src/browser/sim/carried-team.ts`) gives a record the document does not hold, or that cannot be read, as 0,
  and where `farthestReturn` is above `farthest` raises `farthest` to it, so that the carried game passes the
  strict load. `guidelines/coding-saved-game.md` names the new checks of one number against another
  in its rule „Odmowa zamiast wyjątku” and the two numbers bound at the start in its section
  „Podróż po wczytaniu”. The new shape is made in two slices: the code with its own test of whole games made by the game, then the kept documents and the older tests that read them. So the slice leaves failing every test that reads
  `tests/sim/saved-game-fixture.mjs` or compares a whole created character, which Slice 3 makes pass:
  `tests/sim/team.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/sim/saved-game-journey.test.mjs`,
  `tests/sim/saved-game-camp.test.mjs`, `tests/sim/saved-game-dish.test.mjs`, `tests/sim/saved-game-extracted-here.test.mjs`,
  `tests/sim/saved-game-fed.test.mjs`, `tests/sim/saved-game-fight.test.mjs`, `tests/sim/saved-game-functions.test.mjs`,
  `tests/sim/saved-game-made-here.test.mjs`, `tests/sim/saved-game-meal.test.mjs`, `tests/sim/saved-game-waiting.test.mjs`,
  `tests/sim/journey-size.test.mjs`, `tests/sim/enchanted-piece.test.mjs`, `tests/sim/furnace-walk.test.mjs`,
  `tests/sim/carried-fields.test.mjs`, the files `tests/sim/carried-fields-26.test.mjs` to
  `tests/sim/carried-fields-52.test.mjs`, `tests/sim/carried-functions.test.mjs`, `tests/sim/carried-journey.test.mjs`,
  `tests/sim/carried-save.test.mjs`, the files `tests/sim/carried-sweep-1.test.mjs` to `tests/sim/carried-sweep-4.test.mjs`, `tests/sim/carried-versions.test.mjs`,
  `tests/sim/carried-version-groups.test.mjs` and `tests/sim/carried-waiting-loop.test.mjs`. The slice may be made beside
  no other slice: every later one reads the new fields.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/game.ts` · `src/browser/sim/journey.ts` · `src/browser/sim/carried-team.ts` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game-records.test.mjs` · `tests/sim/carried-team.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:25-28` To do, item 1 · `.runs/task-cycles/rekordy-i-wprawa/task.md:37-40` To do, item 5 · `.runs/task-cycles/rekordy-i-wprawa/task.md:61-61` To do, item 11 ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` ·
  `src/browser/sim/saved-game.ts:140-165` SAVED_GAME_VERSION and SavedGame · `src/browser/sim/saved-game.ts:857-918` team · `src/browser/sim/saved-game.ts:1900-1925` JOURNEY_KEYS · `src/browser/sim/saved-game.ts:2300-2345` journeyOf · `src/browser/sim/saved-game.ts:2778-2945` game ·
  `tests/sim/journey-fixture.mjs` ·
  `foundations/decisions.md:4130-4180` D-206 · `foundations/decisions.md:4450-4508` D-212 · `foundations/decisions.md:709-781` D-213 · `foundations/decisions.md:17699-17712` D-1166 ·
  Foundation entries, rows 2 and 6 ·
  `foundations/invariants.md:1088-1096` save-version · `foundations/invariants.md:1438-1446` saved-game-reader · `foundations/invariants.md:215-225` simulation-isolation · `foundations/invariants.md:1498-1506` function-and-file-size
- **Model:** same — one shape read and written in five files, with the checks of a trust boundary
- **Risk:** trust boundary — the saved game document that `src/browser/sim/saved-game.ts` and `src/browser/sim/carried-team.ts` read
- **Checks:** the failing test comes first, in `tests/sim/saved-game-records.test.mjs`: a game made by the game
  itself (a created character, a journey started and passed minute by minute, paused, after a death, after
  „Zakończ”) saves and loads with the same numbers, a new character has 0 and 0, „Najdalej” follows the journey at
  once and stays after „Zakończ” and a death, and each impossible number and each key left out is
  refused as `shape`, each refusal seen failing once with its check removed. Then `npm run build` and
  `node --test --test-concurrency=2 tests/sim/saved-game-records.test.mjs tests/sim/carried-team.test.mjs tests/sim/journey-pace.test.mjs tests/sim/journey-run.test.mjs`;
  `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be the broken quotations and the missing test that Slice 1 left.
  The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 1 · Foundation entries, rows 2 and 6

### Slice 3 — the kept documents and the tests that read them

- **Goal:** The full documents of the current shape and every older test that reads them hold the numbers that
  Slice 2 added, and pass again. What Slice 2 brought: `Character` in `src/browser/sim/types.ts` gets two whole numbers, `farthest` („Najdalej”) and `farthestReturn` („Najdalej z powrotem”), both 0 at creation. `GameJourney` keeps its `farthest` („Najdalej w tej podróży”) and gets two numbers bound at its start and never changed: `practiceFrom`, the character's `farthestReturn` at the start, which is the threshold of practice, and `farthestBefore`, the character's `farthest` at the start. The strict load checks only what every game state the rules make keeps: each of the four numbers is a whole number from 0 up to the largest safe one; `farthestReturn` is not above `farthest`; `practiceFrom` is not above `farthestBefore`; and the character of the journey, which the team holds, has a `farthest` neither below `farthestBefore` nor below the `farthest` of the journey. It does not compare `practiceFrom` with the character's present `farthestReturn`, which a death may have set to 0, nor the practice of the journey with the distance. In the fixture at least one
  character has both records above 0 and different from each other, and the journey has a `practiceFrom`
  above 0, so that a mix-up of the fields is seen. The table of the fields a carrying keeps or skips, in
  `tests/sim/carried-fields-fixture.mjs`, lists the records of a character as carried and, as skipped for now, the two
  numbers bound at the start of a journey; `game.journey.farthest` and the practice of a journey stay skipped
  here, and Slice 8 makes them carried. `tests/sim/team.test.mjs` expects the two zeros at a created character.
  The expectations change only by the new numbers; any other failing expectation goes into the report. Slice 2 reported further files that read the kept documents or compare characters: `tests/sim/carried-combat-set.test.mjs`, `tests/sim/carried-decisions.test.mjs`, `tests/sim/carried-trees.test.mjs`, `tests/sim/carried-outings.test.mjs`, `tests/view/page-carried-save.test.mjs` and `tests/view/page-restore.test.mjs`; run them and, where one fails only by the new numbers, change its expectation too and name it in the report (`tests/sim/closed-outings.test.mjs` belongs to Slice 8). The
  slice may be made beside Slices 4, 5, 6 and 7: it changes none of their files and needs nothing of them.
- **Change:** `tests/sim/saved-game-fixture.mjs` · `tests/sim/saved-game-documents.mjs` · `tests/sim/carried-fields-fixture.mjs` · `tests/sim/saved-game-journey.test.mjs` · `tests/sim/team.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:25-28` To do, item 1 ·
  `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` ·
  `src/browser/sim/saved-game.ts:857-918` team · `src/browser/sim/saved-game.ts:2300-2345` journeyOf ·
  `src/browser/sim/types.ts:940-970` GameJourney · `src/browser/sim/types.ts:1063-1110` Character ·
  `tests/sim/carried-fields.test.mjs` · `tests/sim/carried-version-groups.test.mjs` ·
  `foundations/decisions.md:4130-4180` D-206 · `foundations/decisions.md:709-781` D-213 ·
  Foundation entries, rows 2 and 6 ·
  `foundations/invariants.md:1438-1446` saved-game-reader · `foundations/invariants.md:1088-1096` save-version
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then, as one batch through the shared queue of heavy commands, `node --test --test-concurrency=2`
  with the files Slice 2 left failing, by name: `tests/sim/team.test.mjs tests/sim/saved-game.test.mjs tests/sim/saved-game-journey.test.mjs tests/sim/saved-game-camp.test.mjs tests/sim/saved-game-dish.test.mjs tests/sim/saved-game-extracted-here.test.mjs tests/sim/saved-game-fed.test.mjs tests/sim/saved-game-fight.test.mjs tests/sim/saved-game-functions.test.mjs tests/sim/saved-game-made-here.test.mjs tests/sim/saved-game-meal.test.mjs tests/sim/saved-game-waiting.test.mjs tests/sim/journey-size.test.mjs tests/sim/enchanted-piece.test.mjs tests/sim/furnace-walk.test.mjs tests/sim/carried-fields.test.mjs tests/sim/carried-functions.test.mjs tests/sim/carried-journey.test.mjs tests/sim/carried-save.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-version-groups.test.mjs tests/sim/carried-waiting-loop.test.mjs`,
  and a second batch with the files `tests/sim/carried-fields-26.test.mjs` to `tests/sim/carried-fields-52.test.mjs` and
  `tests/sim/carried-sweep-1.test.mjs` to `tests/sim/carried-sweep-4.test.mjs`, each named in the command; `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be those Slice 1 left.
  The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 2

### Slice 4 — the practice beyond the threshold, the payment of a return and the zeroing by a death

- **Goal:** The rules of the records and of the practice hold in the simulation. The practice of a minute enters the journey only when the tile the character stands on at the end of that minute's effects is farther from the camp than `practiceFrom`; otherwise `practice` stays as it stood before the minute. So the saved `practice` of a journey always equals what a return pays, on the screen and in the window too. The rule stands in the new file `src/browser/sim/journey-records.ts`, and `passMinutes` of `src/browser/sim/game.ts` calls it for a journey once a minute, after the minute is finished and before the next one begins; it reads the tile the character stood on when the effect came, since an activity that moves it gives no practice. A
  blow or a dodge of a fight counts by the same rule. In the minute of the return the practice of the journey
  is paid once to its character and its „Najdalej z powrotem” rises to the `farthest` of the journey
  where that is larger; a death, „Zakończ” and „Restart” before the return pay nothing, and the practice stays in the
  journey for its screen. What Slice 2 brought: `Character` in `src/browser/sim/types.ts` gets two whole numbers, `farthest` („Najdalej”) and `farthestReturn` („Najdalej z powrotem”), both 0 at creation. `GameJourney` keeps its `farthest` („Najdalej w tej podróży”) and gets two numbers bound at its start and never changed: `practiceFrom`, the character's `farthestReturn` at the start, which is the threshold of practice, and `farthestBefore`, the character's `farthest` at the start. „Najdalej” rises in `advanceJourney`, with the journey's own `farthest`, at the end of each span of minutes, so after every call the character's `farthest` is not below the `farthest` of its journey. A death that takes all the
  practice of a character sets its `farthestReturn` to 0 and leaves `farthest`, in `teamAfterDeath` of
  `src/browser/sim/resurrection.ts`, which the map run, the loop and the journey share; a death after which the practice stays, and that
  of a character with none, changes no record. A change of the program on the way changes none of this.
  The revealing events of lighting and kindling read the effect itself, the fire that burns after the minute and did not before, and no longer the growth of the practice; `practised` of `src/browser/sim/revealing-events.ts` goes away. The new file `src/browser/sim/journey-records.ts` holds pure functions and gets its
  entry in the table of files of `guidelines/coding-simulation-module.md`; `src/browser/sim/game.ts` stands at 774 of the 800 lines
  of code a file may have and grows here by about 8, so nothing is moved out of it. The main branch will
  bring a change of the same place of `passMinutes`, which counts the farthest tile after every
  minute in another way, so the call added here is one statement beside that one. The slice may be made beside Slices 3, 5, 6 and 7.
  It leaves the „Restart” of a journey with the skills of the journey, and the quotations of D-200 in
  `tests/sim/journey-run.test.mjs`, to Slice 9. Two cases of `tests/sim/journey-run.test.mjs` fail since Slice 2 because they expect the characters of the start while „Najdalej” now rises (near lines 93 and 169; the same assertion near lines 211 and 241 passes only while the character stays at the camp): they expect the new records.
- **Change:** `src/browser/sim/journey-records.ts` · `src/browser/sim/game.ts` · `src/browser/sim/journey.ts` · `src/browser/sim/resurrection.ts` · `src/browser/sim/revealing-events.ts` · `guidelines/coding-simulation-module.md` · `tests/sim/journey-practice.test.mjs` · `tests/sim/journey-discoveries.test.mjs` · `tests/sim/journey-run.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:25-36` To do, items 1-4 · `.runs/task-cycles/rekordy-i-wprawa/task.md:117-133` Context ·
  `guidelines/coding.md` · `guidelines/testing.md` ·
  `src/browser/sim/run.ts:265-545` the landings of an activity, where practice is added · `src/browser/sim/run.ts:763-830` finishMinute ·
  `src/browser/sim/types.ts:845-970` OutingRun to GameJourney · `src/browser/sim/types.ts:1063-1110` Character ·
  `src/browser/sim/skills.ts:290-373` targetItem to paidPractice ·
  `src/browser/sim/journey-tiles.ts:195-214` tilesToCamp and journeyStanding ·
  `src/browser/sim/understanding.ts:845-983` discover ·
  `tests/sim/journey-fixture.mjs` · `tests/sim/furnace-discovery.test.mjs` ·
  `tests/sim/team.test.mjs:386-433` the tests of a death that takes everything ·
  `foundations/decisions.md:7322-7340` D-190 · `foundations/decisions.md:8716-8729` D-193 · `foundations/decisions.md:8731-8747` D-194 · `foundations/decisions.md:8991-9024` D-489 · `foundations/decisions.md:7574-7589` D-1010 · `foundations/decisions.md:17699-17712` D-1166 ·
  Foundation entries, rows 1-5 ·
  `foundations/invariants.md:1118-1126` death-settled-once · `foundations/invariants.md:1638-1646` journey-tiles · `foundations/invariants.md:1388-1396` loop-practice-payment · `foundations/invariants.md:568-576` minute-span-split · `foundations/invariants.md:215-225` simulation-isolation · `foundations/invariants.md:1618-1626` simulation-import-cycles · `foundations/invariants.md:1498-1506` function-and-file-size ·
  `foundations/glossary.md:211-215` practice · `foundations/glossary.md:236-240` resurrection · `foundations/glossary.md:461-465` journey
- **Model:** same — the rule reaches the shared minute of map runs and journeys, the death and the discoveries
- **Risk:** none
- **Checks:** the failing tests come first. `tests/sim/journey-practice.test.mjs` holds the test of the invariant
  `journey-practice` (Foundation entries, row 4) over journeys that end by a return, a death, „Zakończ” and
  „Restart”, with the expected sum counted by the test from the effects and the tiles the events of the minutes give; then a threshold of 0 with the camp tile, a tile at the threshold and one beyond
  it, on the way out and back, a blow of a fight built in the state, the next journey with a raised threshold, a change of the
  program on the way, one span and the same span minute by minute, and the zeroing by a death of a journey,
  a map run and a loop. `tests/sim/journey-discoveries.test.mjs` shows that a fire lit, struck or brought by the lantern nearer than
  the threshold reveals what it reveals beyond it. Then `npm run build` and
  `node --test --test-concurrency=2 tests/sim/journey-practice.test.mjs tests/sim/journey-discoveries.test.mjs tests/sim/journey-run.test.mjs tests/sim/journey-pace.test.mjs tests/sim/death.test.mjs`,
  then `node --test --test-concurrency=2 tests/sim/loop.test.mjs tests/sim/skills.test.mjs tests/sim/furnace-discovery.test.mjs tests/sim/mushrooms-with-berries.test.mjs tests/sim/import-cycles.test.mjs`,
  which show that map runs and loops pay as before; `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be the broken quotations Slice 1 left;
  through the shared queue `python -B -m unittest tests.quality.test_function_and_file_size` or, where that form does not run,
  `npm test -- tests/quality/test_function_and_file_size.py`.
  The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 2 · Foundation entries, rows 1-5

### Slice 5 — the line of the records on the card in Siedziba

- **Goal:** The card of a character in Siedziba has the line „Podróże: najdalej 31 kafelków, z powrotem 18” once the
  character's `farthest` is above 0, and no such line before; 31 and 18 are examples of its `farthest` („Najdalej”) and
  `farthestReturn` („Najdalej z powrotem”), which Slice 2 put in the game state. The first number takes its noun from
  `tilesText` of `src/browser/view/journey-words.ts`, the second stands alone. The line stands under
  everything the card says of what the character does now, „Zatrzymaj” included, and above the report and the
  button at the bottom, in the role `text-secondary` in the size of a detail, and it wraps between words. The screen Postać gets no
  record. The tests of the card in Siedziba stand in a new file, `tests/view/journey-records-card.test.mjs`, and those of the line of the journey's practice in `tests/view/journey-practice-line.test.mjs`. The slice walks through its visible change itself, in the real game on a computer (1280 × 720 px) and in the phone layout (360 × 740 px, touch), on a composed game state, with the measures of the skill `loop2-play`: nothing scrolls to the side and no text leaves its place. The slice may be made beside Slices 3, 4, 6, 7, 8 and 9.
- **Change:** `src/browser/view/team-cards.tsx` · `src/browser/view/team-lines.ts` · `src/browser/headquarters.css` · `tests/view/journey-records-card.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:41-41` To do, item 6 · `.runs/task-cycles/rekordy-i-wprawa/task.md:71-75` Acceptance criteria · `.runs/task-cycles/rekordy-i-wprawa/task.md:79-83` Questions to settle, 1 · `.runs/task-cycles/rekordy-i-wprawa/task.md:178-178` Settlements to record, 1 · `.runs/task-cycles/rekordy-i-wprawa/task.md:185-185` Settlements to record, 8 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` ·
  `src/browser/headquarters.css:318-520` the card of a character · `src/browser/view/journey-words.ts` ·
  `.claude/skills/loop2-play/SKILL.md:31-115` sections Start the game and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:186-362` section Check the phone layout · `.claude/skills/loop2-play/SKILL.md:498-572` section Compose a game state · `.claude/skills/loop2-play/SKILL.md:755-807` section Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:865-881` section End the check ·
  Foundation entries, row 14
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing test comes first, in `tests/view/journey-records-card.test.mjs`: no line at 0, the line with both
  numbers and with 0 as the second, the forms of the noun at 1, 2, 5 and 22, and its place in the card between
  the state of a looping character and the report. Then `npm run build` and
  `node --test --test-concurrency=2 tests/view/journey-records-card.test.mjs tests/view/team-lines.test.mjs`, and alone
  `node --test tests/view/headquarters-screen.test.mjs`; `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be those Slice 1 left; the walk. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 2 · Foundation entries, row 14

### Slice 6 — the records on the strip „Podróż” and on the page of a journey

- **Goal:** The strip „Podróż” on the screen Mapy shows „{imię} · najdalej 31 kafelków · najdalej z powrotem 18”,
  the name emphasised, in place of „Las · Pustkowie · Martwa strefa”; while the shown character's „Najdalej” is 0 the
  names of the lands stay. The numbers are the `farthest` and `farthestReturn` of a character, which Slice 2 put in the
  game state. The character whose records the strip shows is the one picked in the switch; with „Cała drużyna” picked, or with no switch, the one with the largest „Najdalej”, and of equal ones the first in the order of the team. A pure function of `src/browser/view/journey-strip.tsx` finds it from the team and the picked character, and `src/browser/view/maps-screen.tsx` hands it both. The search does not change the strip, and its button works as before. On a computer the
  records stand to the left of the button, on a phone above it. The page of a journey has, above the section
  „Krainy”, the section „{imię} w podróży” of the character picked in the card „Wyślij w podróż”: two lines, „najdalej” and „najdalej z
  powrotem”, each with its number as „18 kafelków od obozu”, 0 included; under them „Wprawę daje tylko to, co {imię}
  zrobi dalej niż 18 kafelków od obozu, jeśli wróci.”, where the number is „Najdalej z powrotem”, and at 0 „Wprawę daje wszystko, co
  {imię} zrobi poza obozem, jeśli wróci.”; no section where the card has no picked character; on a phone it
  stands under the card and above „Krainy”. It looks as a card of the page of a map does, a label and its value in
  each line, and the sentence in `text-secondary`. The slice walks through its visible change itself, in the real game on a computer (1280 × 720 px) and in the phone layout (360 × 740 px, touch), on a composed game state, with the measures of the skill `loop2-play`: nothing scrolls to the side and no text leaves its place. The slice may be made beside Slices 3, 4, 5, 7, 8 and 9.
- **Change:** `src/browser/view/maps-screen.tsx` · `src/browser/view/journey-strip.tsx` · `src/browser/view/journey-page.tsx` · `src/browser/journey-strip.css` · `src/browser/journey-page.css` · `tests/view/journey-strip.test.mjs` · `tests/view/journey-page.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:42-52` To do, items 7-8 · `.runs/task-cycles/rekordy-i-wprawa/task.md:71-75` Acceptance criteria · `.runs/task-cycles/rekordy-i-wprawa/task.md:84-89` Questions to settle, 2 · `.runs/task-cycles/rekordy-i-wprawa/task.md:179-179` Settlements to record, 2 · `.runs/task-cycles/rekordy-i-wprawa/task.md:184-184` Settlements to record, 7 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` ·
  `src/browser/view/maps-screen.tsx:305-466` MapsView · `src/browser/view/card-pick.ts` · `src/browser/view/journey-words.ts` ·
  `.claude/skills/loop2-play/SKILL.md:31-115` sections Start the game and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:186-362` section Check the phone layout · `.claude/skills/loop2-play/SKILL.md:498-572` section Compose a game state · `.claude/skills/loop2-play/SKILL.md:755-807` section Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:865-881` section End the check ·
  Foundation entries, rows 15 and 16
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests come first, in `tests/view/journey-strip.test.mjs` (the picked character; the whole team with the largest
  and with equal records; one character and no switch; a shown character at 0; the search; the test that holds the switch to change nothing is
  changed on the ground of Foundation entries, rows 15 and 16) and in `tests/view/journey-page.test.mjs`
  (both records, both sentences, no picked character, another pick). Then `npm run build` and
  `node --test --test-concurrency=2 tests/view/journey-strip.test.mjs tests/view/journey-page.test.mjs tests/view/maps-who.test.mjs tests/view/maps-screen.test.mjs`;
  `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be those Slice 1 left; the walk. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 2 · Foundation entries, rows 15 and 16

### Slice 7 — the practice on the screen of a journey and in the window of its end

- **Goal:** Where the screen of a map run has „Wprawa w tym przejściu: …”, the screen of a journey says „Wprawa
  dopiero dalej niż 18 kafelków od obozu.” while the journey holds no practice, the number being the
  `practiceFrom` of the journey, also after its end, and nothing at 0; then „Wprawa w tej podróży: Eksploracja +3 · …”, the practice
  the journey holds, until „Restart” or „Zakończ”, after a death too, in the role `text`; the first sentence is in
  `text-secondary`. The window „Koniec podróży” adds to „Najdalej w tej podróży: 24 kafelki od obozu” after a return „ · nowy rekord
  powrotu”, where the `farthest` of the journey is above its `practiceFrom`, and after a death „ · nowy rekord”, where it is above its `farthestBefore`.
  After a return, beside the line of the loot, stands „Wprawa: Eksploracja +3 · …”, or, where the journey holds no practice,
  „Bez wprawy: liczy się tylko to, co postać zrobi dalej niż 18 kafelków od obozu.”, at a `practiceFrom` of 0 „Bez wprawy: liczy się tylko to, co
  postać zrobi poza obozem.”; after a death no line of the practice and no word of a zeroed record. The window says the same after the
  page is loaded anew, since it reads only saved numbers. What Slice 2 brought: `Character` in `src/browser/sim/types.ts` gets two whole numbers, `farthest` („Najdalej”) and `farthestReturn` („Najdalej z powrotem”), both 0 at creation. `GameJourney` keeps its `farthest` („Najdalej w tej podróży”) and gets two numbers bound at its start and never changed: `practiceFrom`, the character's `farthestReturn` at the start, which is the threshold of practice, and `farthestBefore`, the character's `farthest` at the start. Slice 4, which may be
  made at the same time, keeps in the `practice` of a journey only what a return pays; until it stands, a real journey shows here the
  practice of every tile, so the executor walks on a composed state, and the walk of a journey played from its start is left to Slice 11: the
  requirements of `.runs/task-cycles/rekordy-i-wprawa/task.md:71-75` (Acceptance criteria) and `.runs/task-cycles/rekordy-i-wprawa/task.md:53-60` (To do, items 9-10). The numbers take their nouns from
  `src/browser/view/journey-words.ts`. The view of the window, `EndWindowView`, has about 180 lines of the 200 a function may
  have and grows by about 5; what the lines say is worked out in `src/browser/view/end-window-lines.ts`. The tests of the card in Siedziba stand in a new file, `tests/view/journey-records-card.test.mjs`, and those of the line of the journey's practice in `tests/view/journey-practice-line.test.mjs`. The slice walks through its visible change itself, in the real game on a computer (1280 × 720 px) and in the phone layout (360 × 740 px, touch), on a composed game state, with the measures of the skill `loop2-play`: nothing scrolls to the side and no text leaves its place.
  The slice may be made beside Slices 3, 4, 5, 6, 8 and 9. The comment „A journey has no line of the practice.” in `src/browser/view/world-area.tsx` (near line 179) is no longer true and goes.
- **Change:** `src/browser/view/world-area.tsx` · `src/browser/view/end-window.tsx` · `src/browser/view/end-window-lines.ts` · `tests/view/journey-practice-line.test.mjs` · `tests/view/journey-end-window.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:53-60` To do, items 9-10 · `.runs/task-cycles/rekordy-i-wprawa/task.md:71-75` Acceptance criteria · `.runs/task-cycles/rekordy-i-wprawa/task.md:90-101` Questions to settle, 3 and 4 · `.runs/task-cycles/rekordy-i-wprawa/task.md:180-181` Settlements to record, 3 and 4 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` ·
  `src/browser/view/end-window.tsx:218-398` EndWindowView · `src/browser/view/journey-words.ts` ·
  `src/browser/view/character-skills.ts:180-197` practiceText · `src/browser/run-screen.css:215-235` the class run-practice ·
  `.claude/skills/loop2-play/SKILL.md:31-115` sections Start the game and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:186-362` section Check the phone layout · `.claude/skills/loop2-play/SKILL.md:498-572` section Compose a game state · `.claude/skills/loop2-play/SKILL.md:755-807` section Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:865-881` section End the check ·
  Foundation entries, rows 12 and 13
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests come first, in `tests/view/journey-practice-line.test.mjs` (a threshold of 0 and one above it with no practice, some practice, the
  same after the return and after the death, a map run as before) and in `tests/view/journey-end-window.test.mjs` (each of the two records
  reached, equalled and missed; the three lines after a return; a death that took everything; the same words from a state saved and loaded).
  Then `npm run build` and
  `node --test --test-concurrency=2 tests/view/journey-practice-line.test.mjs tests/view/journey-end-window.test.mjs tests/view/world-area.test.mjs tests/view/end-window-lines.test.mjs`, then
  `node --test --test-concurrency=2 tests/view/end-window.test.mjs tests/view/journey-screen.test.mjs`; `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be those Slice 1 left; the walk. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 2 · Foundation entries, rows 12 and 13

### Slice 8 — the journey closed by the carrying and by the reset

- **Goal:** A new version of the game ends a going journey as a return for the records and the practice too, and a reset
  does not. A going journey of any carried document is closed as a return: its character's „Najdalej” rises to the distance the journey reached, its „Najdalej z powrotem” likewise, and the practice the document holds at the journey is paid whole. No version is compared: a document from before this change holds the practice of every tile, the camp tile included, and that is the one exception the task names. A record the document does not hold reads as 0, and a value that cannot be read as 0 too; a `farthestReturn` above `farthest` raises `farthest` to it, so that the strict load admits the carried game. `closedOutings` of `src/browser/sim/closed-outings.ts`, which the carrying and the reset share, is told by its caller which of the two closes the journey: the carrying pays the practice and raises „Najdalej z powrotem”, the reset does neither. „Najdalej” needs nothing at a reset, since it rose during the journey. A journey that ended and was not closed gives neither record
  nor practice, and a death nobody settled is settled first, with its zeroing. The
  practice paid counts where the trees of a carried character are judged, and a skill of the
  practice that today's data no longer hold is named as lost as it is for a loop. The practice of a character that was itself lost is paid to
  nobody. The sentence „Podróż zakończyła się bezpiecznym powrotem do obozu.” stays as it is. A reset of „Mapy” alone leaves
  both records; „Postacie” and „Wszystko” take them with the characters. What earlier slices brought: `Character` in `src/browser/sim/types.ts` gets two whole numbers, `farthest` („Najdalej”) and `farthestReturn` („Najdalej z powrotem”), both 0 at creation. `GameJourney` keeps its `farthest` („Najdalej w tej podróży”) and gets two numbers bound at its start and never changed: `practiceFrom`, the character's `farthestReturn` at the start, which is the threshold of practice, and `farthestBefore`, the character's `farthest` at the start.
  Slice 4 put the raising of „Najdalej z powrotem” and the rule of what counts in
  `src/browser/sim/journey-records.ts`; this slice uses it. In the table of `tests/sim/carried-fields-fixture.mjs` the practice
  and the `farthest` of a journey become carried. The quotations of D-546 in the three test files below get its new words
  (Foundation entries, row 7). The slice may be made beside Slices 5, 6, 7, 9 and 10. The test `tests/sim/journey-practice.test.mjs` does not yet cover the end of a journey by the carrying of the saved game state, which the invariant `journey-practice` names: add that case to `tests/sim/carried-journey.test.mjs`, with its line `invariant: journey-practice`, over a journey begun after this change.
- **Change:** `src/browser/sim/closed-outings.ts` · `src/browser/sim/carried-closing.ts` · `src/browser/sim/carried-outings.ts` · `src/browser/sim/carried-save.ts` · `src/browser/sim/reset-scope.ts` · `tests/sim/carried-fields-fixture.mjs` · `tests/sim/carried-journey.test.mjs` · `tests/sim/closed-outings.test.mjs` · `tests/sim/reset-scope.test.mjs` · `tests/sim/carried-versions.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:37-40` To do, item 5 · `.runs/task-cycles/rekordy-i-wprawa/task.md:61-61` To do, item 11 · `.runs/task-cycles/rekordy-i-wprawa/task.md:102-109` Questions to settle, 5 and 6 · `.runs/task-cycles/rekordy-i-wprawa/task.md:182-182` Settlements to record, 5 ·
  `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` ·
  `tests/sim/carried-versions.test.mjs:1-120` the head and its imports · `tests/sim/carried-versions.test.mjs:1430-1560` the documents of versions 50 to 52 ·
  `src/browser/sim/types.ts:940-970` GameJourney · `src/browser/sim/skills.ts:325-373` practiced to paidPractice ·
  `foundations/decisions.md:4130-4180` D-206 · `foundations/decisions.md:709-781` D-213 · `foundations/decisions.md:4571-4590` D-402 · `foundations/decisions.md:4623-4634` D-545 · `foundations/decisions.md:17783-17794` D-1450 · `foundations/decisions.md:17796-17809` D-1451 ·
  Foundation entries, rows 1-2, and Foundation entries, rows 6-8 ·
  `foundations/invariants.md:1438-1446` saved-game-reader · `foundations/invariants.md:1088-1096` save-version · `foundations/invariants.md:1118-1126` death-settled-once
- **Model:** same — the closing is shared by two callers that now differ, over the reader of older documents
- **Risk:** trust boundary — the saved game documents that `src/browser/sim/carried-outings.ts`, `src/browser/sim/carried-closing.ts` and `src/browser/sim/carried-save.ts` read
- **Checks:** the failing tests come first, in `tests/sim/carried-journey.test.mjs` and `tests/sim/closed-outings.test.mjs`: a going journey of the documents of versions
  50, 51 and 52 and of the current one pays and raises both records; one returned, one dead and settled and one dead and not settled do not; a journey whose
  character is lost; practice and a distance that cannot be read; a rank kept because the paid practice reaches its tier; and in
  `tests/sim/reset-scope.test.mjs` a reset of „Mapy” with a going journey, with no practice, no return record and „Najdalej” as it rose. Then `npm run build` and
  `node --test --test-concurrency=2 tests/sim/carried-journey.test.mjs tests/sim/closed-outings.test.mjs tests/sim/reset-scope.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-team.test.mjs`, then
  through the shared queue
  `node --test --test-concurrency=2 tests/sim/carried-fields.test.mjs tests/sim/carried-fields-50.test.mjs tests/sim/carried-fields-51.test.mjs tests/sim/carried-fields-52.test.mjs tests/sim/carried-version-groups.test.mjs tests/sim/carried-outings.test.mjs tests/sim/carried-save.test.mjs tests/sim/carried-trees.test.mjs tests/sim/carried-waiting-loop.test.mjs`;
  `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be the broken quotations of D-200 that Slice 9 repairs. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 3 · Slice 4 · Foundation entries, rows 1-2, and Foundation entries, rows 6-8

### Slice 9 — the purchases during a journey and its „Restart”

- **Goal:** In the simulation the player buys ranks for a character during its whole journey. While a journey of the character goes on, paused or not, `buyBranch` also gives the character of the journey the bought rank, so it acts from the next game minute, and the faults of the rules of the journey are judged again with it. The purchase is open at that character during the whole journey. While a manual map run of any character goes on, neither paused nor ended, purchases stay closed for everybody, the traveller included, as today.
  Taking a rank back gets its own question beside `purchaseOpen`, `takeBackOpen` in `src/browser/sim/skills.ts`: closed while the journey of that character goes on, paused or not, open once it ended, and in every other case the answer of `purchaseOpen`. „Restart” of a journey, and the line that says what it misses, always take the traits and skills the character of the team has at that moment; after every death that is what the character was left with. `Traveller` and the choice between the journey and the team in `restartOf` of `src/browser/sim/journey.ts` go away. The practice gathered on the way gives no points before the return. After the return the skills of the team hold both the
  rank bought on the way and the practice paid, once each. Buying at the characters on a map and in a loop does not change. Slice 2 put the
  records and the threshold in the state and Slice 4 pays the practice of a return. The quotations of D-200 in the two
  test files get its new words (Foundation entries, row 9), and the tests whose behaviour the entry changes are changed on that ground. The
  slice may be made beside Slices 5, 6, 7 and 8. The comment in `src/browser/sim/journey.ts` (near line 265) on „Restart” taking the skills of the journey, and the test names and the comment with the old rule in `tests/sim/journey-beside.test.mjs` (near line 194) and `tests/sim/journey-run.test.mjs` (near lines 192 and 510), are brought to the new rule.
- **Change:** `src/browser/sim/branch-ranks.ts` · `src/browser/sim/skills.ts` · `src/browser/sim/journey.ts` · `tests/sim/journey-purchases.test.mjs` · `tests/sim/journey-beside.test.mjs` · `tests/sim/journey-run.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:63-69` To do, item 13 · `.runs/task-cycles/rekordy-i-wprawa/task.md:71-75` Acceptance criteria · `.runs/task-cycles/rekordy-i-wprawa/task.md:110-115` Questions to settle, 7 · `.runs/task-cycles/rekordy-i-wprawa/task.md:186-186` Settlements to record, 9 ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` ·
  `src/browser/sim/outing.ts` · `tests/sim/journey-fixture.mjs` ·
  `src/browser/sim/fault-marks.ts:61-130` noFaults to faultSearch · `src/browser/sim/fault-marks.ts:290-327` rejudgedFaults and rejudgedAfterBranch · `src/browser/sim/game.ts:783-905` passMinutes ·
  `tests/sim/take-back.test.mjs:60-130` the tests of an open and a closed take-back ·
  `foundations/decisions.md:11341-11363` D-183 · `foundations/decisions.md:11261-11280` D-179 · `foundations/decisions.md:8731-8747` D-194 · `foundations/decisions.md:9056-9070` D-494 ·
  Foundation entries, row 1, and Foundation entries, rows 9-10 ·
  `foundations/invariants.md:215-225` simulation-isolation · `foundations/invariants.md:1618-1626` simulation-import-cycles · `foundations/invariants.md:568-576` minute-span-split
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing test comes first, in `tests/sim/journey-purchases.test.mjs`: a rank bought in a going and in a paused journey acts from
  the next minute of that journey, shown by a number the branch changes; the take-back refused in both and taken after the end; a purchase for a character at the camp beside another's
  journey; the refusals of the points and of a map run that goes on; a rule marked as not to be carried out that loses its mark with the bought rank; „Restart” after a
  return, in the middle and after a death that took everything; the save of a journey with a bought rank loads. Then `npm run build` and
  `node --test --test-concurrency=2 tests/sim/journey-purchases.test.mjs tests/sim/journey-beside.test.mjs tests/sim/journey-run.test.mjs tests/sim/take-back.test.mjs tests/sim/skills.test.mjs`, then
  `node --test --test-concurrency=2 tests/sim/strong-back.test.mjs tests/sim/loop.test.mjs tests/sim/fault-marks-kept.test.mjs tests/sim/journey-practice.test.mjs tests/sim/import-cycles.test.mjs`;
  `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be the broken quotations of D-546 that Slice 8 repairs. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 4 · Foundation entries, row 1, and Foundation entries, rows 9-10

### Slice 10 — the tab „Umiejętności” during a journey

- **Goal:** On the screen Postać „Kup” works at a character on a journey during the whole journey and „Cofnij” is inactive until it ends. In the
  tab „Umiejętności” stands, while the journey goes on, paused or not, „Postać jest w podróży. Kupiony stopień działa od razu, a cofnąć go można dopiero po
  podróży.”; after its end neither this sentence nor the former one stands. The sentence of the tab „Wyposażenie” and those of a map run stay. What Slice 9
  brought: Taking a rank back gets its own question beside `purchaseOpen`, `takeBackOpen` in `src/browser/sim/skills.ts`: closed while the journey of that character goes on, paused or not, open once it ended, and in every other case the answer of `purchaseOpen`. „Kup” asks `purchaseOpen` as before. Slice 9 removed the unused character parameter of `purchaseOpen` and changed the one call of it in `src/browser/view/character-screen.tsx` for that. Where a button with the focus turns inactive by itself, the focus goes to
  the other button of its tile, as the styleguide says. The passage of `guidelines/coding-browser-module.md` about „Kup” and „Cofnij” on the
  screen Postać says the same. The slice walks through its visible change itself, in the real game on a computer (1280 × 720 px) and in the phone layout (360 × 740 px, touch), on a composed game state, with the measures of the skill `loop2-play`: nothing scrolls to the side and no text leaves its place. The walk shows too that a rank bought while the journey goes on acts on it. The slice may be made beside Slice 8, and beside Slices 5, 6 and 7 if they still go on.
- **Change:** `src/browser/view/character-screen.tsx` · `src/browser/view/character-trees.tsx` · `guidelines/coding-browser-module.md` · `tests/view/journey-elsewhere.test.mjs` · `tests/view/journey-skills-tab.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:63-69` To do, item 13 · `.runs/task-cycles/rekordy-i-wprawa/task.md:71-75` Acceptance criteria ·
  `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` ·
  `src/browser/view/character-screen.tsx:277-411` CharacterView · `src/browser/sim/skills.ts:373-390` purchaseOpen and takeBackOpen ·
  `tests/view/character-screen.test.mjs:740-800` the tests of „Kup” beside a map run ·
  `.claude/skills/loop2-play/SKILL.md:31-115` sections Start the game and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:186-362` section Check the phone layout · `.claude/skills/loop2-play/SKILL.md:498-572` section Compose a game state · `.claude/skills/loop2-play/SKILL.md:755-807` section Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:865-881` section End the check ·
  Foundation entries, rows 9-11
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests come first: in the new `tests/view/journey-skills-tab.test.mjs` „Kup” and „Cofnij” in a going, a paused and an ended journey, the purchase through the screen and the sentence;
  in `tests/view/journey-elsewhere.test.mjs` the sentence of the tab. Then `npm run build` and
  `node --test --test-concurrency=2 tests/view/journey-skills-tab.test.mjs tests/view/journey-elsewhere.test.mjs`, and alone `node --test tests/view/character-screen.test.mjs`;
  `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be the broken quotations of D-546 that Slice 8 repairs; the walk. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 9 · Foundation entries, rows 9-11

### Slice 11 — the texts for the next agent and the walk of the whole change

- **Goal:** The skill `loop2-play`, section „Send a character on a journey”, says where the records are seen (the card in Siedziba, the strip „Podróż”, the page of a journey), when a
  journey gives practice (only for what had an effect farther from the camp than „Najdalej z powrotem” stood at its start, paid at the return), how a rank is bought on
  the way, and how a state with records is composed; its copy under `.agents/` is the same file. The styleguide's sections „The screen Siedziba”, „The screen Postać”, „The
  screen Mapy” and „The screen of a map run” hold what the new lines follow and no decision or general rule says, each with its reason: the place of the records on the card, the
  section of the character on the page of a journey and its place in the phone layout, the roles of the two sentences of the practice; the sentence that the switch of the
  characters does not change the strip, wherever it still stands, goes; the length of the styleguide stays within D-931. The sections of the styleguide and the skill `loop2-play` are brought up to date in one slice after the screens. Then the executor walks through the whole change
  in the real game, as a player from the first journey, on a computer and in the phone layout of 360 × 740 px: the acceptance criteria and „To do”, items 6-10 and 13, the requirements
  Slice 7 left included (a journey played from its start on its screen and in the window of its end, and the same words after the page is loaded anew). The cases come from
  those passages. What it finds wrong is not repaired here but named in the report with the slice it belongs to. By then the slices before it have put in the game: the records in the
  state, the practice counted only beyond the threshold and paid at a return, the closing of a journey by a new version and by a reset, the purchases on the way, and
  the lines of four screens. The slice also brings the *Verification* of the new decisions D-1530 to D-1533 of `foundations/decisions.md` up to the tests that the slices wrote, since D-1531 still says that no test checks it, and the same for D-190 on the records of journeys, for D-1013 and D-1470 on the records of the strip and of the page, which `tests/view/journey-strip.test.mjs` and `tests/view/journey-page.test.mjs` check, and for any other *Verification* of an entry of this task that the tests now falsify. The slice may be made beside no other slice.
- **Change:** `.claude/skills/loop2-play/SKILL.md` · `.agents/skills/loop2-play/SKILL.md` · `guidelines/styleguide-browser-view.md` · `foundations/decisions.md`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:23-69` To do · `.runs/task-cycles/rekordy-i-wprawa/task.md:71-75` Acceptance criteria · `.runs/task-cycles/rekordy-i-wprawa/task.md:53-60` To do, items 9-10, left by Slice 7 · `.runs/task-cycles/rekordy-i-wprawa/task.md:188-192` Out of scope ·
  `foundations/decisions.md:6226-6241` D-931 · `foundations/decisions.md:6030-6049` D-396 ·
  Foundation entries, rows 1-3, and Foundation entries, rows 9-16 ·
  `foundations/part_map.md:152-171` the part agent-workflow
- **Model:** cheaper
- **Risk:** none
- **Checks:** `diff .claude/skills/loop2-play/SKILL.md .agents/skills/loop2-play/SKILL.md` prints nothing; through the shared queue
  `npm test -- tests/agent_workflow/test_loop2_play_skill.py`, then `npm test -- tests/quality/test_styleguide_length.py`; `python -B .the-way/instruction-files/check_instructions.py`; `python -B .the-way/elements/common/foundation_check.py`, with no error now, the quotations
  and the test of `journey-practice` included; the walk, with a screenshot of each of the five places in both layouts. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 4 · Slice 5 · Slice 6 · Slice 7 · Slice 8 · Slice 9 · Slice 10

### Slice 12 — the version 57 after the merge of the main branch

- **Goal:** The two other tasks take 55 and 56, so no version 54 may exist; where the main branch leaves a number with no document, the test of the versions is set as the main branch has it. Before this slice the orchestrator merges the main branch, with the versions 55 and 56 of two other tasks, into the task branch; the slice starts from that merge and does not start before both stand there. The version of the save goes up to 57 once, after the main branch with the versions 55 and 56 is merged into the task branch, in the last two slices; until then the branch keeps the number 53 with the new shape. In
  this slice `SAVED_GAME_VERSION` becomes 57. The document of version 56, kept whole as the main branch holds it, stands in the new
  `tests/sim/carried-document-56.mjs`, with its test of the fields in `tests/sim/carried-fields-56.test.mjs` and its place among the documents of
  `tests/sim/carried-versions.test.mjs` and `tests/sim/carried-journey.test.mjs`: its characters get 0 and 0, and its going journey pays all its practice and raises both records. `tests/sim/carried-fields-versions.test.mjs` demands the file of every
  version from 26 to 56; a list of versions with no document that the main branch may bring is left empty or removed where the documents stand, and a version whose document is still missing is named in the
  report. No version is compared in the reader, so the groups of versions stay. The fixture's documents say 57, the new fields of the main branch in them included. The slice also reads the merge: in
  `passMinutes` of `src/browser/sim/game.ts` the farthest tile is counted every minute as the main branch brought it, the practice nearer than the threshold is left out after that, „Najdalej” of the character still rises with the `farthest` of
  the journey, and a blow of a fight on a journey, which the main branch makes real, counts by the tile it was struck on. The slice leaves `tests/sim/saved-game.test.mjs`,
  `tests/sim/saved-game-dish.test.mjs`, `tests/sim/saved-game-fight.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs` and `tests/sim/carried-save.test.mjs`, which name the number, to Slice 13. It may be made beside no other slice.
- **Change:** `src/browser/sim/saved-game.ts` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-document-56.mjs` · `tests/sim/carried-fields-56.test.mjs` · `tests/sim/carried-fields-versions.test.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-journey.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:61-61` To do, item 11 · `.runs/task-cycles/rekordy-i-wprawa/task.md:130-130` Context, the version ·
  `guidelines/coding.md` · `guidelines/testing.md` ·
  `src/browser/sim/saved-game.ts:140-165` SAVED_GAME_VERSION · `src/browser/sim/game.ts:783-905` passMinutes · `tests/sim/carried-document-52.mjs:1-40` the head of a kept document · `tests/sim/carried-fields-52.test.mjs` ·
  `foundations/decisions.md:4130-4180` D-206 ·
  Foundation entries, rows 6 and 7 ·
  `foundations/invariants.md:1088-1096` save-version · `foundations/invariants.md:1438-1446` saved-game-reader
- **Model:** cheaper
- **Risk:** trust boundary — the saved game document that `src/browser/sim/saved-game.ts` reads
- **Checks:** the failing test comes first: `tests/sim/carried-fields-versions.test.mjs` names version 56 once the number is 57. Then `npm run build` and
  `node --test --test-concurrency=2 tests/sim/carried-fields-versions.test.mjs tests/sim/carried-fields-56.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-journey.test.mjs tests/sim/saved-game-records.test.mjs`, then through the shared queue
  `node --test --test-concurrency=2 tests/sim/carried-fields.test.mjs tests/sim/carried-version-groups.test.mjs tests/sim/saved-game-journey.test.mjs tests/sim/journey-practice.test.mjs tests/sim/journey-pace.test.mjs`
  with the test files of the fights and of the signposts on a journey the merge brought, `tests/sim/journey-attacks.test.mjs` and `tests/sim/journey-signposts.test.mjs`; `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, with no error. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 8 · Slice 11 · the merge of the main branch with versions 55 and 56

### Slice 13 — the older tests that name the version of the save

- **Goal:** Every older test that names the current version of the save says 57, which Slice 12 set, and names 56 and the earlier ones as the versions
  refused. Only the number and the sentences about it change; where the merge left a number of another task, it is brought to 57 too. A search of `tests/` and `src/` finds no other line that calls 53, 54, 55 or 56 the current version; a line in a file
  outside *Change* is changed as well and named in the report. The slice may be made beside no other slice.
- **Change:** `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-dish.test.mjs` · `tests/sim/saved-game-fight.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/carried-save.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:61-61` To do, item 11 ·
  `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` ·
  `tests/sim/saved-game.test.mjs:325-365` the versions refused · `tests/sim/saved-game.test.mjs:870-900` another version in place of the current one ·
  `foundations/invariants.md:1088-1096` save-version
- **Model:** cheaper
- **Risk:** none
- **Checks:** `git ls-files -z -- tests src | xargs -0 rg -n "SAVED_GAME_VERSION, 5|version = 5[3-6]|5[3-6]\s+is\s+the\s+current|current\s+version\s+5[3-6]"` prints nothing that calls another number current; `npm run build`, then through the shared queue
  `node --test --test-concurrency=2 tests/sim/saved-game.test.mjs tests/sim/saved-game-dish.test.mjs tests/sim/saved-game-fight.test.mjs tests/sim/saved-game-pieces.test.mjs tests/sim/saved-game-spells.test.mjs tests/sim/carried-save.test.mjs`; `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, with no error. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 12

## Coverage

| What the task requires | Slices or entries |
|---|---|
| To do 1, two records and a new character at 0 and 0 | Slices 2 and 4 · Foundation entries, row 2 |
| To do 2, the zeroing by a death on a journey, a map and a loop | Slice 4 · Foundation entries, row 5 |
| To do 3, the practice beyond the threshold, nothing at a death, „Zakończ” and „Restart”, the next threshold, the discoveries | Slice 4 · Foundation entries, rows 1 and 4 |
| To do 4, a change of the program | Slice 4 · Foundation entries, row 3 |
| To do 5, the new version and the reset | Slice 8 · Foundation entries, rows 6-8 |
| To do 6, the card in Siedziba; none on Postać | Slice 5 · Foundation entries, row 14 |
| To do 7, the strip | Slice 6 · Foundation entries, rows 15 and 16 |
| To do 8, the page of a journey | Slice 6 · Foundation entries, row 16 |
| To do 9, the screen of a journey | Slice 7 · Foundation entries, row 12 |
| To do 10, the window of the end | Slice 7 · Foundation entries, row 13 |
| To do 11, the version 57 and the older saves | Slices 2, 8, 12 and 13 · Foundation entries, rows 6 and 7 |
| To do 12, the skill `loop2-play` | Slice 11 |
| To do 13, the skills on the way | Slices 9 and 10 · Foundation entries, rows 9-11 |
| Acceptance criterion 1, the real game on a computer and a phone | Slice 11, after the walks of Slices 5, 6 and 7 |
| Acceptance criterion 2, a rank bought while the journey goes on | Slice 9 (the test) · Slices 10 and 11 (the game) |
| Acceptance criterion 3, map runs and loops as before | Slice 4 · Slices 7 and 9 · the full run on GitHub |
| Settlements 1 | Slice 5 · Foundation entries, row 14 |
| Settlements 2 | Slice 6 · Foundation entries, rows 15 and 16 |
| Settlements 3 | Slice 7 · Foundation entries, row 12 |
| Settlements 4 | Slice 7 · Foundation entries, row 13 |
| Settlements 5 | Slice 8 · Foundation entries, row 8 |
| Settlements 6 | Slices 2 and 4 · Foundation entries, row 2 |
| Settlements 7 | Slice 6 · Foundation entries, row 16 |
| Settlements 8 | Slice 5 · Foundation entries, row 14 |
| Settlements 9 | Slices 9 and 10 · Foundation entries, rows 9-11 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| `Character` in `src/browser/sim/types.ts` gets two whole numbers, `farthest` („Najdalej”) and `farthestReturn` („Najdalej z powrotem”), both 0 at creation. `GameJourney` keeps its `farthest` („Najdalej w tej podróży”) and gets two numbers bound at its start and never changed: `practiceFrom`, the character's `farthestReturn` at the start, which is the threshold of practice, and `farthestBefore`, the character's `farthest` at the start. | the records in one nested object; the window of the end comparing with the character's present records — those are raised already when it opens; a flag „new record” saved with the journey — a second account of what two numbers give | the names and the two saved numbers change in `src/browser/sim/types.ts`, the strict load, the reader and the fixtures before the merge; after it, one more version of the save |
| „Najdalej” rises in `advanceJourney`, with the journey's own `farthest`, at the end of each span of minutes, so after every call the character's `farthest` is not below the `farthest` of its journey. | raising it at the end of the journey — the settlement says it rises at once, and „Zakończ” would need a second place that raises it | one line of `src/browser/sim/journey.ts` and the check of the strict load that rests on it |
| The strict load checks only what every game state the rules make keeps: each of the four numbers is a whole number from 0 up to the largest safe one; `farthestReturn` is not above `farthest`; `practiceFrom` is not above `farthestBefore`; and the character of the journey, which the team holds, has a `farthest` neither below `farthestBefore` nor below the `farthest` of the journey. It does not compare `practiceFrom` with the character's present `farthestReturn`, which a death may have set to 0, nor the practice of the journey with the distance. | no check of one number against another — a damaged record would load and stay wrong for good; a check of the practice against the way — nothing saved says where it was gathered | a refused save of a real game is carried by the reader with its journey closed, so a check too strict costs the player a journey; a check removed later costs nothing |
| The practice of a minute enters the journey only when the tile the character stands on at the end of that minute's effects is farther from the camp than `practiceFrom`; otherwise `practice` stays as it stood before the minute. So the saved `practice` of a journey always equals what a return pays, on the screen and in the window too. The rule stands in the new file `src/browser/sim/journey-records.ts`, and `passMinutes` of `src/browser/sim/game.ts` calls it for a journey once a minute, after the minute is finished and before the next one begins; it reads the tile the character stood on when the effect came, since an activity that moves it gives no practice. | a threshold passed down to every place that adds practice (`practiced` in `src/browser/sim/run.ts`, the fights) — some ten places, each new kind of action one more; a second list of uncounted practice — two alike lists in the save, which the task left out | the call moves; the tests of the rule stay |
| The revealing events of lighting and kindling read the effect itself, the fire that burns after the minute and did not before, and no longer the growth of the practice; `practised` of `src/browser/sim/revealing-events.ts` goes away. | leaving it, since the practice is dropped only after the discovery is read — the task says that after it no discovery is known by the growth of practice, and the next change of the order would lose discoveries in silence | three cases of one function |
| A going journey of any carried document is closed as a return: its character's „Najdalej” rises to the distance the journey reached, its „Najdalej z powrotem” likewise, and the practice the document holds at the journey is paid whole. No version is compared: a document from before this change holds the practice of every tile, the camp tile included, and that is the one exception the task names. A record the document does not hold reads as 0, and a value that cannot be read as 0 too; a `farthestReturn` above `farthest` raises `farthest` to it, so that the strict load admits the carried game. | a comparison with version 56 and a practice counted again for older journeys — the older document does not say where the practice was gathered; a safe return without practice for older journeys — cheaper, allowed by the answer to question 6, and not taken by the task | the closing of a journey in two files and its tests |
| `closedOutings` of `src/browser/sim/closed-outings.ts`, which the carrying and the reset share, is told by its caller which of the two closes the journey: the carrying pays the practice and raises „Najdalej z powrotem”, the reset does neither. „Najdalej” needs nothing at a reset, since it rose during the journey. | the carrying paying after the shared closing, in `src/browser/sim/carried-closing.ts` — the order of a death not settled and of the emptied trees would be kept in two places | one parameter and its two callers |
| While a journey of the character goes on, paused or not, `buyBranch` also gives the character of the journey the bought rank, so it acts from the next game minute, and the faults of the rules of the journey are judged again with it. The purchase is open at that character during the whole journey. While a manual map run of any character goes on, neither paused nor ended, purchases stay closed for everybody, the traveller included, as today. | the minute of the journey reading the skills from the team in place of its own copy — the journey holds its character whole, as a map run does, and a death or the carrying reads that copy; opening purchases at the traveller beside a going map run too — the task leaves buying at the characters on maps as it is, and the two clocks do not go at the same time on one screen | one condition in `purchaseOpen` of `src/browser/sim/skills.ts` |
| Taking a rank back gets its own question beside `purchaseOpen`, `takeBackOpen` in `src/browser/sim/skills.ts`: closed while the journey of that character goes on, paused or not, open once it ended, and in every other case the answer of `purchaseOpen`. | one question for both buttons — „Kup” works during the whole journey and „Cofnij” does not | one function and the two places that ask it |
| „Restart” of a journey, and the line that says what it misses, always take the traits and skills the character of the team has at that moment; after every death that is what the character was left with. `Traveller` and the choice between the journey and the team in `restartOf` of `src/browser/sim/journey.ts` go away. | the skills of the journey with the ranks bought on the way added — the practice a return paid would be missing | one function of `src/browser/sim/journey.ts` |
| The character whose records the strip shows is the one picked in the switch; with „Cała drużyna” picked, or with no switch, the one with the largest „Najdalej”, and of equal ones the first in the order of the team. A pure function of `src/browser/view/journey-strip.tsx` finds it from the team and the picked character, and `src/browser/view/maps-screen.tsx` hands it both. | the largest record kept in the game state — a team record is out of the task's scope | one function of the view |
| The version of the save goes up to 57 once, after the main branch with the versions 55 and 56 is merged into the task branch, in the last two slices; until then the branch keeps the number 53 with the new shape. | 57 set with the new shape — the tests of the versions would miss the documents of 53 to 56 until the merge, and some ten lines that name the number would be changed here and again at the merge, in the very lines both other tasks change | between the slices a save made by the branch under number 53 is refused by main and the reverse, which only a local game of an executor meets; the merge request holds the shape and the number together |
| The new shape is made in two slices: the code with its own test of whole games made by the game, then the kept documents and the older tests that read them. | one slice — about 400 000 characters over the code, `tests/sim/saved-game-fixture.mjs` and the guidelines, over the limit; a slice for the numbers of the character and one for those of the journey — both over or at the limit, each with the fixture read whole | between the two slices the tests that read the fixture fail |
| All entries of the foundation are written in the first slice, before the code. | each with its code — every slice would change `foundations/decisions.md`, so none could be made beside another | a sentence found wrong by the code is corrected in the slice that finds it, one such slice at a time |
| The sections of the styleguide and the skill `loop2-play` are brought up to date in one slice after the screens. | in the slice of each screen — the four slices of screens would all change `guidelines/styleguide-browser-view.md` and could not be made side by side | between the slices the styleguide says nothing of the new lines |
| The tests of the card in Siedziba stand in a new file, `tests/view/journey-records-card.test.mjs`, and those of the line of the journey's practice in `tests/view/journey-practice-line.test.mjs`. | adding to `tests/view/headquarters-screen.test.mjs` and `tests/view/world-area.test.mjs` — the first alone has 151 000 characters, over what the slice may read | two more small files |
