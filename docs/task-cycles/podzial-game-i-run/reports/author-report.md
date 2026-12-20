# Author report — task podzial-game-i-run

**Status:** `done with concerns`

Variant: the whole change as the one author. Worktree `the root of the task's worktree`,
branch `task/podzial-game-i-run`, base `0b061a54`. `.the-way` stays at `52807c1d`.

## Commits

| Commit | What | Files | + / − |
|---|---|---|---|
| `d3113c99` | test: strengthen the tests for the Stryker survivors in the code the cut moves (step 1) | 9 test files | +180 / −2 |
| `eb2b6410` | test: one more gap found by the first re-run (`passRealTime` without a map run) | `tests/sim/time.test.mjs` | +4 / −0 |
| `f4bddf66` | refactor: the cut of `game.ts` and `run.ts`, every re-export dropped, every importer re-pointed, the header of `now-next.ts`, the table of `guidelines/coding-simulation-module.md` | 82 files | +691 / −626 |
| `e473ddea` | refactor: rebuild of `advanceMinutes` (named stages) and `minuteBeforePick` (one value of what the activity leaves) | `src/browser/sim/game.ts`, `src/browser/sim/run.ts` | +330 / −186 |
| `430bf1a1` | docs: the five comments of *To do* 6, written fresh | `src/browser/sim/game.ts`, `src/browser/sim/resurrection.ts` | +22 / −14 |
| `4b01f04d` | docs: rows 1–2 of *Settlements to record* into `guidelines/coding.md`, row 3 into the balance skill (both copies) | 3 files | +40 / −0 |

Whole change against the base: 90 files, +1256 / −817.

Files of the code: `src/browser/sim/game.ts`, `src/browser/sim/run.ts`, new `src/browser/sim/resurrection.ts`,
`src/browser/sim/run-readings.ts`, `src/browser/sim/landing.ts`, `src/browser/sim/safe-moment.ts`; `src/browser/sim/now-next.ts`
(header only). Import edits only: `src/browser/sim/gear.ts`, `judging.ts`, `loop.ts`, `pick-reading.ts`, `programs.ts`,
`saved-game.ts` (trust boundary: one import line, `mapRunEnded` from `run-end.js`); 27 files of `src/browser/view/`;
`balance/campaign.mjs`, `balance/engine.mjs`, `balance/trace.mjs`; 38 test files. `previous-programs.ts`,
`document-checks.ts` and `program-check.ts` import neither `game.js` nor `run.js` and are unchanged. Guidelines and
skill: `guidelines/coding-simulation-module.md`, `guidelines/coding.md`, `.claude/skills/loop2-balance/SKILL.md`,
`.agents/skills/loop2-balance/SKILL.md`.

## Step 1 — the survivors and the tests strengthened

The classification of every in-scope survivor of `reports/stryker-survivors.md` (lines of `0b061a54`). "Gap" =
a real gap in required behaviour, strengthened by the test named, before the cut; the other three classes carry
their reason.

### `src/browser/sim/run.ts`

| Line, function, mutant | Class | Reason or test |
|---|---|---|
| 409:6 `landUse` `default:` (NoCoverage) | equivalent | Only a combat action reaches the default; outside an attack `actionRefusal` refuses every combat action ("tylko w walce") and an attack sets `current` to `null`, so no landing reaches it. |
| 175:13 `startActivity` `"drop"`→`""` | equivalent (with today's data) | The case falls to the default minutes, `BALANCE.waitMinutes` = 1, the same as `ACTIONS.drop.minutes` = 1; `actionMinutes` still reads `action.kind`. A test cannot tell them apart without other data. |
| 181:13 `startActivity` `"equip"`→`""` | equivalent (with today's data) | Same: `ACTIONS.equip.minutes` = 1 = `BALANCE.waitMinutes`. |
| 235:8 `dropped` `backpack[item] < 1`→`false` | gap | `tests/sim/drop.test.mjs` "a „Wyrzuć — patyk” that lands with no stick in the backpack takes nothing and leaves the backpack as it was" (D-484; reachable through a load, D-213). |
| 238:17 `dropped` `piece.kind === item`→`true` | gap | `tests/sim/drop.test.mjs` "„Wyrzuć — patyk” with a club kept piece by piece in the backpack takes one stick and leaves the club's piece" (reachable in play). |
| 377:15 `landUse` `kept === null`→`false` | gap | Same test as 235:8. |
| 321:12 `landUse` `!here \|\| !fuel`→`false` and →`!here && !fuel` | gap | `tests/sim/campfire.test.mjs` "a lighting short of its two sticks and a feeding with no campfire on the tile land with no effect, taking nothing and giving no practice" (D-63, D-193; reachable through a load). |
| 295:45 `landUse` `backpack[item] < count`→`false` | gap | Same campfire test. |
| 381:12 `landUse` `put === null`→`false` | equivalent | `{ ...character, ...null }` copies the character unchanged, and no skill grows from „Załóż” (`practiced` returns the same practice), so the result has the same content. |
| 427:28 `finishUse` `cost === 0`→`false` | equivalent | `paidNatureEnergy(e, 0)` is `e` rounded to 1e-6, and every energy the game makes is already rounded so; only an energy loaded off that grid would differ by its rounding. |
| 579:59, 623:15 `minuteBeforePick` `picks: false`→`true` | equivalent | The only reader of `picks`, `finishMinute`, returns before reading it for a run that has ended (an end, a death). |
| 690:12 `minuteBeforePick` `here && !here.revealed`→`true` and →`\|\|` | gap | `tests/sim/exploring-reveal.test.mjs` "an exploring that lands on a revealed tile reveals nothing and gives no practice" (D-25, D-193; reachable through a load). |
| 705:12 `minuteBeforePick` `natureEnergy >= cost`→`true` and →`>` | gap | `tests/sim/sense-renew.test.mjs` "„Wyczuj” lands on energy that reaches its price exactly and leaves none, and on less reveals nothing and takes nothing" (D-177; the exact price is reachable in play). |
| 868:12 `finishMinute` `combat && {…}`→`combat \|\| {…}` | gap | Spreads the attack's own fields into the completed run, which the load refuses as shape. `tests/sim/encounters.test.mjs` "a completion in a waiting minute of an attack leaves a game state its own load admits" (D-386). |
| 868:22 →`{}`, 868:12 →`false`, 868:12 →`true` | equivalent | The cooldown of a completed run is read by nothing: `attackCooldownPassed` runs only for a run that goes on, and the load admits any cooldown up to the minute. |
| 880:12 `finishMinute` `<`→`<=` | not worth a test | The attack draw is a float; a draw exactly equal to the chance 0.01 needs a generator state that gives it, which no known seed does, and no requirement sets the boundary (D-142 gives a chance per minute). |

### `src/browser/sim/game.ts`

| Line, function, mutant | Class | Reason or test |
|---|---|---|
| 115:8 `usesAt` `next === null`→`false` | equivalent | With no next return the spent count is 0 (the load refuses one without the other, `resurrectionUses` of `saved-game.ts`, and the game keeps them together), so the computation gives `{0, null}`; a negative moment returns at the next check. |
| 255:7 `ruleSigns` `run.death !== null`→`false` | gap | `tests/sim/rule-signs.test.mjs` "after a death in the minute its action would have ended, that action stands as running" (D-308, D-71). |
| 285:17, 286:18 `nowAndNext` `&&`→`\|\|` | equivalent | `ruleSigns` is null exactly where the run is, and so is `next`. |
| 305:8 `nextLine` →`false` and →`&&` | equivalent | During an attack `current` is null and the later checks give the winner now; the forecast of an ended run returns the run unchanged, so `mapRunEnded(after)` gives the winner now. |
| 309:6 `nextLine` →`true`, OptionalChaining | equivalent | In the minute an attack resolves the game always picks unless the run ended (returned before), so `current` started in that minute and is not null. |
| 313:8, 313:20 `nextLine` (3 mutants) | equivalent | `current` is null only in an attack or after an end, both returned before; `minutes` is at least 1, since an activity that has not ended runs past the run's minute (a 0-minute activity of faulty data ends at minute + 1, `tests/sim/data.test.mjs`). |
| 317:6 `nextLine` `!after` (2 mutants) | equivalent | `advanceMinutes` never clears the run. |
| 320:19, 320:34 `nextLine` `"attacked"` (2 mutants) | equivalent | An attack sets `current` to null, so the start-minute check after it gives the winner now. |
| 322:6 `nextLine` (2 mutants) | equivalent | Where the forecast ran to the end with no attack, discovery or end (each caught before), the action ends in its end minute and the pick starts there; `after.current` is null only after an attack. |
| 330:11 `pickedLine` OptionalChaining | equivalent | Both callers pass a `current` that is not null. |
| 751:14 `settleDeath` `events: []`→`["…"]` | gap | New assertion in `tests/sim/death.test.mjs` "a death with a use left uses one up…": the settling returns no event. |
| 787:14 `settleCompletion` `events` | gap | New assertion in `tests/sim/completion.test.mjs` (the first completion that renews a use): no event. |
| 740:29, 767:29, 803:29, 868:8 messages | not worth a test | The testing guidelines keep the exact text of a refusal out of tests ("Behaviour, not implementation"); the `RangeError` itself is tested. |
| 806:6 `withSaveTime` →`false` | equivalent | Where no use returned, `usesAt` gives the team's own count and moment, so the new team equals the old in content; only the identity of the copy's team differs, which nothing reads. |
| 824:6 `passRealTime` (the mutant replaces `!state.run \|\| mapRunEnded(state.run)` by `false`) | gap | Found by the first re-run; I had first read it as `!state.run` alone. Without a map run the part of a second would be carried over, a game the load refuses. New assertion in `tests/sim/time.test.mjs` "real time without a map run is ignored" (1500 ms), commit `eb2b6410`. |
| 827:6 `typeof realMs !== "number"`→`false` | equivalent | `Number.isFinite` rejects every non-number. |
| 829:6 `realMs <= 0`→`< 0` | equivalent | With 0 ms nothing is added to a carry below 1000 ms (the load refuses 1000 or more), so no minute passes and the state has the same content; only its identity differs. |
| 834:26 `*`→`/` | equivalent (with today's data) | `BALANCE.gameMinutesPerRealSecond` is 1. |
| 839:6, 840:6 OptionalChaining | equivalent | `advanceMinutes` keeps the map run that `passRealTime` checked. |
| 863:6 `typeof minutes !== "number"`→`false` | equivalent | `Number.isInteger` rejects every non-number. |
| 871:48 `minutes === 0`→`false` | gap | `tests/sim/tutorial.test.mjs` "a span of zero game minutes leaves the map run marked" (D-519). |
| 887:20 `completed = false`→`true` | equivalent | The loop runs at least once here and sets it each minute. |
| 918:10, 919:43, 919:11 (2) `advanceMinutes` — when the whole minute is collected again | equivalent for the states the game makes | Outside an attack and a won fight, the phase after the pick changes nothing the discovery reads (body, backpack, tiles, campfires, practice, the events of the phase before), so collecting again gives the same discovery; in a resolution minute that ends otherwise, the phase before was a combat minute in which none of those changed. Only a loaded state could differ (D-213); not worth a test. |

### Re-runs of StrykerJS on the changed functions

1. At `d3113c99` (source as at the base, so the lines are those of `0b061a54`), started 21:40:28, ended 21:50:00
   (9 min 14 s), exit code 0:
   `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/run.ts:234-247,src/browser/sim/run.ts:293-296,src/browser/sim/run.ts:319-322,src/browser/sim/run.ts:375-378,src/browser/sim/run.ts:688-692,src/browser/sim/run.ts:703-706,src/browser/sim/run.ts:863-869,src/browser/sim/game.ts:252-257,src/browser/sim/game.ts:744-752,src/browser/sim/game.ts:770-788,src/browser/sim/game.ts:822-832,src/browser/sim/game.ts:871-872"`
   — 128 mutants: 119 killed, 3 timeout, 6 survived: `game.ts` 824 (a gap, see above), 827 and 829 (equivalent),
   `run.ts` 868 ×3 (`{}`, `true`, `false`; equivalent). Every gap of the tables but 824 is killed, the
   `combat ||` mutant at 868 included. Log: `reports/author-stryker-rerun-1.log`.
2. At `eb2b6410`, in a worktree of that commit, 21:51:00–21:57:21 (6 min 18 s), exit code 0:
   `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/game.ts:822-832"` — 22
   mutants: 20 killed, 2 survived (827, 829; equivalent). 824 killed. Log: `reports/author-stryker-rerun-2.log`.

A first probe at `0b061a54`, `--mutate "src/browser/sim/game.ts:822-844"`, 21:33:03–21:39:23 (6 min 20 s), exit 0,
48 mutants, 42 killed, 6 survived, gave the same survivors as the base list for that range. Each run counted on 4
test-runner processes (`"concurrency": 4` of `stryker.config.json`); its initial test run took 2 min 26 s–3 min.

### Survivors outside the task (not fixed)

`requireSafeMoment` 94:40, 94:19 (3), 94:45, 96:6 — the prefix and text of its message; `requireRun` 163:36, 163:8;
`countStarts` 172:8, 178:48, 181:10, 182:10; `programOf` 203:6, 203:18 (3), 205:33 (2); `newGame` 419:32;
`setProgram` 489:14; `createCharacter` 509:42, 508:20, 533:14; `send` 552:8, 563:8, 570:22, 569:8; `restart` 606:34;
`end` 632:34; `setPace` 672:22. None is in code the task moves or rebuilds (`requireSafeMoment` moved to its own file
unchanged; its survivors are about its message).

## Step 2 — the cut

Sizes, as `max-lines` with comments and blank lines skipped counts them: `game.ts` 785 → 628, `run.ts` 779 → 631
(the task gave 769 for `run.ts` at `be1c3c1c`; at `0b061a54` it is 779), `resurrection.ts` 118,
`run-readings.ts` 89, `landing.ts` 206, `safe-moment.ts` 7. Longest functions: `minuteBeforePick` 169 → 103,
`advanceMinutes` 150 → 26 with `passMinutes` 67, `landUse` 144 (moved whole), `finishMinute` 102 (unchanged).
`node tests/quality/eslint-size-rules.mjs`: 0 functions and files over a threshold.

The boundaries, against the starting point of *To do* 1 and 2:

- `src/browser/sim/resurrection.ts`, the clock: `usesAt`, `momentAfter`, `renewalMs` (internal, not exported),
  `resurrectionHasUse`, `resurrectionAt` with `ResurrectionStock`, `teamAfterDeath`, and two functions split out of
  the commands that stay in `game.ts`: `withUsesAt` (the part of `withSaveTime` that brings the uses up to date;
  `withSaveTime` keeps writing the save time, D-248, and calls it), and **`teamAfterFirstCompletion` — a boundary the
  task does not name**: `settleCompletion` read `usesAt` itself, which the clock file is not to expose, so its
  clock part goes to the clock file as `withSaveTime`'s does, and `settleCompletion` stays a command that calls it.
- `src/browser/sim/run-readings.ts`, the readings of the screen: `RuleSigns`, `ruleSigns`, `nowAndNext` with
  `nextLine`, `pickedLine` and the cache `forecasts`. It imports `advanceMinutes` from `game.ts`; `game.ts` imports
  nothing of it and no longer imports `now-next.ts`.
- `src/browser/sim/landing.ts`: `landUse`, `finishUse`, `dropped`, `without` and the type `Landing`; `run.ts` uses
  `finishUse` and `Landing` only. `landUse` and `finishUse` are generic over a value that holds a landing, so
  `minuteBeforePick` can pass its one value of what the activity leaves.
- **`src/browser/sim/safe-moment.ts` — a file the task does not name**: `requireSafeMoment`, used by `game.ts`
  (`newGame`, `settleDeath`, `settleCompletion`, `withSaveTime`) and by the clock's `momentAfter`. Left in `game.ts`
  the clock would import `game.ts`, a dependency both ways; put into the clock file, the guard of every moment of
  D-386 (the moment a game was made included) would stand with the resurrection. A third file is what WAY-365 gives
  for definitions both use.
- Stayed in `game.ts`: every command, `settleDeath`, `settleCompletion`, `withSaveTime`, `passRealTime`,
  `advanceMinutes`, and their helpers. Stayed in `run.ts`: the minute (`minuteBeforePick`, `pickActivity`,
  `stepMinute`, `finishMinute`), the start (`newMapRun`, `startActivity`) and `GameEvent`.
- Re-exports removed: the block of *To do* 4 in `game.ts`, the two lines of `solving.ts` in `run.ts`, and
  **also `export { mapRunEnded }` of `run.ts`**, which *To do* 4 does not list (it came after `be1c3c1c`); the rule
  of *To do* 4 covers it. `grep -rnE "^export (type )?\{|^export \* from" src/browser/sim/` now finds only
  `src/browser/sim/types.ts` (see the concerns).
- No two of the files use each other's definitions: `game.ts` → `resurrection.ts`, `safe-moment.ts`, `run.ts`;
  `run-readings.ts` → `game.ts`; `run.ts` → `landing.ts`; `resurrection.ts` → `safe-moment.ts`.

Importers re-pointed by `reports/author-repoint.mjs` (kept as the input of that step), over the files git tracks in
`src`, `balance`, `scripts` and `tests`: 74 files, then Prettier. The tests changed only their import lines in that
commit: `git diff -U0 eb2b6410 f4bddf66 -- tests balance scripts src/browser/view` shows no changed line other than
an import line or a name inside its braces, and `git diff --stat f4bddf66 HEAD -- tests` is empty. The dynamic
and namespace imports of `game.js`/`run.js` (`tests/sim/data.test.mjs`, the `import * as game` files, the
`loop2-play` scripts, `tests/invariants/program_fixture.py`) use no name that moved.

Tests that list files of the part: `tests/sim/simulation-inputs.test.mjs` walks every built module and calls each
exported function, so it takes the new files with no change of its table; `tests/sim/rules.test.mjs`,
`tests/sim/purity.test.mjs` and `tests/invariants/test_simulation_isolation.py` read the directory or `game.js`'s
functions, which stayed. No listing needed a new name, so no test changed for it.

Part map: the part `simulation` claims `src/browser/sim/**`; nothing to change. Trust boundaries: only
`saved-game.ts` imported `run.js` (one import line re-pointed).

## Step 3 — the rebuild

- `advanceMinutes` now: the check of the span, `passMinutes` (the loop of minutes, each with its discovery taking
  hold through `discoveryHeld`, the copy, the program and the Understanding carried from minute to minute, as
  before), `runAfterSpan` (the map run put back with its record and marks), the held discovery and pause, then
  `completionSettled` with its four named stages run in order on one state value — `withTripDeposited`,
  `withGearReturned`, `withMapSolved`, `withPracticePaid` — and the counts last. The result no longer rests on the
  order of overwrites of `team` in one returned object. The gear is returned at every completion, as before
  (`tripLoot` always returns a list, so the old `if (deposited)` held for every completion).
- `minuteBeforePick` now builds one value, `ActivityLeft` (character, body, nature energy, Otulina, campfires,
  burning items, generator of pieces, tiles, generator of gathering, practice), and `actionLanded` gives it new from
  each kind of landing (`explored`, `sensedHere`, a move, a gathering, `finishUse`), with the events of the landing.
  The two copies of `character` and `natureEnergy` are gone. „Wyczuj” still pays in `sensedHere`, whatever it
  finds, and not through `finishUse` (D-25).
- The key order of the returned run and state is kept: every key is spread from the run or state before, so the
  JSON of a saved document is the same.

## Step 4 — the comments

Written fresh (commit `430bf1a1`), the content taken from `git show 2807feea -- src/browser/sim/game.ts`:
`teamAfterDeath` (now in `resurrection.ts`: the gear given back at the death that spends the last use; the clock
started by a death on a full stock with the next use returning the renewal after `nowMs`, and a death while it runs
leaving the moment as it stands); `restart` (the general case: the skills and repertoire of the run it replaces);
`setProgram` (what makes a copy differ: groups, rules, identities, conditions, actions and the counters of
identities, a change of the counters alone included) and `end` (the count kept by the copy's rule of the same
identity); `advanceMinutes` ("and no other program"); `resurrectionHasUse` (in `resurrection.ts`: the uses whose
moment has come count as returned, that moment included). The new files carry a header of one to three lines that
says why the part stands apart. The header of `src/browser/sim/now-next.ts` says that `nowAndNext` stands in
`run-readings.ts` and that readers take the types of the rows from `now-next.ts` (*To do* 7).

## Step 5 — the foundation step and the guidelines

- *To do* 8: rows for `landing.ts`, `resurrection.ts`, `run-readings.ts` and `safe-moment.ts`, status `copy`, in
  `guidelines/coding-simulation-module.md`; `game.ts` stays `exemplar` (D-35).
- No foundation entry: each row's *Goes to* names a guidelines discipline or a skill file, so each is written in its
  place by that place's rule (`task-cycle/skill/foundation_step.md`), the guideline rules by
  `product-guidelines/template.md` and `product-guidelines/coding/template.md` (further rules of the whole product,
  *Decision* `none`, reason in one sentence).
  - **row 1** → `guidelines/coding.md`, rule `### No re-export in the simulation`. EN: a file of the simulation
    re-exports no other file; whoever needs a name imports it from the file it lives in. PL: plik symulacji nie
    re-eksportuje innego pliku; kto potrzebuje nazwy, importuje ją z pliku, w którym leży. Written by me beside the
    row: *Good* "Ekran bierze `mapRunEnded` z `src/browser/sim/run-end.ts`, w którym funkcja leży."; *Bad* "Plik
    symulacji po przenosinach wystawia dalej funkcję albo typ, które przeniósł do innego pliku, żeby stare importy
    działały bez zmiany."; the reason, from the row's source (question 3): "wzorzec modułu symulacji jest kopiowany
    razem z tym, co pokazuje, a re-eksport zostawia w starym miejscu odpowiedź za kod, który leży gdzie indziej."
  - **row 2** → `guidelines/coding.md`, rule `### Splitting a file along its parts`. EN: a file split because it
    nears the threshold of D-425 is split along the parts that change apart, each moved function going with what
    it changes with, the imports and tests re-pointed in the same step. PL: plik dzielony, bo zbliża się do progu
    D-425, dzieli się po częściach, które zmieniają się osobno; przeniesiona funkcja idzie do pliku z tym, z czym
    zmienia się razem, a importy i testy są przepięte w tym samym kroku. Written by me: *Good* "Z pliku, który
    zbliża się do progu D-425, wychodzi do własnego pliku zegar wskrzeszenia razem z funkcjami, które zmieniają się
    z nim, a importy w kodzie i w testach wskazują nowy plik w tym samym commicie."; *Bad* "Plik pocięty w miejscu,
    w którym licznik linii schodzi pod próg, tak że funkcje zmieniające się razem stoją w dwóch plikach, a każdy z
    nich sięga do definicji drugiego."; the sentence tying it to `### Size of a function and a file` ("mówi, kiedy
    przenosić; ta mówi, co"); the reason from the row's source (the cut `7dd290d5`): "plik pocięty według długości
    rozdziela to, co zmienia się razem, więc każda następna zmiana tej części dotyka dwóch plików."
  - **row 3** → `.claude/skills/loop2-balance/SKILL.md` and its copy `.agents/skills/loop2-balance/SKILL.md`,
    section "Changes that need a full measurement before the merge". EN: a change of the simulation meant not to
    change how the game plays shows it by an identical result of one full `progression` run before it and one after
    it. PL: zmiana symulacji, która nie ma zmieniać zachowania gry, dowodzi tego identycznym wynikiem pełnego pomiaru
    `progression` przed nią i po niej. Added by me: the examples "code moved from one file to another, a function
    rebuilt" and the reason from question 5, "The tests of the gate alone do not show it: a change of the order in
    which a game minute's effects take hold can pass every test and still move what a map measures." I did not add
    the procedure of question 7 (two runs first, the source of a difference), which the row does not carry.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors (run after `git add` of the new files).

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm run --silent build` (at HEAD) | 0 | |
| `npm run --silent typecheck` (at HEAD, and at the stage of `f4bddf66`) | 0 | |
| `node node_modules/eslint/bin/eslint.js <the 86 changed .ts/.tsx/.mjs files>` | 0 | first run at the cut: 1 error (an unused type `Team` in `game.ts`), fixed before the commit |
| `node node_modules/prettier/bin/prettier.cjs --check <the same files>` | 0 | |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 functions and files over a threshold in 656 files |
| `node --test tests/sim/*.test.mjs <the changed tests of tests/view and tests/balance>` (at HEAD) | 0 | 2319 tests, 2319 pass, 83 s |
| `node --test tests/sim/*.test.mjs` (at the stage of `f4bddf66`, before the rebuild) | 0 | 1995 pass |
| `node --test <the changed tests outside tests/sim>` (at the stage of `f4bddf66`) | 0 | 324 pass |
| `node --test` each of the 9 test files of `d3113c99`, at `d3113c99`'s source | 0 each | after one fix: `tests/sim/encounters.test.mjs` first failed (exit 1) — my new case's hand-made state was one the load refuses (a streak above the minute); I rebuilt the state well formed (attack at minute 600, the record's minutes summing to the minute) with a precondition that it loads, then 0 |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 | 6 tests |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 | 3 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | the first run at `d3113c99` gave 1 error (my `decision:` quote of D-71 did not begin a sentence); fixed before the commit |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| StrykerJS re-runs | 0 | above |

Not run, as the handoff gives: `npm test` (the gate), the `progression` measurement, a full Stryker run. The
check of behaviour that the task asks — `progression` identical to `.runs/measure/before-1.md` — is the
orchestrator's; I did not run it.

Manual mutation, for the 824 finding: in `dist/browser/sim/game.js` I replaced
`if (!state.run ||\n        mapRunEnded(state.run) ||` by `if (false ||`, ran `node --test tests/sim/time.test.mjs`:
exit 1, the case "real time without a map run is ignored" failing on the new assertion; restored the file, exit 0.

## Own-work check

The requirement most likely unmet: "Żaden test nie zmienia oczekiwania ani sprawdzenia; zmieniają się tylko ścieżki
importów" — a script that re-points imports in 74 files could have touched other lines. Check:
`git diff -U0 eb2b6410 f4bddf66 -- tests balance scripts src/browser/view | grep -E "^[+-]" | grep -vE "^(\+\+\+|---)" | grep -vE "^[+-]\s*(import\b|\} from |[A-Za-z_]+,?$|type [A-Za-z_]+,?$|\} from \"[^\"]+\";$)"`
printed nothing, and `git diff --stat f4bddf66 HEAD -- tests balance scripts src/browser/view` is empty: no test
changed after the cut, and in the cut only import lines changed. Second: that the rebuild changed no behaviour —
all 1995 tests of `tests/sim` pass before and after it; the `progression` comparison stays the orchestrator's.

## Walk through the running product

The change alters no behaviour a user sees: it moves and rebuilds simulation code with no change of what it
computes, so no walk of `walkthrough.md` applies.

## Choices

- File names `resurrection.ts`, `run-readings.ts`, `landing.ts`, `safe-moment.ts`. Rejected: `nowAndNext` into
  `now-next.ts` (possible once `game.ts` no longer imports it) — it would split the screen's readings the task
  groups, `ruleSigns` going alone. Cost if wrong: a rename and re-pointing of about 20 importers.
- `teamAfterFirstCompletion` and `safe-moment.ts`, as above. Rejected: `settleCompletion` reading the clock through
  an exported `usesAt` (the task forbids it); `requireSafeMoment` in the clock file (wrong part).
- `landUse`/`finishUse` generic over a value holding a landing, so `finishUse` returns the very value it got where
  nothing took hold and `actionLanded` tells an effect by identity, as before. Rejected: copying the landing fields
  out and back, which brings back two copies.
- The commits split into the cut (old bodies of `advanceMinutes` and `minuteBeforePick` kept), the rebuild, the
  comments and the guidelines, so that each step reads alone; the order of the handoff.
- No move ahead of a threshold was needed for the additions: both files stood under 800 and the cut took them to
  about 630 before anything was added.

## Reaches beyond the handoff

- `.the-way/foundations/decisions.md` WAY-365 (the part on two files not using each other's definitions), to read
  "each other's" as a dependency both ways, since the task wants `game.ts` to call the clock file.
- `.the-way/elements/common/way_of_working.md`, "Reading the foundation", and `decision_index.py`, to select the
  entries; `.the-way/task-cycle/skill/foundation_step.md` (named by the method).
- `.the-way/product-guidelines/template.md`, `.the-way/product-guidelines/coding/template.md`,
  `.the-way/product-guidelines/coding/SKILL.md` and `.claude/skills/the-way-maintain-coding-guidelines/SKILL.md`,
  for how a rule of the guidelines is written.
- Decisions D-177, D-66, D-484, D-193, D-213, D-168, D-386, D-240, D-221, D-122, D-335, D-189, D-183, D-489, D-214,
  D-04 (binding sentences through the index; D-221 whole), to classify survivors and quote `decision:` lines;
  invariants `simulation-isolation`, `simulation-inputs`, `minute-span-split`.
- Code read to classify survivors: `understanding.ts` (`discover`, `happened`), `program.ts` (`actionRefusal`,
  `worldRefusal`), `skills.ts` (`practiced`), `body.ts` (`paidNatureEnergy`), `saved-game.ts` (the checks of the
  resurrection, the run, the record, `realMsCarry`), `run-record.ts`, `trip.ts` (`tripLoot`), `first-rule.ts`,
  `programs.ts` (`withCopyProgram`, `reconcileCounts`), the data files `actions.ts`, `balance.ts`, `skills.ts`.

## Working copies

- `.runs/author/` under the worktree: scripts (`imports.mjs`, `repoint.mjs`, `sizes.mjs`, two load probes), logs of
  every check above, copies of the base and final files. Removed whole before returning. Kept in `reports/`:
  `author-repoint.mjs`, `author-stryker-rerun-1.log`, `author-stryker-rerun-2.log`.
- `.runs/author/wt-tests`, a worktree of `eb2b6410` with a junction to the worktree's `node_modules`, for the second
  Stryker re-run: the junction removed first (link only), then `git worktree remove --force` and
  `git worktree prune`; removed.
- `dist/` was rebuilt by `npm run build` and once edited by hand for the manual mutation, then restored and rebuilt.
- My Stryker runs overwrote `.runs/stryker/mutation.json` (the tool's own file); the base survivors stay in
  `reports/stryker-survivors.md`.

## Other places that state what changed

- Searched (over `git ls-files`, `.the-way` left out) for the moved names (`ruleSigns`, `nowAndNext`,
  `resurrectionAt`, `resurrectionHasUse`, `teamAfterDeath`, `usesAt`, `withSaveTime`, `landUse`, `finishUse`,
  `minuteBeforePick`, `mapRunEnded`, `solvingRequirements`, `meetsSolving`, `requireSafeMoment`) beside `game.ts`,
  `game.js`, `run.ts`, `run.js` in prose and comments, for "re-export"/"re-eksport", and in every `.md` file. Found
  and changed: the header of `src/browser/sim/now-next.ts`; the table of `guidelines/coding-simulation-module.md`.
  Found and left, still true: the test headers naming `advanceMinutes` and the commands "of `game.js`", the example
  "Stan i zdarzenia" of `guidelines/coding-simulation-module.md` (`passRealTime`, `advanceMinutes` in `game.ts`),
  `tests/invariants/test_balance_instrument_file_writes.py` (a path list), the `loop2-play` scripts (load
  `withSaveTime` etc. from `game.js`, still there).
- For rows 1–2, searched the guidelines, foundation and instruction files for "re-eksport", "re-export",
  "przenosin", "przeniesieni", "pocię", "po częściach": only the rule `### Size of a function and a file` speaks of a
  move (when to move), and the new rule points to it.
- For row 3, searched "identical result", "nie ma zmieniać zachowania": no other place.
- Code taken over: none merged; the code moved, it was not copied. A repeat I met: `src/browser/sim/loop.ts` holds
  two copies of the guard of a safe moment (`assertMoment`, and the check in `takeEnd`), the same code as
  `requireSafeMoment`; I did not merge them (not code this change takes over; the guard was group B's).

## Defects left uncorrected

- `src/browser/sim/types.ts:23` re-exports ten types of `data/*.ts` and `pieces.ts` (`ArchetypeId`, `ItemId`,
  `MapId`, …), which the new rule of row 1 now forbids for every file of the simulation; about 100 files import
  from `types.js`. Outside the files of this task.
- `src/browser/sim/loop.ts` — `assertMoment` and the check in `takeEnd` repeat `requireSafeMoment`.
- `guidelines/coding-simulation-module.md` has no row for `src/browser/sim/knowledge-seen.ts` (added by the task
  Wiedza); not a file of this task.

## Concerns and questions

1. `types.ts` against row 1 (above): I recommend a small follow-up task that re-points the type imports; with the
   rule written, a reviewer may read the existing re-export as a breach.
2. Row 3 sits in the balance skill, which `AGENTS.md` tells an agent to read only to measure balance; an agent that
   refactors the simulation is not sent there. A line in `AGENTS.md` beside the one about the curves of practice
   would reach it; I did not add it, the row naming the skill file only.
3. The task's count for `run.ts` (769 at `be1c3c1c`) is 779 at `0b061a54`; the cut takes it to 631 either way.

## Unread material

- D-35, D-425, D-248, D-25, D-190, D-71: read through the index of `decision_index.py` (binding sentences and
  *Scope*), not their *Verification*, *Rationale* and *Rejected*; D-221 read whole.
- "the entries about the Wiedza task's `advanceMinutes`/discovery merging that the index names for `game.ts`": not
  read — I did not find them (below).
- `.claude/skills/loop2-balance/SKILL.md`: lines 1–40 and 420–527 read (the header, commands, the section of row 3,
  threads, results, timing); the rest not.
- The importers of `game.js`/`run.js`: re-pointed by script and checked by typecheck and tests, not read whole.

## Searches not found or unclear

- The "entries about the Wiedza task's `advanceMinutes`/discovery merging that the index names for `game.ts`": the
  decision index of `decision_index.py` lists decisions by part, not by file, and a search of `foundations/` for
  `advanceMinutes` and `game.ts` found only D-221's *Verification* and D-35; which index and entries the handoff
  means was unclear.
