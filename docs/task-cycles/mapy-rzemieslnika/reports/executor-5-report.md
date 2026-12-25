# executor-5 report — slice 5

**Status:** done with concerns

Concerns: (1) `balance/program-needs.mjs` is in the plan's *Change* and was not changed (see *Choices*); (2) two files I changed were read only in part (see *Unread material*); (3) the stock runs of `balance/stock.mjs` still build every candidate as the mage and give no stone, which a later slice has to wire.

## Commit and files

- `cdd3b363` feat: :sparkles: name the archetype of each reference program and build the craftsman his things and his stone from the stock

| File | Added | Removed |
|---|---|---|
| `balance/character.mjs` | 91 | 45 |
| `balance/craftwork.mjs` | 57 | 28 |
| `tests/balance/craftwork.test.mjs` | 130 | 34 |
| `tests/balance/fingerprint.test.mjs` | 4 | 2 |
| `tests/balance/measured-archetype.test.mjs` | 13 | 0 |
| `tests/sim/reference-programs.mjs` | 57 | 1 |

## What was made

- `REFERENCE_PROGRAM_ARCHETYPES` beside `REFERENCE_PROGRAM_MAPS`: all 47 programs name `elementalMage`; the header says a program counts only for that archetype.
- `character.mjs`: `skillsFor(program, practice, named, archetype)`, `gearOnMap(gear, mapId, archetype)`, `namedList(take, gear, mapId, archetype)`, `rawNamedList(take, gear, mapId, enchanted, archetype)`, `standingThings({ ..., archetype })`, `wornFromStock(stock, { list, gear, enchanted, mapId, archetype }, gear)`. Every archetype defaults to `CREATED_ARCHETYPE`, so `progression.mjs` and `stock.mjs` measure with the mage as before.
- `craftwork.mjs`: `isCraftsmanThing(item)` (a thing some archetype cannot make), `givenTo(mapId, archetype, maps)` (one stone for a character without nature energy where no earlier map lays stone at a density above 0); `rawListOf(list)` and `makeFromStock(stock, list)` open and make the craftsman's things for any measured character. `existsOnMap` and its quoted line are unchanged; `JUDGED_USES` gained the line of `givenTo`.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/balance/craftwork.test.mjs`, test written first, before the code (empty `givenTo` stub) | 1 | 11 passed, 12 failed on assertions: the 8 existing cases of `rawListOf`/`makeFromStock` (their calls no longer pass an archetype) and 4 new cases. The fifth new case, the mage unchanged, passed already, as it should |
| `npm test -- tests/balance/craftwork.test.mjs`, after the code and again after the last comment reflow | 0 | 23/23 |
| `npm test -- tests/balance/measured-archetype.test.mjs` | 0 | 12/12 |
| `npm test -- tests/balance/progression-character.test.mjs` | 0 | 21/21 |
| `npm test -- tests/balance/gear.test.mjs` | 0 | 8/8 |
| `npm test -- tests/balance/pieces.test.mjs` | 0 | 10/10 |
| `npm test -- tests/balance/craftsman-start.test.mjs` | 0 | 2/2 |
| `npm test -- tests/balance/fingerprint.test.mjs` | 0 | 19/19 |
| `npm test -- tests/balance/progression.test.mjs` | 0 | 38/38 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx prettier --check balance tests/balance tests/sim/reference-programs.mjs` and `npx eslint` on the same | 0 | |

The batch ran before the last comment-only reflow of `craftwork.mjs` and `character.mjs`; only `craftwork.test.mjs` was rerun after it. No check ran over 15 minutes.

Not run: the full gate (the handoff forbids it here); `tests/quality` (not in the slice's *Checks*); no `progression` measurement (the cycle's, needed before the merge because `reference-programs.mjs` changed).

## Own-work check

Requirement most likely not met: "For the mage every function gives today's result." Check: a copy of `balance/`, the reference programs and `dist` at the slice's base, compared with the head for `skillsFor`, `namedList`, `rawNamedList`, `standingThings` and `wornFromStock` (default archetype) over all 47 programs on every map, with a chest of 40 of every item without a recipe and 5000 practice of eleven mage skills. Result: 1363 pairs compared, 0 differing. A second probe: over all 29 items, `isCraftsmanThing(item)` equals `isWorkOfAnother(item, "elementalMage")` for every one.

## Walk

The slice alters no behaviour a user sees in the running product: it changes the balance instrument's library functions and test data, and the mode `progression` still measures with the mage.

## Choices

- **`rawListOf` and `makeFromStock` lost their archetype argument.** Which things the instrument makes does not depend on who is measured; with the measured archetype passed in, a craftsman would get none of his own things. Rejected: keeping an ignored argument. Cost if wrong: two signatures and their test calls.
- **`program-needs.mjs` unchanged.** It never read `CREATED_ARCHETYPE`, and nothing of this slice needs a program's archetype read there; `checkEnchanted` still asks what a mage at the first level can put in (D-794). Rejected: an unused reader of the archetype. Cost if wrong: the reader is added by the slice that counts programs by archetype.
- **`skillsFor` drops practice of a lacking skill only for an archetype other than the mage.** The mage is still refused by name, as today. Rejected: dropping it for every archetype (changes the mage). Cost if wrong: one condition.
- **The stone is decided in `givenTo` (craftwork) from `mapId` and the archetype**, put into the chest before the things are made, and subtracted from what `rawNamedList` asks the stock for. It reaches a map run only where the program's list „Zabierz" takes the stone or the flint made from it. Rejected: putting it straight into the backpack past the trip plan. Cost if wrong: `wornFromStock` and one program.
- **Changed existing tests:** in `craftwork.test.mjs` only the calls of the two functions lost the argument; no expected value changed. Cause: the slice's requirement that the craftsman's things are made for the craftsman too.

## For a later slice (not done here)

- `seedRunsOf` in `balance/progression.mjs` must pass `mapId` (the measured map, not `listMapId`) and `archetype` to `wornFromStock`; `programStocksInput`, `feedOf` and `candidatesOf` must pass the archetype to `rawNamedList` and `standingThings`.
- `balance/stock.mjs` calls `skillsFor` with no archetype and `stockState`/`makeState` build the mage; a candidate craftsman on Zbocze (fed or from an empty chest) is given no stone there. Whether the candidate runs get it is that slice's to settle.
- `gameMaterial` in `balance/fingerprint.mjs` digests program, map and needs, not the archetype; once counting reads `REFERENCE_PROGRAM_ARCHETYPES`, it has to.

## Other places that state what changed

Searched the files git lists (without `.the-way` and `assets`) for "another archetype", "measured archetype", "measured mage", "for the mage alone", "craftsman's things", "things of another archetype", "map it is written for". Changed, in my *Change*: the headers of `balance/craftwork.mjs`, `balance/character.mjs`, `tests/sim/reference-programs.mjs`, `tests/balance/craftwork.test.mjs`, and the `JUDGED_USES` comment of `tests/balance/fingerprint.test.mjs`.

Named only, outside my *Change*:

- `.claude/skills/loop2-balance/SKILL.md:221-229` and its copy `.agents/skills/loop2-balance/SKILL.md` at the same lines: say a program names its map; they do not say it also names an archetype in `REFERENCE_PROGRAM_ARCHETYPES`.
- The same two files, lines 267-281 ("The craftsman's things") and 290-296 ("Stock runs"): state that the things stand only after the meeting map, true for the mage alone; nothing says what a craftsman gets or that he is given a stone.
- `balance/progression.mjs:25-29` (header): "on that map and before it, it is neither gathered for nor made", true for the mage's measurement alone.

## Reaches beyond the dispatch

- `balance/engine.mjs` (`buildSkills`, `makeState`, `buildGear`), `balance/progression.mjs` (lines 1-400), `balance/stock.mjs`, `balance/fingerprint.mjs` (lines 440-500): to see the callers of the changed functions.
- `src/browser/sim/data/maps.ts` (search for stone and figure rows): which maps lay stone.
- D-425 and `tests/quality/eslint-size-rules.mjs`: size of the file of reference programs.
- D-560, D-468, D-448, D-982: what "for its flint" and the craftsman's candidates mean.
- `task.md`, a search for stone and flint lines beyond the passage given: what the one stone is for.

## Working copies

`.runs/executor-5/base/` (files of the slice's base and a copy of `dist`, with `compare.mjs` beside it) under the task's worktree; removed with the whole `.runs/executor-5/`, together with my logs and edit scripts that stood directly in `.runs/`.

## Unread material

- `tests/sim/reference-programs.mjs` (in my *Change*): read lines 1-200 and 1440-1626 and a search of its exports and headings; lines 201-1439 (program bodies) not read. The edits are the header, the new table and nothing inside a program.
- `tests/balance/fingerprint.test.mjs` (in my *Change*): read lines 740-856 and searched; the rest not read.
- `guidelines/testing.md:156-283`: not named by the dispatch, not read. Everything the dispatch names was read.

## Searches not found or unclear

- The plan says `balance/program-needs.mjs` takes the measured character's archetype "in place of `CREATED_ARCHETYPE`"; the file has no `CREATED_ARCHETYPE`.
