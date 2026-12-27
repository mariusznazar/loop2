# Report — executor of slice 25

**Status:** done with concerns (one test file changed outside *Change*; two foundation sentences and one skill sentence now out of date, named below).

## Commits and files

- `0f64bb90` feat: bring out the ore of the mage's stock from the craftsman's maps with ore

| File | Added | Removed |
|---|---|---|
| `balance/extraction-stock.mjs` (new) | 228 | 0 |
| `balance/progression.mjs` | 57 | 34 |
| `balance/progression-text.mjs` | 26 | 10 |
| `guidelines/coding-balance-instrument.md` | 1 | 0 |
| `tests/balance/extraction-stock.test.mjs` (new) | 420 | 0 |
| `tests/balance/ore-mark.test.mjs` (outside *Change*) | 5 | 2 |

`balance/stock.mjs` is unchanged. No `tests/sim` file was added, so `stryker.config.json` stays as it is.

## Checks

| Command | Exit code |
|---|---|
| `node --test tests/balance/extraction-stock.test.mjs`, before `progression.mjs` used the new file | 1: 4 of 8 failed, the first by its assertion (stock not complete) |
| `npm test -- tests/balance/extraction-stock.test.mjs` | 0 (10 tests) |
| `npm test -- tests/balance/progression-archetype.test.mjs` | 0 |
| `npm test -- tests/balance/progression-feed.test.mjs` | 0 |
| `npm test -- tests/balance/progression.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `node --test --test-concurrency=6 tests/balance/*.test.mjs` through the queue with `--free 10`, 106 s, about 17.5 GB free at its end | 1: 358 of 359 passed; the one failure is described below |
| `npm test -- tests/balance/ore-mark.test.mjs`, after its fixture was changed | 0 |
| ESLint and Prettier on `balance` and `tests/balance`; `tests/quality/eslint-size-rules.mjs` | 0; nothing over a threshold |
| `node --test --test-concurrency=6 tests/balance/*.test.mjs` again on the committed code, 112 s | 0: 359 of 359 |
| `node --test tests/balance/ore-mark.test.mjs` on the base `2035597f` | 0 (8 tests) |
| `node balance/cli.mjs progression --maps slope,forestGlade,forestRavine --seeds 1-10 --jobs 2 --programs forestBest,forestDeepBest,forestBandages,slopeStoneCarrier,slopeFlintCamp,forestGladeRopes,slopeScreeHatchets,ravineClub`, on the change and on the base | 0 and 0; the same text, 850 map runs and 325 stock attempts counted in both |

Not finished: a comparison of the whole results by `measureProgression` on seeds 1-3 with every program, on both codes, stopped after about 11 minutes, and the command above with every program on seeds 1-20, stopped after about 10 minutes. They were too large for the check they stood for; the smaller command above took their place.

Breaks made for a moment and restored: the runs of one part alone, no cap at the count of the list, completeness of one part alone, ore left in the fill target, and a supplier the mage measures too. Each failed at least one new test. Leaving out the condition that a supplier's runs are those of the same archetype was not caught before the test of the supplier was added; that condition and the one tested overlap while the game has two archetypes.

### The test that failed after the change

`tests/balance/ore-mark.test.mjs`, "a map is compared with its opener without things of ore on both where either of them has the mark", passes on the base and failed here. It compares the full measurement with the quick one, and its fixture put a hand-written stock in place of the whole stock in the full one but in place of each stock attempt in the quick one. Since D-956 a list with ore is split between those two places, so the two summaries differed in `stockComplete` and `stockParts`. The fixture now puts the same stock in at the same place in both (`programStocksBy`). No assertion and no expected value changed. On the base its file passes.

## Own-work check

The requirement most likely missed: a list with no ore asks for exactly the runs of today. The test "a list with no ore asks for the runs it asks for with no map of ore…" compares the chunks asked with those `stockSteps` itself gives for the unsplit list, and checks that no map of the craftsman is measured where no program asked for ore. It passes.

## Walk

The change alters what the command `balance progression` can print only for a mage's program that names a thing of ore, and no reference program does. So the new line of the report cannot be seen in the running command; it was read on the made-up maps of the test:

> Open: 10 manual runs, the materials taken by extraction from Gully fed by manual runs of Scree and the rest from Larder

| Case | By what | Verdict |
|---|---|---|
| Today's maps give the same tables as before | `balance progression` on this computer (Windows, Node), base and change | right: the text is the same to the letter, on Zbocze, Las — polana (the craftsman's) and Las — jar, with eight of the programs and ten seeds |
| A mage's program with a thing of ore on a real map | the command | unchecked: no reference program names one |
| Side observation | the same runs | nothing beside the plan |

## Choices

- **A supplier that the mage measures too is not taken.** D-956 says the supplier is "measured with that archetype alone too", so a source whose own supplier was, say, Zbocze, which both measure, has no supplier. Rejected: taking any supplier the craftsman runs, for which the *violates* line of D-956 ("a map with ore left without a supplier, though its own measurement has one") could be read. Cost if wrong: such a map gives no ore and the stock reads as not complete; the change is one condition, `mayFeed`. The gully of today has no reference program that brings ore, so nothing real rests on it yet; a pickaxe needs fibre, which Zbocze does not lay and the scree does.
- **The craftsman's maps are measured for ore only when a program whose stock is brought out needs it and a map before lays it.** Rejected: always, which would add measurements to today's runs.
- **Where the caller names programs that leave the craftsman without a counting program on a map needed, there is no source** and the stock is not complete, as `beside` already does for characters. Rejected: a refusal, which would stop measurements of the mage alone.
- **`stocksBy`, the loop that counts stock steps side by side, moved from `programStocksBy` to the new file.** With the code left in `progression.mjs` that file came to 805 lines of code, over the 800 of D-425; it now stays under.
- **Stocks and summaries carry the names of the maps of both parts** (`parts`, `stockParts`), present only where a list was split, so today's results keep their shape.
- The capacity of the chest is checked for each part apart, since each goes through the stock function on its own; a list whose parts fit and whose whole does not is not refused.

## Reaches beyond the dispatch

- D-956 (`foundations/decisions.md`), whole: it is the decision this slice carries out, and the section names only D-477, D-952 and D-982.
- D-425 for the size limits, D-953 for extraction; `balance/counted-programs.mjs`, `progression-refusals.mjs`, `lines.mjs`, `threads.mjs`, `ore-things.mjs`; `tests/balance/ore-mark.test.mjs`, `progression-archetype.test.mjs` and part of `progression-character.test.mjs` for trial maps; the human's `scripts.md` and `git.md` rules that a hook of the session shows; `.claude/skills/loop2-balance/SKILL.md` in part.

## Other places that state what changed

Searched with `rg -U` over the tracked files: "not measure gives", "measured only with another", "nie mierzy", `programStocksBy`, "No invariant and no test checks…"; and `density > 0`, `extraction !== undefined` for repeated code.

- Changed: the head comment of `balance/progression.mjs`, which said a map the mage does not measure gives him nothing; the table of files in `guidelines/coding-balance-instrument.md`.
- Named only, outside *Change*:
  - `.claude/skills/loop2-balance/SKILL.md:239-240` and its copy `.agents/skills/loop2-balance/SKILL.md:239-240`: "A map that the mage does not measure gives the mage nothing". It now gives the ore.
  - `foundations/decisions.md:15082`, D-956, *Verification*: "No invariant and no test checks how the extracted part of a list is brought out, from which maps, and what of it the stock keeps". `tests/balance/extraction-stock.test.mjs` now does.
  - `foundations/decisions.md:15044`, D-982, *Verification*: that no test checks that a map measured without the mage gives him the materials taken by extraction alone. The same tests do. The same sentence says no test checks that a marked map takes no thing of ore, which the tests of slice 24 cite.
  - `balance/progression-text.mjs:243`, the sentence under the walls' table: for the mage "a map measured only with another archetype too" is left out. True of the candidates; where ore was brought out, the words after it name the craftsman's map. Left as it is.
- Repeated code, not merged, because the other file is outside *Change*: whether a material carries the mark of extraction, `balance/extraction-stock.mjs` (`isExtracted`) and `balance/ore-things.mjs:13` (inside `isOfOre`); whether a map lays an item at a density above 0, `balance/extraction-stock.mjs` (`laysAnyOf`, any of a list), `balance/stock.mjs` (`lays`, one item, not exported) and `balance/craftwork.mjs:84` (stone). Merging needs `ore-things.mjs` and `stock.mjs`, which the plan says does not change.

## Working copies

All stood in `.runs/executor-25/` of the worktree: `base/` (the base's `balance/`, `tests/` and a copy of `dist/browser`), the scripts, the logs and the saved results of the measurements. The directory was removed whole. No `node_modules` was installed or removed.

## Unread material

`guidelines/testing.md`: a part of the table of who may do what on the account server, and the end of the recipes from the middle of the integration test's list of files, were not read. `balance/progression-refusals.mjs`, `lines.mjs` and the other files named as reaches were read as far as needed.

## Searches not found or unclear

- D-956 can be read two ways on a supplier that both archetypes measure; see *Choices*.

## Problems

None beyond what stands above.
