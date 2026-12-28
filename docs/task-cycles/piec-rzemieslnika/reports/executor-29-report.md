# Report of the executor of slice 29

**Status:** done with concerns

## Commits and files

`df15e014` on `task/piec-rzemieslnika`, base `a11b7f09`.

| File | Added | Removed | In the slice's *Change* |
| --- | --- | --- | --- |
| `balance/craftwork.mjs` | 20 | 4 | yes |
| `tests/balance/craftwork.test.mjs` | 80 | 1 | yes |
| `balance/character.mjs` | 13 | 2 | no |
| `balance/progression.mjs` | 18 | 7 | no |
| `balance/progression-text.mjs` | 17 | 0 | no |
| `tests/balance/fingerprint.test.mjs` | 1 | 0 | no |

`balance/ore-things.mjs` and `guidelines/coding-balance-instrument.md`, both in *Change*, are not changed: the
rule needed nothing of ore, no file of the part was added and no sentence of the guideline became false.

## What was made

- `withinReachOfWork(item, mapId, maps)` in `craftwork.mjs`: a thing whose recipe names a `workplace` is made
  only for a map standing after the first map whose data hold that key. `existsOnMap` asks it for both
  archetypes. No word for the sword or the furnace stands in the code.
- The report line D-1001 asks for: `programRow` marks a row with `outOfReach` (`outOfReachThings` in
  `character.mjs`), and `outOfReachLine` in `progression-text.mjs` writes "Cannot be made, the map not standing
  after the first one with the place of work: <map>, <label>: miecz." under the first table.

## Checks

- Tests written first: `npm test -- tests/balance/craftwork.test.mjs`, exit 1, both new tests failed on their
  assertions (`elementalMage on slopeGully`: a sword was worn; no "Cannot be made" line). A run before that
  exited 1 on a wrong import in the test (`REFERENCE_PROGRAM_NEEDS` taken from `program-needs.mjs`), fixed
  before the failing run that counts. The first run after the code exited 1 on a wrong pattern of my test
  (a space where the line has a comma), fixed; then exit 0.
- `npm test -- <file>` under `tests/balance/`, exit 0 each: `craftwork` (31), `extraction-stock` (14),
  `ore-mark` (8), `progression-archetype` (15), `progression-character` (21), `quick-progression` (10),
  `cli` (36), `progression` (38), `lines` (13), `saved-progression` (6), `threads` (10),
  `measured-archetype` (12).
- `npm test -- tests/balance/fingerprint.test.mjs`: exit 1 (18 pass, 1 fail), then exit 0 (19) after the change
  below. The failure was mine: the test lists by hand the lines of loaded files that read the whole maps
  table, and `withinReachOfWork` is a new one.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0.
- `npx prettier --check balance tests/balance`, `npx eslint balance tests/balance/craftwork.test.mjs`,
  `node tests/quality/eslint-size-rules.mjs` (0 over a threshold): exit 0.
- Not run: the full gate and `tests/quality` as a whole (the cycle's run); no measurement of maps (no map
  added or changed).

## A changed test

`tests/balance/fingerprint.test.mjs`, `JUDGED_USES`: added the line of `withinReachOfWork`. Cause on the side
of the requirement: D-1001 has the instrument read the order of the maps. Judgement: the answer goes into the
things that stand on a map and so into the start of a map run, as that of `existsOnMap`, which the list's
comment already covers ("those of the craftwork read the order of the maps"); the row field it also feeds is
computed anew and is no saved result. The reviewer should confirm this.

## Own-work check

Requirement most likely unmet: "names neither the sword nor the map". Check:
`grep -niE "sword|furnace|miecz|piec"` over the added lines of `balance/`: no match. The second risk, a rule
holding for one archetype alone, is held by the first new test, which loops over both.

## Walk through the running product

No behaviour a player sees changes: the change is in the developer's balance instrument. With today's
reference programs its output does not change either, since `slopeFurnaceSword` makes the sword by a rule and
names it neither in its take list nor in its gear, so no walk was made.

## Concerns

1. **The goal's sentence on the maker's level does not fit the code or D-477.** "The level of the maker is that
   of the craftsman's practice in „Praca przy piecu”, as for other made things": other made things use no
   level, `makeOne` takes `pieceOfKind` (middle of each interval, no maker), and D-477 says "with no branch and
   no chance". I followed "as for other made things" and changed nothing: a sword has its middle numbers
   (damage 18, 40 blows). If the practice level was meant, D-477 has to change. Cost if wrong: the measured
   sword lacks the level's bonus (D-472).
2. **The *Change* list was too short.** "The report says that it cannot be" has no existing mechanism, so it
   needed `progression.mjs`, `progression-text.mjs` and `character.mjs`. `progression.mjs` stays under the
   size threshold.

## Choices

- The report line stands only for things with a place of work; the things D-982 leaves out stay silent. Rejected:
  a line for every left-out thing, which no requirement asks for. A sword on a map after the furnace map that
  leaves ore out is left out silently by D-982, as before.
- With no map holding the place, the thing is made nowhere. Rejected: an error as for a missing meeting map.
- A thing with a place of work used as an ingredient of another would still be made inside that other thing
  (`makeOne` asks no map). No recipe of the data does so; not handled.

## Reaches beyond the dispatch

`balance/craftwork.mjs` callers in `progression.mjs` and `progression-text.mjs` (read by ranges, to place the
report line); `src/browser/sim/pieces.ts` (the numbers of a made piece); the D-1001 entry in
`foundations/decisions.md` (the handoff's row 33 names it); `tests/quality/eslint-size-rules.mjs` (threshold);
`tests/balance/fingerprint.test.mjs` around the failing test and the D-981 entry.

## Other places that state what changed

Searched: phrases "craftsman's thing", "work of another archetype", "craftsman alone makes", "names no item"
outside `.the-way` and `foundations/`, and `existsOnMap`.

- Changed, in files I edited: the header comments of `balance/craftwork.mjs`, `balance/character.mjs`
  (outside *Change*), `balance/progression.mjs` (outside *Change*), and the comment of `renderProgression`.
- Named only, outside *Change*: `.claude/skills/loop2-balance/SKILL.md:304-316` and `:336-340` with the copy
  `.agents/skills/loop2-balance/SKILL.md`: "A craftsman's character gets its things so on every map" no
  longer holds for a thing made at a furnace, and the section does not speak of the new report line. A later
  slice of the plan changes this skill; I did not see whether it covers these lines.
- D-477's statement is narrowed by D-1001, which records it.

## Unread material

- `balance/extraction-stock.mjs`, `balance/character.mjs`: read whole. `guidelines/`: the three read whole.
- Task item 9, D-477, D-438, part map balance-tools: read at the handoff's current ranges.
- `none` otherwise.

## Searches not found or unclear

- No mechanism of the report for "cannot be made" existed, though the goal reads as if it did (concern 2).
- The sentence on the maker's level (concern 1).

## Working copies

No copy of the tree was made. `.runs/executor-29/` held a test batch script and its logs, and a few logs and
throwaway edit scripts stood directly in `.runs/`; all are removed.
