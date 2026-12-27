# Report — executor of slice 24

**Status:** done

## Commit and files

Commit `2035597f`, on base `4e64ef27`. Added / removed lines:

- `balance/character.mjs` 19 / 3
- `balance/craftwork.mjs` 4 / 1
- `balance/ore-things.mjs` 46 / 0 (new)
- `balance/progression.mjs` 35 / 8
- `guidelines/coding-balance-instrument.md` 1 / 0
- `src/browser/sim/data/map-defs.ts` 7 / 0
- `src/browser/sim/data/maps.ts` 4 / 0
- `stryker.config.json` 1 / 0 (the new sim test in `tap.testFiles`, beyond *Change* as the handoff gives)
- `tests/balance/ore-mark.test.mjs` 374 / 0 (new)
- `tests/sim/ore-mark.test.mjs` 26 / 0 (new)

## What was made

- The mark is `withoutOreThings?: true` in `MapDef` and `withoutOreThings?: never` in `RungRow`. It stands on `forestPack`, `forestLair`, `forestRavine` and `deadZone`; `composeRung` needed no change, since a rung spreads its opener.
- `existsOnMap` (`balance/craftwork.mjs`) gives no thing of ore on a marked map, for any archetype. The take list, the gear, the fangs of enchantments, the raw list and the things a candidate stands with all go through it, so they are cut before an ingredient is opened.
- `wornFromStock` (`balance/character.mjs`) takes `withoutOre`: it cuts the list, the gear named, the chest and its pieces.
- `withOpenerOf` (`balance/progression.mjs`) plays both maps without things of ore where either has the mark, from the stocks already brought out. Where only the opened map has it, the opener is played again.

## Checks

Failing runs first:

- `npm test -- tests/sim/ore-mark.test.mjs` before the data had the mark: exit 1, assertion `[]` against the ten maps. After: exit 0.
- `npm test -- tests/balance/ore-mark.test.mjs` with `leavesOutOre` answering `false`: exit 1, 7 of 8 failed. Six failed on their assertions; the way-round test failed then on a fault of its own set-up (a program the game refuses), which I corrected.
- With the finished tests I broke the code five ways, one at a time, each run exit 1, and restored it: the chest not filtered (4 tests fail, the way round among them); the opener not played again (2); `existsOnMap` without the mark (1); the candidate's program not cut (1); the mark never read (7, the way round among them). Restored: exit 0, 8 pass.

Passing, on the committed state:

| Command | Exit | Result |
| --- | --- | --- |
| `npm test -- tests/sim/ore-mark.test.mjs` | 0 | 1 pass |
| `npm test -- tests/sim/data.test.mjs` | 0 | 81 pass |
| `npm test -- tests/balance/ore-mark.test.mjs` | 0 | 8 pass |
| `npm test -- tests/balance/progression-character.test.mjs` | 0 | 21 pass |
| `npm test -- tests/balance/craftwork.test.mjs` | 0 | 23 pass |
| `npm test -- tests/balance/progression.test.mjs` | 0 | 38 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | 1 test, OK |

Also:

- `heavy.py --free 10 -- node --test --test-concurrency=6` over all of `tests/balance/*.test.mjs` and `tests/sim/` `ore-mark`, `data`, `ore-maps`, `order-data`: 444 pass, 0 fail, 1 min 58 s. It ran just before the commit; after it only one `decision:` comment line of `tests/balance/ore-mark.test.mjs` changed. Free memory was not sampled during the run; before and after it stood at 16 to 17 GB, and no test failed for time or memory.
- `npx eslint` on `balance/*.mjs` and the changed data and test files, `npx prettier --check` on the same, `node tests/quality/eslint-size-rules.mjs`: exit 0, nothing over a threshold.
- The first run of the foundation check failed (exit 1) on that comment line: its quotation did not begin a sentence of D-982. It now quotes the whole sentence.
- The types: a throwaway file given to `tsc` was refused for a rung's row with the mark and for a map with `withoutOreThings: false`, and accepted for `true`. No permanent test holds this; the build's type check does.

Not run: the full suite (the cycle's run), `tests/quality` as a whole, the mutation tool (the reviewer's run), and a measurement of every map.

No check ran longer than 15 minutes.

## Own-work check

- **Requirement most likely missed:** where no program names a thing of ore, every result stays as it is.
- **Check:** `node balance/cli.mjs progression --maps forestPack,forestLair,forestRavine,deadZone,deadZone2 --seeds 1-60 --jobs 2 --out <file>`, on the commit and with `balance/` and `src/` put back to `4e64ef27`. No reference program names ore, a pickaxe or a whetstone today.
- **Result:** the two outputs are byte for byte the same (`cmp` exit 0), 8 min 39 s and 8 min 33 s. It covers Las — głębiej with Las — wataha, the one pair of today where only the opened map has the mark.
- **Limit:** 60 seeds and five maps, not all maps on 500. The number of counts was not compared there. A test holds that the opener is not played again where no program that counts on it names a thing of ore.

**Saved results:** the values stay, but results saved in a `--saved` directory before this commit will be counted anew. The key of a saved result holds the code of the whole instrument and the data of the maps played (D-981), so any slice that touches `balance/` does this.

## Walk

The change alters no behaviour a user sees: the game reads the mark nowhere, and the balance instrument is a tool of development.

## Choices

- **The program of a marked map is cut also when that map is run for the stock of a later map** (`sourceOf`). The section does not name this case. The chest of a fed attempt can hold things of ore for a later unmarked map, and the marked map's program would take them there. Rejected: leaving it, so that one map is played with ore as a candidate and without it when measured. Cost if wrong: one condition. A program with nothing to cut gives equal data, so equal starts stay shared.
- **The opener is played again only where a program that counts on it names a thing of ore.** Rejected: always, which gives the same result but in a full measurement counts the opener twice.
- **What `--gear` puts on by hand stays**, a thing of ore too. D-982 speaks of the gear and the list of a program and of the chest, and `--gear` is the caller's word. Such a piece put off for the program's own goes into the chest after the filter, so a take list could take it. Cost if wrong: one more filter in `wornFromStock`.
- **`leavesOutOre` takes the data of a map and not an identifier**, so `balance/ore-things.mjs` reads no table of maps and the judged list in `tests/balance/fingerprint.test.mjs` stays as it is.
- **In the test of the way round the material is made up.** A mage cannot extract, and ore of the craftsman's maps reaches the mage only with slice 25, so an overlay puts the mark of extraction on a bandage, which a mage makes and brings out. The other cases take a stock written by hand, so slice 25 should not move them.

Adaptations of section 4: none. Changed invariant tests: none.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-956 — how ore reaches the mage's stock after this slice, so that the tests hold then too.
- The plan's section of slice 25 — for the same reason.
- `balance/stock.mjs`, `counted-programs.mjs`, `program-needs.mjs`, `fingerprint.mjs`, `lines.mjs`, `threads.mjs`, `overlay.mjs`, `engine.mjs` (in part) — callers and the key of a saved result.
- `src/browser/sim/data/items.ts` (in part), `extraction.ts` (in part), `archetypes.ts` (in part), `map-rows-ore.ts` — the mark of extraction and who can extract.
- `tests/balance/fingerprint.test.mjs`, `quick-progression.test.mjs`, `progression-archetype.test.mjs` (in part) — the shapes of the tests.

## Working copies

`.runs/executor-24/` in the worktree held logs, an edit script, kept copies of three files and the two outputs of the comparison; it was removed. No worktree was made: for the base run `balance/` and `src/` were put back to `4e64ef27` in this worktree after the commit and then restored, and `git status` was clean after it.

**Other places that state what changed:** searched `things? of ore`, `rzeczy z rudy`, `withoutOreThings`, `existsOnMap`, `takes the opener's stock`, `of ore`, `extraction alone` over the tracked files without `.the-way`. In my *Change* the comments of the four files of `balance/` were brought up to date. Outside my *Change*, named only:

- `foundations/decisions.md`, D-438 and D-982, *Verification*: both say that no test checks this. Tests now hold the marked maps (D-438) and the two sentences of the third paragraph of D-982.
- `.claude/skills/loop2-balance/SKILL.md` and its copy `.agents/skills/loop2-balance/SKILL.md`, section "What a reference program names": they say nothing of the mark, and "The comparison of a map of the mage with its opener takes the opener's stock" does not say that things of ore leave it, nor that the opener may be played again. Slice 33 changes these skills.

Code taken over: none.

**Unread material:** `balance/engine.mjs`, `src/browser/sim/data/maps.ts` and `foundations` beyond the named entries only in part; of `maps.ts` I read the composing functions and the rows I changed. `tests/balance/craftwork.test.mjs` and `progression-character.test.mjs` in part.

**Searches not found or unclear:** none

## Problems observed

- In the comparison above, on 60 seeds, the line on usable rules names one failure, Martwa strefa (D-488). It stands in the base's output too, so it is not of this slice. Not looked into; a guess: the best program on 60 seeds may differ from the one on 500.
