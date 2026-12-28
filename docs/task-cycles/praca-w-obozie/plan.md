# Plan — praca w obozie

- Task: .runs/task-cycles/praca-w-obozie/task.md
- Spec: none
- Base: 0fb06f6e

Rules for every slice, on this computer: at least 5 GB of memory free before any test run or build; tests in 6 processes only with at least 10 GB free, otherwise 2; `tests/quality`, `npm ci` and larger batches only in the background through `python .runs/heavy/heavy.py -- <command>`, waited for with a loop that checks for the result; never the full gate; Stryker at most 25 mutants at once; one headless browser at a time with at least 6 GB free.

## Foundation entries

One agent of its own writes every entry of the table with `make-change`, before slice 1. Numbers: decisions from D-1002 on, the next free on the base; the orchestrator renumbers after the kiln task merges.

| # | Entry | Kind | From | What depends on it |
| --- | --- | --- | --- | --- |
| 1 | (new) How fast does time pass at the camp? | decision | *Decisions in play* | Slices 7, 8 |
| 2 | (new) Does work at the camp pay practice? | decision | *Decisions in play* | Slice 6 |
| 3 | (new) What does a character at the camp do, and what stops its work? — without "and the stores" and "dressing a carcass and cooking" | decision | *Decisions in play* · Settlements 3, 5, 9 | Slices 5, 6, 7 |
| 4 | (new) In what state of body does a character enter a map run? — the first sentence | decision | *Decisions in play* | Slice 9 |
| 5 | (new) When does the player learn a recipe of a dish? — only "Work at the camp discovers nothing." | decision | *Decisions in play* | Slice 6 |
| 6 | (new) How long does fuel burn in the campfire of the camp, and when does nature energy come back there? | decision | Settlements 1, 8 | Slices 4, 5, 6, 7 |
| 7 | (new) What may work at the camp take from the chest? | decision | Settlement 4 | Slices 3, 5, 6 |
| 8 | D-22, a changed first sentence and one sentence on the camp seed | decision | *Decisions in play* | Slices 2, 6 |
| 9 | simulation-randomness, held by `tests/sim/simulation-randomness.test.mjs` | invariant | *Decisions in play* | Slices 2, 6, 8 |
| 10 | D-240, "and at the campfire of the camp" | decision | *Decisions in play* | Slice 8 |
| 11 | D-240, a long catch-up shows „Przeliczam zdarzenia” | decision | Settlement 10 | Slice 11 |
| 12 | D-242, the clock runs with no character in an earning loop | decision | *Decisions in play* | Slices 8, 10 |
| 13 | catch-up-state without "the stores", held by `tests/sim/catch-up.test.mjs`, and by `tests/sim/camp-together.test.mjs` from slice 8 on | invariant | *Decisions in play* | Slices 8, 9 |
| 14 | D-560, the flint of the camp from the chest, feeding open to every character | decision | *Decisions in play* · Settlement 2 | Slices 5, 6 |
| 15 | D-503, „Zostaw co najmniej” in the details of an item of the chest | decision | *Decisions in play* | Slice 15 |
| 16 | loop clock, counts the minutes of the camp too | glossary | code of slice 8 | Slice 8 |
| 17 | D-447, the card says what the character at the camp does or why its work stops | decision | *Decisions in play* · Settlement 6 | Slice 12 |
| 18 | D-166 and D-446, the sentence that nobody works at the camp yet goes | decision | "To do" 2 | Slice 13 |
| 19 | D-246, the line of the camp in the report and the sentence above the tabs | decision | *Decisions in play* · Settlement 7 | Slice 14 |
| 20 | D-207, a save every 5 minutes of the work at the camp | decision | *Decisions in play* | Slice 10 |

D-63, D-68, D-69, D-206, D-562 and the nature energy threshold of 60 stay as they are. The glossary term "at the camp" stays: its new condition is not true yet.

**Notes for the agent of the entries.** It reads, beside the methods of its elements, `guidelines/testing.md` and `.runs/task-cycles/praca-w-obozie/task.md:191-242`, Decisions in play and Settlements to record.

- Wordings that *Decisions in play* gives are taken word for word, cut to the part the table names. New decisions stand in the section „Earning loop and time away”, except Foundation entries, row 4, in „Team, body, death and resurrection”, and Foundation entries, row 5, in „Discovery and the Understanding”.
- What the entries say beyond those wordings:
  - Foundation entries, row 3: a character with a camp program eats by its rule, one with none eats by itself; ingredients leave the chest only when the making ends, and a making starts only where its result fits in the chest; neither hunger nor an extinguished fire breaks off an action under way, the character only starts no next one.
  - Foundation entries, row 6: fuel in the campfire of the camp burns 12 times longer than on a map, so that one mage keeps one character together with the fire; nature energy comes back at the camp as on a map, from 60 satiety, and its lack is named as the reason of a stop.
  - Foundation entries, row 7: the camp takes from the chest with no reserve until the player sets „zostaw co najmniej N”, which binds the camp alone.
  - Foundation entries, row 10: the sentence reads "finds in the chest and at the campfire of the camp".
  - Foundation entries, row 11: a catch-up that takes longer than half a second shows „Przeliczam zdarzenia”, which then stands at least half a second.
  - Foundation entries, row 12: the clock runs also while no character is in an earning loop.
  - Foundation entries, row 14: at the camp the flint is one of the chest, and every character may feed the campfire there, the practice going to one that has the skill „Wytwarzanie ogniska”.
  - Foundation entries, row 15: the details of an item of the chest hold „Zostaw co najmniej”, one number for the kind, pieces included, which binds the camp alone.
  - Foundation entries, row 17: at the camp the line of the screen Postać and of the card on Siedziba says after „W obozie” what the character does, or why its work stops, and „W obozie” alone where it does neither; a character in a map run or an earning loop still shows no current action.
  - Foundation entries, row 18: above the editor of a camp program and under „Program w obozie” stands no sentence.
  - Foundation entries, row 19: one line of the camp for each character with a camp program that spent at least a minute at the camp in the absence, with what it made, its practice and how long and why its work stood, with no „Odbierz”, under the line of its earning loop; a further return before „Zamknij” adds to it, and the work of the open game does not enter it. The sentence above the tabs counts only the lines of earning loops, and with lines of the camp alone reads „Obóz pracował bez ciebie.”, or „Praca w obozie stała.” where the work of each stood the whole time.
  - Foundation entries, row 20: the open game also saves every 5 real minutes where the work at the camp changed the game state.
- Sentences of D-207, D-242, D-503 and D-560 that tests quote stay word for word; new sentences are added beside them.
- This agent, not a slice, updates every line `decision:` of an existing test that quotes a sentence it changes, in the same commit as the entry, so that the foundation check runs with no switch at each later slice. It finds them by the old words, changes comment lines alone and no assertion. The places on the base:
  - D-22: `tests/sim/encounters.test.mjs`, `gather.test.mjs`, `layout.test.mjs`, `random.test.mjs`, `saved-game-pieces.test.mjs`, `simulation-randomness.test.mjs`, whose head comment also repeats the invariant;
  - D-240: three lines in `tests/sim/catch-up.test.mjs`;
  - D-447: `tests/view/character-screen.test.mjs`, `headquarters-screen.test.mjs`;
  - D-246: `tests/view/away-report.test.mjs`, `headquarters-screen.test.mjs`, `page-headquarters-report.test.mjs`;
  - D-166 and D-446: `tests/view/camp-programs.test.mjs`. The line that quotes the sentence of D-166 that goes is removed; the line of D-446 loses its second sentence. The two cases still assert the old sentence on the screen, which stands until slice 13 removes it and changes them.
- A new or changed sentence that no test holds yet is named in *Verification* as unchecked, with a pair of examples kept only until a test of this change holds it. Slices 2 to 15 add the lines `decision:` with their tests and name in their reports each part held since.
- The return step, not this agent and no slice, takes those parts and pairs out, and corrects *Verification* of D-991, which says that no test checks work by the camp program, and of D-992, as far as tests of slices 5 to 8 hold them.
- Checks: `python -B .the-way/elements/common/foundation_check.py` with no switch, since tests that stand cite both invariants; `npm test -- tests/sim/simulation-randomness.test.mjs`; `git ls-files -z -- ':!.the-way' | xargs -0 rg -U 'Every\s+random\s+draw\s+of\s+the\s+simulation'` finds nothing, and the same with `'do\s+not\s+work\s+at\s+the\s+camp\s+yet'` finds only the comments under `src/`, which slice 13 removes.

## Slices

### Slice 1 — Version 35 of the saved game is frozen as a carried document, and a map that is no text marks the list unreadable

- **Goal:** Tests only, no product code; every test passes at the end. (a) `carried-document-35.mjs` holds `DOCUMENT_OF_35`, today's `DOCUMENT` of `saved-game-fixture.mjs` written out whole, in the pattern of `carried-document-34.mjs`; it never changes again. `carried-fields-35.test.mjs` follows `carried-fields-34.test.mjs`. The version itself is raised to 36 by slice 2, and slice 3 tests what stays of the document of version 35. (b) A case in `carried-save.test.mjs`: a document whose list of opened maps holds an entry that is no text is carried with its readable maps kept and the report naming the part of the maps as unreadable. Today the mutant `read = true` in `openedMaps` of `carried-save.ts` (line 647) survives; the case has to kill it.
- **Change:** `tests/sim/carried-document-35.mjs` · `tests/sim/carried-fields-35.test.mjs` · `tests/sim/carried-save.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-document-34.mjs:1-30` head of the file · `tests/sim/carried-fields-34.test.mjs` · `tests/sim/carried-fields-fixture.mjs` · `src/browser/sim/carried-save.ts:630-661` openedMaps
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/carried-fields-35.test.mjs`, `npm test -- tests/sim/carried-save.test.mjs`; the mutant `read = true` made by hand turns the new case red, then is taken back.
- **Depends on:** none

### Slice 2 — The game state holds the camp, and the saved game is version 36

- **Goal:** The state of the camp stands in the saved game; nothing changes it yet. In `types.ts`, `GameState.camp: Camp`:
  - `Camp = { campfireMinutes: number; leaveAtLeast: Partial<Record<ItemId, number>>; characters: Record<CharacterId, CampCharacter>; report: CampReportLine[] }`. `campfireMinutes` 0 is an extinguished campfire; an item with no entry of `leaveAtLeast` leaves 0.
  - `CampCharacter = { satiety: number; natureEnergy: number; seed: number; pieceRandom: number; flintRandom: number; current: { action: Action; minutes: number; minutesLeft: number } | null; stop: CampStop | null }`. While its character is on a map the entry keeps the values the character left the camp with.
  - `CampStop` = `{ kind: "hunger"; cause: "noRule" | "noFood" | "other" }`, `{ kind: "fire"; noEnergy: boolean }`, `{ kind: "leave"; item: ItemId }`, `{ kind: "full" }` or `{ kind: "missing"; item: ItemId }`.
  - `CampReportLine = { characterId; minutes: number; made: Partial<Record<ItemId, number>>; practice: Practice; stops: { stop: CampStop; minutes: number }[] }`, at most one line for a character.

  New `camp-state.ts`: `newCamp()` (extinguished campfire, nothing left, no entry, no line) and `campCharacterOf(state, characterId)`, which gives the entry or, where there is none, a fresh one: full satiety and nature energy from `startingBody` and `startingNatureEnergy`, no action, no stop, `seed` = `mixSeed(characterId, state.madeAtMs)`, the two generators by `streamState(seed, "piece")` and `streamState(seed, "sparing")`. So a new character and an older save need no entry written. `newGame` takes `camp: newCamp()`.

  Version: `SAVED_GAME_VERSION` 36. The strict load reads every key; refuses a character key not of the team, a satiety or energy outside 0 to its cap, a count or minute that is no whole number from 0, `minutesLeft` above `minutes` or below 1, an action outside the closed list of a camp program, an item unknown to the data, a second line of one character, a line of 0 minutes, stops that sum above the line's minutes, a `leaveAtLeast` of 0 or above the chest's capacity. Check the action with the checks the load of a camp program already uses, not a second list.

  Reader of older and damaged saves: it carries `campfireMinutes`, `leaveAtLeast` for items the data hold, and `satiety` and `natureEnergy` of each carried character; each value not readable becomes the fresh one and is named as no loss. The seed, the generators, the action, the stop and the report are listed as skipped, each with its reason. A save of version 35 or older so gets an extinguished campfire and full characters; its camp programs stay, as today, and no time before the carrying counts.

  After this slice these assert version 35 and fail until slice 3: `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs`; `tests/sim/reset-scope.test.mjs` may fail on the new field until slice 3 too.

  Foundation entries, rows 8-9: these entries stand in the foundation already, written before slice 1. The cases of `saved-game-camp.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/camp-state.ts` · `src/browser/sim/game.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/carried-save.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-fields-fixture.mjs` · `tests/sim/saved-game-camp.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `.runs/task-cycles/praca-w-obozie/task.md:56-56` To do 14 · `foundations/decisions.md:4088-4135` D-206 · `foundations/invariants.md:1078-1086` save-version · `foundations/invariants.md:1428-1436` saved-game-reader · `src/browser/sim/random.ts` · `src/browser/sim/body.ts:28-42` startingBody · `tests/sim/saved-game-fixture.mjs:60-72` head of DOCUMENT · `tests/sim/saved-game-fixture.mjs:310-330` assignments of DOCUMENT · `tests/sim/saved-game-fixture.mjs:1870-1955` report of DOCUMENT and head of HEADQUARTERS · `tests/sim/saved-game-fixture.mjs:2330-2350` end of HEADQUARTERS · Foundation entries, rows 8-9
- **Model:** same — the strict load of an untrusted document and the reader of older saves have to agree on every field
- **Risk:** trust boundary — `saved-game.ts` and `carried-save.ts` read the document the server hands back
- **Checks:** first a failing `npm test -- tests/sim/saved-game-camp.test.mjs` with a full camp loading as it stands and one refusal for each rule above, keys `__proto__` and inherited names included; then `npm test -- ` on `tests/sim/saved-game.test.mjs`, `tests/sim/carried-fields.test.mjs`, `tests/sim/carried-fields-35.test.mjs`, `tests/sim/carried-fields-versions.test.mjs`, `tests/sim/carried-save.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`.
- **Depends on:** Slice 1

### Slice 3 — What stays of a save of version 35, what a reset does to the camp, and the act „zostaw co najmniej N”

- **Goal:** (a) `carried-versions.test.mjs` carries `DOCUMENT_OF_35` (made by slice 1): the strict load refuses it as of another version, the camp programs of its characters stay, the campfire of the camp is extinguished, every character reads full satiety and nature energy. The tests that name version 35 as current name 36, `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs`, red since slice 2; `saved-game.test.mjs` gets 34 and 35 in its lists of other versions. (b) Reset: a reset of „Skrzynka” empties `camp.leaveAtLeast`; a reset of „Postacie” empties `camp.characters` and `camp.report`; a reset of „Mapy”, which empties the report on loops, empties `camp.report` too; the campfire burns on through every reset of a part. A reset changes a character's satiety in no other way here. (c) New `chest-leave.ts`: `setLeaveAtLeast(state, item, count)`, the player's act: a whole number from 0 to the chest's capacity, for every kind of item, one number for the kind, pieces kept one by one included; 0 takes the entry away; another number, an unknown item or the number that stands gives back the very state. Expeditions do not read it.

  Foundation entries, row 7: these entries stand in the foundation already, written before slice 1. The cases of `chest-leave.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/sim/reset-scope.ts` · `src/browser/sim/chest-leave.ts` · `tests/sim/chest-leave.test.mjs` · `tests/sim/reset-scope.test.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/saved-game.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `.runs/task-cycles/praca-w-obozie/task.md:53-53` To do 11 · `.runs/task-cycles/praca-w-obozie/task.md:56-56` To do 14 · `src/browser/sim/types.ts:752-890` Character, Team, GameState · `src/browser/sim/chest-discard.ts` · `tests/sim/saved-game.test.mjs:280-320` the current version · `tests/sim/saved-game.test.mjs:764-930` other versions · Foundation entries, row 7
- **Model:** same — three concerns over eight files, the carrying of an untrusted document among them, and a reset that misses a field passes with no error
- **Risk:** none
- **Checks:** failing cases of the reset and of the act first; `npm test -- ` on each of the seven test files above; `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`.
- **Depends on:** Slice 2

### Slice 4 — The numbers of the camp stand in the data

- **Goal:** New `data/camp.ts` with `CAMP`, each number with its meaning in a comment: `fuelFactor` 12 (fuel burns 12 times longer than on a map: a stick 4 hours, firewood 8 hours; the minutes a branch adds grow the same way), `lightMinutes` 480 (a lighting gives 8 hours). The threshold of hunger is not written again: it is `BALANCE.body.starvingBelow`, 30. In `CAMP_ACTIONS` „Zasil” gets a description for the camp program: „Dokłada opał do ogniska w obozie. Czas palenia nie ma górnej granicy, więc reguła „Zawsze → Zasil” włoży w ognisko cały opał, którego nie zostawisz w skrzynce.” A test holds that text at the camp and the map's own description on a map, and the numbers worked out for the two fuels.

  Foundation entries, row 6: these entries stand in the foundation already, written before slice 1. The cases of `camp-data.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/sim/data/camp.ts` · `src/browser/sim/data/camp-programs.ts` · `tests/sim/camp-data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.runs/task-cycles/praca-w-obozie/task.md:31-34` To do 4 · `src/browser/sim/data/balance.ts` · `src/browser/sim/data/campfire.ts` · `src/browser/sim/camp-programs.ts` · `src/browser/sim/data/actions.ts:360-380` feedCampfire · Foundation entries, row 6
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/camp-data.test.mjs`, `npm test -- tests/sim/camp-programs.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`.
- **Depends on:** none

### Slice 5 — A character at the camp picks its next action or the reason why its work stops

- **Goal:** New `camp-pick.ts`, pure, changing nothing given; `program.ts` stays untouched, as it stands at the limit of its size. It reads the state types of slice 2 (`CampCharacter`, `CampStop` in `types.ts`), and `CAMP` of `data/camp.ts` from slice 4.
  - `campProgramFor(state, character)`: the character's assigned camp program cut to its repertoire as `programOf` cuts it, except that „Zasil” stays for every character whatever its archetype; null with none assigned.
  - `campPick(...)` over the chest, its pieces, `campfireMinutes`, `leaveAtLeast`, the character, its `CampCharacter` and that program gives `{ action, minutes }` to start, or a `CampStop`, or neither.

  Rules in order, first that holds and can start. Conditions through `joinedConditionHolds` over a view whose backpack is the chest's counts (all pieces, the left ones included), whose one campfire is that of the camp and whose body has the camp's satiety; gone parts never hold. Do not use `judgeProgram` or `chooseActivity`: they build texts and cost too much time here.
  - Taking `count` of an item is possible only while the chest keeps `leaveAtLeast` of it; too few in the chest is `missing`, enough but for the setting is `leave`. A flint counts as a piece: from the last N not even one use is taken.
  - „Zjedz”: one piece. „Zapal — ognisko” and „Skrzesaj — ognisko”: only at an extinguished campfire, sticks by `campfireLightCount` or `flintLightCount`, nature energy by `natureEnergyCost`, for „Skrzesaj” a flint in the chest. While the fire burns the rule is passed over and is no stop. „Zasil”: only at a burning campfire, as on a map; one piece. „Wytwórz”: satiety from 30 up, a burning fire, every ingredient, and room in the chest for the result once the ingredients are taken off.
  - Below 30 satiety only eating, lighting and feeding start; at an extinguished fire only lighting and eating.
  - Minutes by `actionMinutes` with the skills, and the tools as the chest and the character's gear give them.

  Reason, where nothing starts: only where at least one rule held and was refused for something other than the fire already burning; otherwise neither, and that is no stop. Below 30 satiety it is always `hunger`: `noRule` where the program has no „Zjedz” at all, `noFood` where the chest holds nothing that a „Zjedz” of the program names and the setting lets go, otherwise `other`. Else the first of fire, `leave`, `full`, `missing`. Lighting refused for any lack, feeding and making at an extinguished fire all give `fire`, with `noEnergy` where a lighting that held lacks only nature energy. Hunger stands before „zostaw co najmniej”, so berries left in the chest give hunger.

  With no program the character eats by itself below 30 satiety: of the foods the setting lets go, the most numerous in the chest, at a tie the first in the order of the item data; with none, `hunger` with `noFood`; from 30 up neither.

  Also `campPickReads(program, character)`: every number the pick compares satiety, nature energy and the burning time with: those of the conditions in both directions and inside lists, 30, the price of each lighting, 1 minute of fire. Slice 7 uses it to pick again only after a change.

  Foundation entries, row 3 · Foundation entries, rows 6-7 · Foundation entries, row 14: these entries stand in the foundation already, written before slice 1. The cases of `camp-pick.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/sim/camp-pick.ts` · `tests/sim/camp-pick.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.runs/task-cycles/praca-w-obozie/task.md:28-40` To do 2 to 6 · `.runs/task-cycles/praca-w-obozie/task.md:53-53` To do 11 · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-report.md:66-90` Recommendation · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-sketch.mjs:85-232` refusal, picked, started · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-sketch.mjs:479-505` thresholds · `foundations/decisions.md:7350-7395` D-63 · `foundations/decisions.md:7497-7510` D-69 · `foundations/decisions.md:7616-7631` D-560 · `foundations/decisions.md:9934-9949` D-992 · `src/browser/sim/program.ts:80-460` RunView, prices, conditions · `src/browser/sim/understanding.ts:225-410` repertoire · `src/browser/sim/game.ts:130-158` programOf · `src/browser/sim/skills.ts` · `src/browser/sim/trip.ts:14-42` counts and room · `src/browser/sim/gone-parts.ts` · `src/browser/sim/tools.ts` · `src/browser/sim/types.ts:752-890` Character, Team, GameState · `tests/sim/understanding-fixture.mjs` · `tests/sim/program-fixture.mjs` · Foundation entries, row 3 · Foundation entries, rows 6-7 · Foundation entries, row 14
- **Model:** same — the order of reasons and the reads of the pick decide what every later slice shows and skips
- **Risk:** none
- **Checks:** failing tests first, one case for each line above, the pairs of reasons included; `npm test -- tests/sim/camp-pick.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`; mutation test of `camp-pick.ts` in parts of at most 25 mutants.
- **Depends on:** Slice 2 · Slice 4

### Slice 6 — An action at the camp ends in effect, or in nothing

- **Goal:** New `camp-landing.ts`: `campLanded(...)` takes the shared things of the camp (chest, chest pieces, `campfireMinutes`, `leaveAtLeast`), the character and its `CampCharacter` with an action at its end, and gives them after it, with what was made, the practice, and the reason where the action ended in nothing. Everything is checked again now and taken only now, by the same functions as the start (`camp-pick.ts` of slice 5; export from there what both use).
  - „Zjedz”: the piece goes, satiety rises by the food and the branches as on a map; no warm meal at the camp.
  - Lighting: sticks go, nature energy or one use of the flint is paid, `campfireMinutes` becomes `CAMP.lightMinutes`. The flint is the first in the chest; the chance to spare its use is drawn from `flintRandom`; a flint at its last use leaves the chest.
  - Lighting a fire that somebody lit meanwhile ends in nothing: no stick, no use of a flint, no draw, no energy, no practice, and no reason, so it is no stop.
  - „Zasil”: `campfireMinutes` grows by `CAMP.fuelFactor` times the fuel's minutes with its branch, with no ceiling, also at a fire that went out during the feeding.
  - „Wytwórz”: ingredients missing now give nothing with `missing` or `leave`; no room gives nothing with `full`, and the ingredients stay. Otherwise the ingredients go, the thing comes, a kind kept piece by piece with numbers drawn from `pieceRandom` as on a map. Hunger or an extinguished fire at the end does not spoil it.
  - An action that ended in effect adds its practice to the character's skills at once, to the skill the character has; the Understanding does not change.
  - The chest object is replaced only where its content changed: slice 7 compares the object.

  Foundation entries, rows 2-3 · Foundation entries, rows 5-9 · Foundation entries, row 14: these entries stand in the foundation already, written before slice 1. The cases of `camp-landing.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/sim/camp-landing.ts` · `src/browser/sim/camp-pick.ts` · `tests/sim/camp-landing.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.runs/task-cycles/praca-w-obozie/task.md:29-41` To do 3 to 7 · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-sketch.mjs:233-341` flintWorn, landed · `foundations/decisions.md:7350-7395` D-63 · `foundations/decisions.md:7497-7510` D-69 · `foundations/decisions.md:7616-7631` D-560 · `foundations/decisions.md:8805-8828` D-562 · `foundations/decisions.md:8350-8371` D-193 · `src/browser/sim/landing.ts:60-102` toolUsed, flintUsed · `src/browser/sim/landing.ts:380-402` finishUse · `src/browser/sim/pieces.ts` · `src/browser/sim/body.ts:15-72` nature energy and eating · `src/browser/sim/skills.ts` · `src/browser/sim/trip.ts:14-42` counts and room · `src/browser/sim/random.ts` · `src/browser/sim/types.ts:752-890` Character, Team, GameState · Foundation entries, rows 2-3 · Foundation entries, rows 5-9 · Foundation entries, row 14
- **Model:** same — many small rules of what is taken and when, each visible to the player as a lost thing
- **Risk:** none
- **Checks:** failing tests first, one case for each line above, the losing lighter held by comparing chest, pieces, energy and generator whole; `npm test -- tests/sim/camp-landing.test.mjs`, `npm test -- tests/sim/camp-pick.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`; mutation test of `camp-landing.ts` in parts of at most 25 mutants.
- **Depends on:** Slice 5

### Slice 7 — One game minute of the camp, and the counts of its report

- **Goal:** New `camp-minutes.ts`, not yet called by the game (slice 8 joins it with the loops). It works on a working copy private to one pass, whose values are still replaced whole, so no state given is ever changed. `campFrame(state)` opens it, `campFrameState(frame)` closes it, `campMinuteStarts(frame)` burns one minute of the campfire, not below 0, and `campCharacterMinute(frame, index, counted)` passes one minute of one character, in this order: satiety falls by the map's rate, not below 0; nature energy rises at the map's rate from 60 satiety up, only for an archetype that has it; an action under way loses a minute and at 0 lands through `campLanded` (slice 6); a character with none picks through `campPick` (slice 5). So an action started in one minute lands its whole length later, and one under way goes on whatever hunger or fire.
  - A character that stands picks again only where something its last pick read changed: the chest object or the list of its pieces, or the side of a number of `campPickReads` on which its satiety, its energy or the fire lies. The first minute of a pass always picks, so passes of one minute each are the plain minute-by-minute form.
  - Only `counted` minutes, those of a catch-up, of a character with an assigned camp program enter its line of `camp.report`: the minute itself, what was made, the practice of every action, and the minute of a stop under its reason. Equal reasons add up. An action that ended in nothing with a reason adds its own length to that reason, at most the minutes of the line not counted as a stop yet. Standing with neither action nor reason is no stop.
  - `body.ts` gets the fall of satiety and its rounding as one exported function that `bodyMinute` uses as well; a map run must not change. Satiety and energy are stepped each minute, never multiplied over a span.

  Foundation entries, row 1 · Foundation entries, row 3 · Foundation entries, row 6: these entries stand in the foundation already, written before slice 1. The cases of `camp-minutes.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/sim/camp-minutes.ts` · `src/browser/sim/body.ts` · `tests/sim/camp-minutes.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.runs/task-cycles/praca-w-obozie/task.md:29-41` To do 3 to 7 · `.runs/task-cycles/praca-w-obozie/task.md:49-52` To do 10 · `.runs/task-cycles/praca-w-obozie/task.md:55-55` To do 13 · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-report.md:52-90` What costs, Recommendation · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-sketch.mjs:60-84` livedFor · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-sketch.mjs:342-437` frames, passMinutes · `foundations/decisions.md:8350-8371` D-193 · `foundations/invariants.md:176-185` simulation-randomness · `src/browser/sim/types.ts:752-890` Character, Team, GameState · `src/browser/sim/skills.ts` · `src/browser/sim/data/balance.ts` · Foundation entries, row 1 · Foundation entries, row 3 · Foundation entries, row 6
- **Model:** strongest — a read left out of the comparison gives another game than the open one, with no error
- **Risk:** none
- **Checks:** failing tests first; `npm test -- tests/sim/camp-minutes.test.mjs`, `npm test -- tests/sim/body.test.mjs` where it stands, `npm test -- tests/sim/map-run-repeatability.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`; mutation test of `camp-minutes.ts` in parts of at most 25 mutants.
- **Depends on:** Slice 6

### Slice 8 — The camp and the loops pass their minutes together, in the open game and in the catch-up

- **Goal:** `passTogether` of `loop.ts` goes minute by minute: the campfire's minute first, then the characters in the team's order, each either at the camp (through `camp-minutes.ts` of slice 7) or in a loop, whose map run still goes at once to its end and has only the end taken in its minute. Never step the map run of a loop minute by minute with a new state. A character whose loop stops works at the camp from the next minute. A chest changed by a loop is seen in the same minute by the characters after it. `loop.ts` stays the one place that joins both; `camp-minutes.ts` never imports it.
  - `passLoops`: works with no loop too, for every team that has a character; with an empty team the clock goes to the reading as today. It counts nothing into `camp.report`. The pace of a manual map run does not reach the camp.
  - `catchUp(state, nowMs)`: the same with no loop; it counts into `camp.report`, a further return adding to the same line. A save time of null passes nothing.
  - `catchUpPart(state, fromMs, nowMs, minutes)`: the same catch-up for at most `minutes` whole minutes from `fromMs`, giving the clock it reached; `catchUp` is one such part with no limit, and parts one after another give the state of one whole catch-up, the report included. Slice 11 uses it.
  - `closeAwayReport` closes the report on loops and that of the camp at once; with both empty the very state.
  - A manual map run going on is not passed by the catch-up; the character of a manual map run, going or ended and waiting, does not work at the camp.

  Tests that said that with no loop nothing passes change because the requirement changed. Where another test fails because a character at the camp now grows hungry and eats or because the whole state is compared with its report, mend it here and name the file in the report as a reach. Failing view tests of the clock are left to slice 10 and named. `simulation-randomness.test.mjs` gets a case in which characters work at the camp with a flint and a thing kept piece by piece, under the same watch of every random source as its other cases, and a map run of the same seed draws the same.

  Foundation entries, row 1 · Foundation entries, rows 9-10 · Foundation entries, rows 12-13 · Foundation entries, row 16: these entries stand in the foundation already, written before slice 1. The cases of `camp-together.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word, and the comparison of the catch-up with the open game the line `invariant: catch-up-state`. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/sim/loop.ts` · `src/browser/sim/camp-minutes.ts` · `tests/sim/camp-together.test.mjs` · `tests/sim/catch-up.test.mjs` · `tests/sim/loop.test.mjs` · `tests/sim/simulation-randomness.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.runs/task-cycles/praca-w-obozie/task.md:41-46` To do 7, 8 · `.runs/task-cycles/praca-w-obozie/task.md:55-55` To do 13 · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-report.md:66-90` Recommendation · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-sketch.mjs:342-437` frames, loops, passMinutes · `foundations/decisions.md:10572-10618` D-239, D-240 · `foundations/decisions.md:10665-10710` D-242 · `foundations/decisions.md:10926-10970` D-247 · `foundations/invariants.md:1178-1206` catch-up-state, catch-up-minutes, catch-up-death-moment · `src/browser/sim/types.ts:752-890` Character, Team, GameState · Foundation entries, row 1 · Foundation entries, rows 9-10 · Foundation entries, rows 12-13 · Foundation entries, row 16
- **Model:** strongest — the open game and the catch-up have to stay one computation, with loops, deaths and chest in one order
- **Risk:** none
- **Checks:** failing cases first; `npm test -- ` on `tests/sim/camp-together.test.mjs`, `tests/sim/catch-up.test.mjs`, `tests/sim/loop.test.mjs`, `tests/sim/loop-record.test.mjs`, `tests/sim/gear-transfer.test.mjs`, `tests/sim/pieces-transfer.test.mjs`, `tests/sim/weapon-wear-runs.test.mjs`, `tests/sim/over-limit.test.mjs`, `tests/sim/judging-record.test.mjs`, `tests/sim/fault-marks.test.mjs`, `tests/sim/simulation-inputs.test.mjs`, `tests/sim/simulation-randomness.test.mjs`; `npm test -- tests/view/clock.test.mjs` for its failures; through the queue `tests/balance/campaign.test.mjs`, `tests/balance/loop.test.mjs`, `tests/balance/agreement.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`.
- **Depends on:** Slice 7

### Slice 9 — A character comes back from a map with the satiety and nature energy of its last completed run, and leaves with its action broken off

- **Goal:** In `camp-state.ts`:
  - `returnedToCamp(state, characterId, run)` writes the run's satiety and nature energy into the character's entry of `camp.characters`; `leftCamp(state, characterId)` sets its action and its stop to none and changes nothing else, so only the time of the action is lost, the ingredients having never left the chest.
  - `send` and `startLoop` use `leftCamp`. `end` („Zakończ”) uses `returnedToCamp` only where the run ended was completed; after a death or before an end the values the character left with stand. „Restart” writes nothing, so what counts is the run standing at „Zakończ”.
  - `takeEnd` of `loop.ts` uses `returnedToCamp` at each completed run of a loop, so whoever stops the loop, the player or a death, the character has the values of its last completed run, or those it left with where there was none. A death writes nothing.
  - `reset-scope.ts`: a reset of „Mapy” that closes a completed run waiting for „Zakończ” writes its values the same way.
  - Every map run starts with full satiety, temperature, health and nature energy, whatever the camp says: true today, held by a test here.
  - Work starts in the first minute after „Zakończ” or the end of a loop, in a catch-up too.

  Foundation entries, row 4 · Foundation entries, row 13: these entries stand in the foundation already, written before slice 1. The cases of `camp-return.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word, and the comparison test the line `invariant: catch-up-state`. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/sim/camp-state.ts` · `src/browser/sim/game.ts` · `src/browser/sim/loop.ts` · `src/browser/sim/reset-scope.ts` · `tests/sim/camp-return.test.mjs` · `tests/sim/camp-together.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.runs/task-cycles/praca-w-obozie/task.md:42-47` To do 8 · `src/browser/sim/types.ts:480-620` MapRun · `src/browser/sim/types.ts:752-890` Character, Team, GameState · `src/browser/sim/closed-outings.ts` · `tests/sim/understanding-fixture.mjs` · Foundation entries, row 4 · Foundation entries, row 13
- **Model:** same — five places where a character leaves or returns, and a missed one gives a full character
- **Risk:** none
- **Checks:** failing tests first: completed, death, „Zakończ” before the end, „Restart” then „Zakończ”, a loop stopped by the player and by a death, with and without a completed run, the same through a catch-up; `npm test -- ` on `tests/sim/camp-return.test.mjs`, `tests/sim/camp-together.test.mjs`, `tests/sim/catch-up.test.mjs`, `tests/sim/loop.test.mjs`, `tests/sim/reset-scope.test.mjs`, `tests/sim/flow.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`. Then the proofs of the whole simulation, results in the slice's report:
  - Comparison test, in `camp-together.test.mjs`: one long catch-up against the same minutes as passes of one minute each through `passLoops`, on several seeds and mixed teams (working, standing, in loops that stop on the way, two characters after the same thing), over enough minutes for the fire to go out and hunger to come: chest, its pieces, campfire, characters, practice and resurrection identical; and against one-minute parts of `catchUpPart` the report identical too.
  - Time, by a script in the slice's directory under `.runs/`, not in the tree: 12 characters, 30 days, in Node, through the queue with no other job: all at the camp with supplies topped up, all at the camp with a real chest (whole, and in one-minute passes as the plain form), all in loops on Skraj lasu, half and half. Three runs each. Over 5 s in a whole catch-up of any layout: stop with status `blocked` and the numbers; the limit is never raised.
  - Map runs unchanged: `sweep` before on the base and after, as the section "A rebuild of the simulation" of `.claude/skills/loop2-balance/SKILL.md` (lines 710-761) gives, in the background through the queue, the files compared with `cmp`.
- **Depends on:** Slice 3 · Slice 8

### Slice 10 — The open game saves the work of the camp every 5 minutes

- **Goal:** Since slice 8 each reading of the clock passes the camp's minutes too, with no loop as well. `state-store.ts` makes a moment of saving (`saver.moment()`) at a reading at which `state.camp` is no longer the one of its last such save, or of the start, and at least 5 real minutes of the clock's readings have passed since that save or the start; a moment for a map run ended in the same result is one save, not two. An empty team saves nothing by this. `game-saver.ts` is not touched: its one function stands at the limit of its size, and its rhythm of 30 seconds stays the manual run's. A card lost before a save loses nothing: the next return passes the missing minutes to the same state. `clock.ts` changes in its comments, which speak of earning loops alone. Tests of the clock red since slice 8, because time now passes at the camp with no loop, are mended to the new rule; so are other view tests that fail for that reason alone, named in the report as a reach. Nothing on the screen changes, so there is no walk.

  Foundation entries, row 12 · Foundation entries, row 20: these entries stand in the foundation already, written before slice 1. The cases of `camp-saving.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/view/state-store.ts` · `src/browser/view/clock.ts` · `tests/view/camp-saving.test.mjs` · `tests/view/clock.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/praca-w-obozie/task.md:56-56` To do 14 · `foundations/decisions.md:4137-4160` D-207 · `src/browser/view/game-saver.ts:85-150` GameSaver · `tests/view/state-store.test.mjs:1-90` how the store is built in a test · Foundation entries, row 12 · Foundation entries, row 20
- **Model:** same — a saving that comes too often or stamps a wrong moment loses minutes of the game
- **Risk:** none
- **Checks:** failing tests first; `npm test -- ` on `tests/view/camp-saving.test.mjs`, `tests/view/clock.test.mjs`, `tests/view/state-store.test.mjs`, `tests/view/game-saver.test.mjs`, `tests/view/standing-still.test.mjs`, `tests/view/page-earning-loops.test.mjs`, `tests/view/page-saved-game.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`.
- **Depends on:** Slice 9

### Slice 11 — „Przeliczam zdarzenia” stands while a catch-up takes longer than half a second

- **Goal:** `catchUp()` of the clock passes parts of `catchUpPart(state, fromMs, nowMs, minutes)` (`loop.ts`, slice 8) one after another, each small enough to take a few hundredths of a second. For the first 0.5 s it goes on in one piece, so a short catch-up ends before the page draws, with no notice, as today. If it has not ended by then, the notice appears, and the parts go on, each from a timer, so that the page draws between them. Once shown, the notice stays at least 0.5 s, also where the catch-up ends sooner.
  - Until the last part is done the store holds the state from before the catch-up, untouched: no reading, no act, no result is taken. A save or a kept game made in that time (`moment` given to the saver, `keep`) is stamped with the save time the state came with, not with now, so no missed minute is lost. The end is one result, one moment of saving as today, and the clock goes on from the clock the last part gave.
  - The minutes to catch up are measured to the one reading made at the start; the time of the computing itself passes at the first reading after it.
  - A game disposed or halted meanwhile stops its parts and its timers and takes the notice away.
  - The notice: new `catching-up.tsx` and `src/browser/catching-up.css`, one line „Przeliczam zdarzenia” on a `panel` block over the game, roles and tokens only, read out by a screen reader; the game under it takes no click and no key while it stands, and the focus is given back after it.
  - Only the catch-up after a load shows it; a reading after a computer's sleep goes as today.

  Walk through it in a real browser in both layouts with a composed state of 12 characters and a save time 30 days back, slowed down where the computer is too fast.

  Foundation entries, row 11: these entries stand in the foundation already, written before slice 1. The cases of `catching-up.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/view/clock.ts` · `src/browser/view/state-store.ts` · `src/browser/view/game-view.ts` · `src/browser/view/catching-up.tsx` · `src/browser/catching-up.css` · `src/browser/index.html` · `tests/view/catching-up.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/praca-w-obozie/task.md:54-54` To do 12 · `foundations/decisions.md:10596-10603` D-240 · `foundations/decisions.md:10926-10940` D-247 · `src/browser/view/waiting-screen.tsx` · `.claude/skills/loop2-play/SKILL.md:1-256` Start the game, Operate the game, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · Foundation entries, row 11
- **Model:** strongest — a save or an act in the middle of a computation cut into parts can lose hours of the player's game
- **Risk:** none
- **Checks:** failing tests first, with a stood-in clock: ends within 0.5 s, just after it, long after it; a save, `keep`, an act and a disposal in the middle; `npm test -- ` on `tests/view/catching-up.test.mjs`, `tests/view/clock.test.mjs`, `tests/view/state-store.test.mjs`, `tests/view/standing-still.test.mjs`, `tests/view/page-saved-game.test.mjs`, `tests/view/page-restore.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`; the measurements of the phone layout.
- **Depends on:** Slice 10

### Slice 12 — The card says what a character at the camp does or why its work stops

- **Goal:** New `camp-lines.ts`, pure texts read from the character's entry of `state.camp.characters` (`current`, `stop`; types in `sim/types.ts`), and `statusLine` in `character-status.ts` uses it, so the line is one on the screen Postać and on the card of Siedziba:
  - an action: „W obozie · robi: {rzecz}” with the name of the thing made, as „W obozie · robi: suszone jagody”; for every other action its name as the program shows it, as „W obozie · robi: Zjedz — jagoda”;
  - a stop: „W obozie · praca stoi: {powód}”; a hungry character with no camp program and no food: „W obozie · głód”;
  - neither, or no entry: „W obozie”.

  `campStopText(stop, leaveAtLeast)`, which slice 14 uses for the report: hunger `noRule` „głód, program nie ma reguły Zjedz”, `noFood` „brak jedzenia”, `other` „głód”; fire „ognisko zgasło”, with `noEnergy` „ognisko zgasło, brak energii natury”; `leave` „zostaw co najmniej {n}: {rzecz}”, or „zostaw co najmniej: {rzecz}” where the setting is gone by now; `full` „skrzynka pełna”; `missing` „brakuje: {rzecz}”.

  Siedziba draws only where something it reads changed (`drawnOf`, `sameDrawn` in `headquarters.tsx`): the lines of the characters at the camp join it, not the camp's state, which changes every minute. No button, dot or colour changes. Lines too long break between words, crossing no frame. The lines quoting D-447 in the two tests of the screens already give its new words, and their assertions stay. Walk through both screens in both layouts with a working, a standing and a hungry character.

  Foundation entries, row 17: these entries stand in the foundation already, written before slice 1. The cases of `camp-lines.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/view/camp-lines.ts` · `src/browser/view/character-status.ts` · `src/browser/view/headquarters.tsx` · `tests/view/camp-lines.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/praca-w-obozie/task.md:35-39` To do 5 · `.runs/task-cycles/praca-w-obozie/task.md:48-48` To do 9 · `foundations/decisions.md:5234-5243` D-447 · `src/browser/sim/element-words.ts` · `src/browser/view/team-cards.tsx:50-125` CardStatus · `src/browser/view/character-screen.tsx:160-180` the line on Postać · `.claude/skills/loop2-play/SKILL.md:1-256` Start the game, Operate the game, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · Foundation entries, row 17
- **Model:** same — the redraw of Siedziba must follow the line and not the minute, and the walk through a real browser covers two screens in two layouts and three states
- **Risk:** none
- **Checks:** failing tests first, one for each text; a minute that changes satiety alone draws Siedziba no second time; `npm test -- ` on `tests/view/camp-lines.test.mjs`, `tests/view/headquarters-screen.test.mjs`, `tests/view/character-screen.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`; the measurements of the phone layout.
- **Depends on:** Slice 11

### Slice 13 — The sentence that nobody works at the camp yet goes

- **Goal:** `CAMP_NOT_YET_SENTENCE` leaves the code. Above the editor of a camp program on Programy stands no sentence, also not the one about a waiting map run; under the list „Program w obozie” on Postać stands nothing. Styles used by that sentence alone go. Two sentences of the styleguide that describe it go: in the rule of the screen Postać the words on the sentence under „Program w obozie”, and in that of Programy the point on the sentence above the editor of a camp program. In `camp-programs.test.mjs` the cases of the sentence now hold that it stands nowhere on the screen; their lines quoting D-166 and D-446 were already set right with the entries. Look at both screens in both layouts.

  Foundation entries, row 18: these entries stand in the foundation already, written before slice 1. The cases of `camp-programs.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/view/team-lines.ts` · `src/browser/view/program-head.tsx` · `src/browser/view/character-programs.tsx` · `src/browser/character-screen.css` · `guidelines/styleguide-browser-view.md` · `tests/view/camp-programs.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/praca-w-obozie/task.md:28-28` To do 2 · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game, Operate the game · Foundation entries, row 18
- **Model:** cheaper
- **Risk:** none
- **Checks:** the changed cases fail first; `npm test -- ` on `tests/view/camp-programs.test.mjs`, `tests/view/team-lines.test.mjs`, `tests/view/program-panel.test.mjs`, `tests/view/character-screen.test.mjs`; `git ls-files -z -- ':!.the-way' ':!foundations' | xargs -0 rg -U 'jeszcze\s+nie\s+pracują'` finds only the test that holds its absence, and the same with `'do\s+not\s+work\s+at\s+the\s+camp\s+yet'` finds nothing; `python -B .the-way/elements/common/foundation_check.py`; `npm run typecheck`.
- **Depends on:** Slice 12

### Slice 14 — The report after an absence has a line of the camp

- **Goal:** From `state.camp.report` (type `CampReportLine` in `sim/types.ts`, written by the catch-up alone). New `camp-report.ts`, pure: the line of a character, „W obozie: zrobione suszone jagody ×12, wprawa Jedzenie +12; praca stała 3 godz.: brak jedzenia”.
  - Made things and practice in the order of the data, each „{rzecz} ×{n}” after one „zrobione” and each „{umiejętność} +{n}” after one „wprawa”; an empty part is left out.
  - Stops, after „; ”, or first where nothing stands before: „praca stała {czas}: {powód}”, further ones „, {czas}: {powód}”, in the order hunger, fire, „zostaw co najmniej”, full chest, missing things, the words from `campStopText` of `camp-lines.ts`. Time: below an hour „45 min”, else „3 godz.” or „1 godz. 30 min”.
  - Nothing made, no practice and no stop: „W obozie: nic nie zrobione”.

  `reportLinesOf` puts it under the lines of the character's loops, in `text`, with no „Odbierz”, since the practice is already added. The sentence above the tabs counts only loops, as today; with lines of the camp alone it reads „Obóz pracował bez ciebie.” in `positive`, or „Praca w obozie stała.” in `warning` where in every line the stops take all its minutes; after it „Skrzynka jest pełna.” and „Zamknij” as today. „Zamknij” closes both reports already (`closeAwayReport`, slice 8). Siedziba draws anew where `camp.report` changes. The lines quoting D-246 in the existing tests already give its new words, and their assertions stay. Walk through it in both layouts: a loop with a camp line under it, camp lines alone, all standing.

  Foundation entries, row 19: these entries stand in the foundation already, written before slice 1. The cases of `camp-report.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/view/camp-report.ts` · `src/browser/view/away-report.ts` · `src/browser/view/headquarters.tsx` · `src/browser/headquarters.css` · `tests/view/camp-report.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/praca-w-obozie/task.md:49-52` To do 10 · `foundations/decisions.md:10824-10866` D-246 · `src/browser/view/team-cards.tsx:112-152` CardReport · `.claude/skills/loop2-play/SKILL.md:1-256` Start the game, Operate the game, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · Foundation entries, row 19
- **Model:** same — the words, order and times of the line have many cases, and the walk through a real browser covers three reports in two layouts
- **Risk:** none
- **Checks:** failing tests first, the example of the task word for word; `npm test -- ` on `tests/view/camp-report.test.mjs`, `tests/view/away-report.test.mjs`, `tests/view/headquarters-screen.test.mjs`, `tests/view/page-headquarters-report.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`; the measurements of the phone layout.
- **Depends on:** Slice 13

### Slice 15 — „Zostaw co najmniej N” stands in the details of a thing of the chest

- **Goal:** New `chest-leave.tsx`: under the content of the details and above the controls that throw out stands a number field „Zostaw co najmniej”, for a counted thing and for a piece alike, one number for the kind, from 0 to the chest's capacity, at first 0, with one line in `text-secondary`: „Praca w obozie nie weźmie ostatnich sztuk. Wyprawy biorą bez tego ograniczenia.” It is the shared number field `react-number-field.tsx`, with its states of a wrong entry. A number it takes goes at once to `setLeaveAtLeast(state, item, count)` of `sim/chest-leave.ts` through a control of `headquarters-entry.ts`, by `store.act`, so the time before the change passes first; a wrong entry changes nothing. Closing and opening the details shows the number that stands. The card of Wiedza, which shares the content, does not get the field. `headquarters.tsx` hands the grid `camp.leaveAtLeast` and draws anew where it changes. The bar of the chest and its counter count all pieces. Walk through it in both layouts, by touch in the phone one: set, close, open, reload.

  Foundation entries, row 7 · Foundation entries, row 15: these entries stand in the foundation already, written before slice 1. The cases of `chest-leave.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/view/chest-leave.tsx` · `src/browser/view/chest-grid.tsx` · `src/browser/view/headquarters.tsx` · `src/browser/view/headquarters-entry.ts` · `src/browser/headquarters.css` · `tests/view/chest-leave.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/praca-w-obozie/task.md:53-53` To do 11 · `foundations/decisions.md:12323-12332` D-503 · `src/browser/view/controls/react-number-field.tsx` · `src/browser/view/chest-discard.tsx:1-75` CountedDiscard · `.claude/skills/loop2-play/SKILL.md:1-256` Start the game, Operate the game, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · Foundation entries, row 7 · Foundation entries, row 15
- **Model:** same — a shared field joins a store act, a redraw and focus, and the walk through a real browser covers touch and a reload in two layouts
- **Risk:** none
- **Checks:** failing tests first; `npm test -- ` on `tests/view/chest-leave.test.mjs`, `tests/view/chest-discard.test.mjs`, `tests/view/headquarters-screen.test.mjs`, `tests/view/item-details.test.mjs`, `tests/view/over-screen.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`; the measurements of the phone layout.
- **Depends on:** Slice 14

## Coverage

| What the task requires | Slices or entries |
| --- | --- |
| Need: work at the camp also with the game closed, told by the card and the report | 5 to 9, 12, 14 |
| To do 1, the time probe | done before the plan; measured again on the finished code in 9 |
| To do 2, the camp program acts, a change from the next action, the sentence goes | 5, 7, 8, 13 |
| To do 3, eating | 5, 6, 7 |
| To do 4, the common campfire | 2, 4, 5, 6, 7 |
| To do 5, stops and their order | 5, 7, 12 |
| To do 6, making | 5, 6 |
| To do 7, time, practice, discoveries | 6, 7, 8 |
| To do 8, return and leaving | 9 |
| To do 9, the card | 12 |
| To do 10, the report | 7, 8, 14 |
| To do 11, „Zostaw co najmniej N” | 3, 5, 6, 15 |
| To do 12, „Przeliczam zdarzenia” | 8, 11 |
| To do 13, the catch-up, seeds, the clock with no loop | 2, 7, 8 |
| To do 14, the saved game | 1, 2, 3, 10 |
| Acceptance: 30 days of 12 characters in at most 5 s, three layouts | 9 |
| Acceptance: the catch-up equals the open game | 8, 9 |
| Acceptance: a map run of a seed gives the same result | 7, 9 |
| *Decisions in play* | Foundation entries, rows 1-5 · Foundation entries, rows 8-10 · Foundation entries, rows 12-14 · Foundation entries, row 15 · Foundation entries, row 17 · Foundation entries, rows 19-20 |
| Settlements 1, 8 | Foundation entries, row 6 |
| Settlement 2 | Foundation entries, row 14 |
| Settlements 3, 5, 9 | Foundation entries, row 3 |
| Settlement 4 | Foundation entries, row 7 |
| Settlement 6 | Foundation entries, row 17 |
| Settlement 7 | Foundation entries, row 19 |
| Settlement 10 | Foundation entries, row 11 |
| Added by the human: an opened map that is no text | 1 |

## Choices

| Choice | Way rejected | Cost if wrong |
| --- | --- | --- |
| The camp stands in one field `GameState.camp`, with an entry of a character made only when needed | fields on `Character` — each camp minute would replace the team and draw Siedziba anew | another version of the save |
| The camp seed is derived from the game's making time and the character's number, then kept | a new source of randomness | none known |
| The reader of older saves carries satiety, energy, fire and the setting, and starts the seed, the action and the report anew | carrying all | an action's minutes lost at a version change |
| New camp files beside `program.ts` (792 of 800 lines) and `landing.ts` (`landUse` 195 of 200) | a move slice first | one more file to join |
| „Zasil” starts only at a burning fire, as on a map (D-69) | starting it at an extinguished one, as one reading of "To do" 5 allows — a stick would light the fire for free | one condition in slice 5 |
| A stop exists only where a rule held and was refused; a hungry character none of whose rules holds shows „W obozie” | hunger always a stop | one condition and its texts |
| A making that ended in nothing counts its own length under its reason in the report; the card shows a reason only while the character stands | no time in the report — the task wants the reason there | the numbers of one line |
| Words of the reasons and of an action other than making, which the task does not give | asking the human now — cheap to change at the request | texts in one file |
| A long catch-up is cut into parts over one unchanged state, blocking the game under the notice | showing the game half caught up — acts would meet a past state | slice 11 anew |
| „Przeliczam zdarzenia” only after a load, not after a computer's sleep | cutting every reading into parts | a page still for up to 5 s after a long sleep |
| No seam for a test in the pass: one-minute passes are the plain form | a flag that switches the comparison off | none known |
| All entries, the two invariants too, are written before slice 1, with the lines `decision:` of existing tests that quote them | an invariant with its test and code in one slice, which WAY-69 allows — tests that stand cite both already | a sentence the code cannot make true is corrected at the return step |
