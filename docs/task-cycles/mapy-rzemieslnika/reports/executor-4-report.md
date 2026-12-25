# executor-4: slice 4

**Status:** done

## Commits and files
- `0bc43d4d` feat: let a map's data name the archetype that measures it and have the single-map modes play it
- `balance/campaign.mjs` +18 -2
- `balance/check-map.mjs` +2 -2 (comment only; the row already takes its character from the engine)
- `balance/cli.mjs` +21 -14
- `balance/engine.mjs` +21 -6 (`archetypeOf(mapId)`, `buildSkills(spec, archetype)`)
- `balance/loop.mjs` +3 -1
- `balance/trace.mjs` +4 -2
- `src/browser/sim/data/map-defs.ts` +6 (`MapDef.measuredBy`, `RungRow.measuredBy?: never`)
- `tests/balance/measured-archetype.test.mjs` +215 (new)

`src/browser/sim/data/maps.ts`, in *Change*, is not touched: `composeRung` spreads the opener, so a rung takes the field already, and the type refuses it in a rung's row. No map names an archetype.

## Checks
- Test written first, `npm test -- tests/balance/measured-archetype.test.mjs`, with an empty `archetypeOf` stub: exit 1. Failed by assertion or missing refusal: the craftsman cases of sweep/trace and of loop/map check, the command skills, `archetypeOf`, the campaign refusal, the skills of an archetype (a TypeError on the craftsman's branch, which `buildSkills` could not build). Passed already: the two cases without the entry, the campaign that takes such players, and the rung case (the spread). The `check-map` command test was added after the code and was not seen failing.
- same command after the code: exit 0
- `npm run typecheck`: exit 0 (run with the command above)
- `npm test --` each of `tests/balance/{engine,check-map,loop,trace,campaign,cli,agreement}.test.mjs`: exit 0 each (11, 8, 9, 4, 19, 35, 21 passed)
- `npm test -- tests/quality/test_function_and_file_size.py` (background, shared queue): exit 0, 2 tests
- `eslint balance src/browser/sim/data/map-defs.ts tests/balance/measured-archetype.test.mjs`: exit 0; `prettier --check`: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors
- Not run: the full gate (handoff), a `progression` measurement (not asked of this slice).

## Own-work check
Requirement: nothing changes for maps without the entry; the mage's results stay the same to the digit. Check: `reports/executor-4-probe.mjs <root>` runs `sweep`, `loop`, `trace` and `measureRow` on `forest`, `forestDeep`, `forestEdge` and one `campaign` of `edge-daily-best`, once on the worktree and once on a copy of `HEAD`'s `balance/` (with the same `dist/browser` and `tests/sim`); `cmp` of the two outputs: identical, 40851 bytes each. `progression` was not probed.

To rerun: in a directory of its own, `git archive 1757d6a1 balance | tar -x -C <dir>`, copy `dist/browser` to `<dir>/dist/`, `tests/sim` to `<dir>/tests/`, `package.json` to `<dir>/`; then `node <probe> <worktree>` and `node <probe> <dir>`.

## Walk
The change alters no behaviour a user sees in the running product: no map names an archetype and the game reads the field nowhere.

## For later slices
- `runOnce`, `trace` and the loop's start take the archetype from the map's data alone; none takes it as an argument. Zbocze, whose data name none and which the craftsman also measures, needs an override in the slice that measures it.
- `progression` still builds the mage's skills (`balance/character.mjs`, `balance/stock.mjs`), while `runOnce`/`runSeeds` now pick the character by the map. On a map that names the craftsman the two disagree until that slice is made: it has to pass the archetype through. No map of the data names one today.

## Choices
- `archetypeOf` answers the mage for a map the data lack, so the engine's own "no map" refusal still speaks. Rejected: throwing there. Cost if wrong: small.
- `buildSkills` refuses by name a rank of a branch whose skill the archetype lacks; before it would fail with a TypeError. Practice was already refused.
- The campaign's refusal is a plain `Error` like the other refusals of a player description, so the command line prints it with a stack. Rejected: making all of them `UsageError` (outside the slice).
- The `check-map` command test writes its overlay to a temporary directory and removes it, as `tests/balance/cli.test.mjs` does; `guidelines/testing.md` would count a test with files as an integration test, and its list of files was not changed.

## Other places that state what changed
Searched with `rg -U` over tracked files: "new character", "a mage the game", "one mage", "CREATED_ARCHETYPE", "predisposition of", and the instrument near "mage"; and `loop2-balance/SKILL.md` for mage, practice, campaign, check-map.
- Changed, in *Change*: the doc comments of `buildSkills`, `runOnce`, `trace`, `startState`, `measureRow`'s start and the header of `campaign.mjs`.
- Named only, outside *Change*: `.claude/skills/loop2-balance/SKILL.md` and its copy `.agents/skills/loop2-balance/SKILL.md`, line 31 (`campaign`, no word that a map measured by another archetype is refused) and line 68 (`--practice`/`--ranks`, "the character's skills", which are now those of the map's archetype); neither says the modes build the character the map's data name.
- No repeat of code taken over; the two copies of the skills' refusal in `cli.mjs` are now one function, `skillsOf`.

## Unread material
`tests/balance/engine.test.mjs`: read its first 140 lines only. Everything else the handoff names was read.

## Searches not found or unclear
none

## Reaches beyond the dispatch
- D-425 (`foundations/decisions.md`): the thresholds of size, before adding to `balance/cli.mjs` (766 lines of code before).
- `src/browser/sim/data/maps.ts`, `archetypes.ts`, `balance/character.mjs`, `balance/overlay.mjs`, `skillProgress` in `src/browser/sim/skills.ts`, `createCharacter` in `game.ts`: how a map is composed and a character built.

## Working copies
`.runs/executor-4/` (base copy of `balance/` with `dist/browser` and `tests/sim`, the probe and its outputs) and the logs `.runs/executor-4-*.log`: removed. The probe is kept as `reports/executor-4-probe.mjs`.
