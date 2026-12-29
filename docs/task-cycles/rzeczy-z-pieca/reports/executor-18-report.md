# Report — executor of slice 18

**Status:** done with concerns

The slice's measure passes with the iron pickaxe at 50 uses, so `src/browser/sim/data/items.ts` is unchanged. The concern is a tie on `slopeFurnace` with „Bogata żyła” for a pickaxe made by a maker of the fourth level (below).

## Files and commit

- `tests/sim/iron-pickaxe-ore.test.mjs` — new (+154, -0).
- Commit `cf10ebb8e` test: :white_check_mark: hold that sharpening the iron pickaxe pays on the older ore maps. Not pushed.

## Measurement (500 seeds)

Engine seeds 1-500 of the balance instrument (`balance/engine.mjs` `runSeeds`), cap 4000 game minutes, craftsman, practice toolCrafting 46, smallItemGathering 666, eating 273, fireStriking 127 (no extraction practice). The iron pickaxe is in the main hand with no wear, the other gear and the branches as `REFERENCE_PROGRAM_NEEDS` of the map's program plus „Ostrzenie”; „Hartowanie” in full gives the piece 10 more uses. Programs: `slopeGullyOre`, `slopeGullyNineOre`, `slopeFurnaceSword`, rewritten to put on and sharpen the iron pickaxe; "without" drops every sharpening rule. Script: `reports/executor-18-measure.mjs` (arguments: uses, number of seeds; its relative imports work from a directory two levels below the worktree root, e.g. `.runs/executor-18/`).

Iron pickaxe at 50 uses (the middle number, which the gear of the instrument gives):

| Map | Branches | With sharpening | Without |
|---|---|---|---|
| slopeGully | none more | 45.0 % | 10.4 % |
| slopeGully | Hartowanie | 45.4 % | 18.4 % |
| slopeGully | Bogata żyła | 48.0 % | 45.4 % |
| slopeGully2 | none more | 44.4 % | 1.6 % |
| slopeGully2 | Hartowanie | 44.8 % | 7.6 % |
| slopeGully2 | Bogata żyła | 47.0 % | 40.8 % |
| slopeFurnace | none more | 31.4 % | 0.0 % |
| slopeFurnace | Hartowanie | 31.4 % | 6.8 % |
| slopeFurnace | Bogata żyła | 50.4 % | 36.8 % |

## Concern: a maker of the fourth level

D-959's rationale measured the pickaxe of a maker of the fourth level. The row's draw moves the middle by 2 uses a level up to the fourth, so such an iron pickaxe has a middle of 56, not 50. Runs with 56 and with 59 as the base number gave identical figures:

| Map | Branches | With | Without |
|---|---|---|---|
| slopeGully | none / Hartowanie / Bogata żyła | 45.4 / 45.4 / 48.0 % | 18.4 / 27.0 / 47.4 % |
| slopeGully2 | none / Hartowanie / Bogata żyła | 44.8 / 45.0 / 47.0 % | 7.6 / 14.4 / 42.0 % |
| slopeFurnace | none / Hartowanie | 31.4 / 31.4 % | 6.8 / 19.8 % |
| slopeFurnace | **Bogata żyła** | **50.4 %** | **50.6 %** |

On `slopeFurnace` with „Bogata żyła” the two are level (one map run of 500 the wrong way). Lowering the uses within the floor does not remove this, by arithmetic and not by a run: an extraction takes 10 uses, so a middle of 51 to 60 (base 45 to 54 plus 6) gives six attempts alike; only a base of 44 or less would give five. The draw of ±3 around 50 also gives pieces of 51-53 uses from a first-level maker.

**Question for the orchestrator:** is the measure with the middle number of the kind (50) enough? Recommended answer: yes. It is what the slice's Goal asks (the pickaxe in the gear of the measurement) and what the instrument takes for a made thing (no branch, no chance); the floor of 45 cannot change the level-4 result, so the only other way is a question to the human about the floor, the draw or the map.

## The test and its seeds

`tests/sim/iron-pickaxe-ore.test.mjs`: for each of the 3 maps and 3 settings, more of the 60 seeds (real times `1760000000000 + 1..60` of the game's `send`, up to 4000 minutes) are solved with sharpening than without. It carries `decision: D-959` with the sentence on the iron pickaxe. Solved of 60, with / without:

| Map | none more | Hartowanie | Bogata żyła |
|---|---|---|---|
| slopeGully | 25 / 3 | 25 / 6 | 27 / 23 |
| slopeGully2 | 24 / 0 | 24 / 2 | 27 / 20 |
| slopeFurnace | 13 / 0 | 13 / 3 | 33 / 20 |

With 6 more uses (the level-4 middle) all nine comparisons still pass on these seeds (slopeFurnace Bogata żyła 33 / 25), so the tie of the 500-seed run does not show on them.

The test was not written ahead of a code change (the behaviour already held) and was not seen failing; it is no invariant test.

## Checks

- `node scripts/build.mjs` (queue) — exit 0.
- `node --test --test-concurrency=2 tests/sim/iron-pickaxe-ore.test.mjs` (queue) — 9 pass, 0 fail, about 31 s.
- `node --test --test-concurrency=2 tests/sim/furnace-long-slope.test.mjs tests/sim/iron-pickaxe.test.mjs` (queue) — 6 pass, 0 fail. The measurements of `slopeLong` were not otherwise rerun, since the uses did not change.
- `python -B .the-way/elements/common/foundation_check.py`, after `git add` — 0 errors.
- `npx prettier --check` and `npx eslint` on the new test — exit 0.
- The plan writes the first three as `npm test -- <file>`; I ran `node --test` on the build instead, to hold 2 processes. Mismatch of form only.
- Not run: the whole gate, `tests/quality` (size rule among them), Stryker.

## Own-work check

Requirement most likely unmet: „sharpening still pays” for the pickaxe a player really holds, which may have more uses than the middle 50. Checked with 56 and 59 on 500 seeds: it holds in 8 of 9 cases and is level in one (above).

## Walk

The change adds a test only and alters no behaviour a user sees.

## Choices

- The iron variants of the programs are built in the test, not added to `tests/sim/reference-programs.mjs` (named in the Change): a registered program would enter the instrument's choice of best programs and its program list. Cost if wrong: the variant moves to that file.
- Each variant keeps the rules for the plain pickaxe behind the iron ones, so the gully programs still make a new pickaxe when the iron one breaks („the same program without sharpening”). `slopeFurnaceSword` has no rule that makes one, and its rope is the sword's.
- The test uses the game's `send`, as the other simulation tests do, not the balance engine: no test in `tests/sim` imports `balance/`.
- Practice as `tests/sim/furnace-program.test.mjs` writes it, for all three maps.

## Reaches beyond the dispatch

- `balance/engine.mjs`, `balance/craftwork.mjs`, `balance/character.mjs` (head), `tests/sim/furnace-long-slope.test.mjs`, `tests/sim/iron-pickaxe.test.mjs` (head) — how the instrument builds the gear and how the neighbouring tests set up a character.
- `src/browser/sim/pieces.ts`, `data/map-rows-ore.ts`, `data/map-rows-furnace.ts`, `data/branches-of-*.ts` — the numbers of a piece, the maps and the branches' ranks.

## Working copies

`.runs/executor-18/` (measurement script and a printing copy of the test) — removed; the script is kept as `reports/executor-18-measure.mjs`. No queued or running command is left.

## Other places that state what changed

none

## Unread material

`.runs/task-cycles/rzeczy-z-pieca/task.md` — only the passages the handoff copies. Everything else named was read (the-way's `foundations` entry D-959 whole; the three guideline files).

## Searches not found or unclear

- The handoff's measure speaks of „the pickaxe in the gear” without saying which numbers the piece carries (middle of the kind, or a level-4 maker's as in D-959's own measurement); see the question above.

## Problems observed

- A first run of the measurement script stopped with `ProgramCheckError: an identity is duplicated`: a program with copied rules needs new rule ids. Fixed in the script and the test.
