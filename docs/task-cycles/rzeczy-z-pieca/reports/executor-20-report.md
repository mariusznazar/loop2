# Slice 20 — the instrument brings the craftsman what the map asks him to bring from home

**Status:** done with concerns. The concern: `slopeForge` reads `Harder than the opener: no` (not tuned, as ordered).

## What changed

The list of a program written for a map that lays none of the ore it asks for is now brought out in two parts for the craftsman too, as D-956 does for the mage: the ore from an earlier map of ore, each run for it started with that map's supplies, and the rest as before. A list whose program finds ore on its own map stays whole. The mage is unchanged.

| File | + | − |
|---|---|---|
| balance/extraction-stock.mjs | 40 | 19 |
| balance/progression.mjs | 35 | 22 |
| tests/balance/extraction-stock.test.mjs | 67 | 12 |
| foundations/decisions.md (D-956, D-477) | 6 | 6 |

The counts are of commit `f5bd42874`; commit `96f7d2f9e` then changes one line of `foundations/decisions.md`, and commit `ff1822fa3` the two identical copies of the balance skill, `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md` (6 and 3 lines each). Not pushed. The short check ran on `96f7d2f9e`; `ff1822fa3` changes no code.

## The short check (state to be merged)

The game's code and data and the instrument's code are those of `96f7d2f9e`. It ran as two commands through the queue, each on 2 threads, so that neither passed 30 minutes; the second takes the saved results of the first (`.runs/pomiary/saved/` of the main checkout).

1. `npm run --silent balance -- progression --maps slopeGully,slopeGully2 --tuning-seeds 1-100 --jobs 2 --saved .runs/pomiary/saved of the main checkout --out …`, exit 0, 16 min 1 s (everything counted anew).
2. The same with `--maps slopeLong,slopeForge,slopeFurnace`, exit 0, 13 min 19 s.

| Map | Best share (seeds 1-100) | Can be solved | Opener | Opener's best share | With the opener's character | Harder than the opener |
|---|---|---|---|---|---|---|
| Zbocze — kuźnia pod granią (changed) | **57 %** | **yes** | Zbocze — stary piec | **35 %** | **39 %** | **no** |
| Zbocze — stary piec | 35 % | yes | Zbocze — żleb | 40 % | 35 % | yes |
| Zbocze — długi stok | 23 % | yes | Zbocze — stary piec | 35 % | 23 % | yes |
| Zbocze — żleb | 40 % | yes | Zbocze | 25 % | 0 % | yes |
| Zbocze — żleb II | 39 % | yes | Zbocze — żleb | 40 % | 39 % | yes |

- `slopeForge`: best program P61, median 276 game minutes, deaths combat 19, hunger 6, cold 18. Stock: 204 manual runs, the ore from Zbocze — żleb (174 of the runs for the supplies), the rest from Zbocze II fed by Las — wyręb II.
- `Harder than the opener: no` (39 % against 35 %) holds up nothing before the merge; it goes into the description of the request, and the end of the project asks for it.
- **Unchanged maps, before and after:** the other four rows, with their best programs, deaths and manual runs, are those of the table of `executor-19-report.md`.
- The line of the rules: none failed. No run on seeds 1-500 was needed (no `no` in `Can be solved`).

Tables and logs: `reports/executor-20-probes/` (`first.md`, `second.md`, the logs, `check.sh`).

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/balance/extraction-stock.test.mjs` with the change of `balance/` reverted (`red.log`) | 1: 13 pass, the two new tests of the craftsman fail |
| `npm test -- tests/balance/extraction-stock.test.mjs` | 0 (15 pass) |
| `node --test --test-concurrency=2 tests/balance/*.test.mjs` | 0 (375 pass) |
| `python -B -m unittest discover -s tests/invariants -p "test_balance_instrument_*.py"` | 0 (5 tests) |
| `python -B .the-way/elements/common/foundation_check.py`, first run after the rewrite | 1: D-477 at 603 words, over 600; the pointer shortened |
| the same, final | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| Prettier, ESLint on `balance/` and the test file; `node tests/quality/eslint-size-rules.mjs` | 0 |

Not run: the full `npm test` (CI runs it).

**Own-work check.** The requirement most at risk was that maps asking for nothing from home give the same results. Checked by the tests (a list whose program's map lays its ore is brought out whole; the mage's cases are untouched) and by the four unchanged rows above against slice 19's check: they agree.

**Longer than 15 minutes:** the first check command, 16 min 1 s on 2 threads. It takes `--jobs`, so more threads shorten it; with its results saved the second took 13 min 19 s.

## Walk

The change alters no behaviour a user sees: the balance instrument, its test and two decisions.

## Foundation entries

- **D-956** (`the cycle's`; heading now „How does the balance instrument bring out the ore that a character brings to a map from other maps?”).
  - English: with the craftsman, the ore is brought out apart for the list of a program whose own map lays none, and every other list stays as before.
  - Polish: u rzemieślnika przyrząd wynosi rudę osobno dla listy programu, którego mapa rudy nie ma, a każdą inną listę wynosi jak dotąd.
  - Added sentence: „In a measurement with the craftsman the instrument does so only for the list of a program written for a map that lays none of the materials of its extracted part at a density above 0, on whatever map that list is brought out, and every other list is brought out as D-477 alone gives.”
  - Also: „the stock of the mage” became „the stock of the measured character” in the sentence on supplies; *Rationale* gained two sentences; *Rejected* gained „for the lists of the craftsman, what was weighed is unknown”.
- **D-477** (`the cycle's`, pointer only): „and how ore comes into a stock of the mage, D-956” became „and how ore comes into a stock, D-956”.

## Choices

- **Which lists are split: by the program's map, not the measured map.** By the measured map, the comparison of `slopeForge` with its opener (which lays ore) would bring no ore and read `yes` for that reason alone. Rejected also: splitting every craftsman list with ore, which would put the iron pickaxe into `slopeLongIronSwords` and change `slopeLong`, a map that asks for nothing from home. Cost if wrong: one function, `bringsOreApart`.
- **The supplier of a map of ore** is kept or dropped for the craftsman by the same code as for the mage; no second rule.
- **`feedOf`** leaves the ore out of a fill's target for the same lists, since no supplier can bring it (held by the new test).
- **The test that held „with the craftsman the list is brought out whole”** was changed: its program is written for a map with no ore, so the requirement now splits it. It holds both sides now.
- **The short check in two commands**, the first naming the two żleb maps to fill the saved results, against one command of about half an hour.

## Other places that state what changed

Searched: „stock of the mage”, „mage's stock”, „ore comes into a stock”, „with the mage”, `D-956`.

Changed: D-956, D-477, the head comments of `balance/extraction-stock.mjs`, `balance/progression.mjs` and the test file.

**Changed outside my *Change*, sent back to it by the orchestrator** (commit `ff1822fa3`), in `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md`:

- line 246: the pointer now reads „The ore brought from home”;
- the paragraph from line 385: retitled so, „the mage's sources” became „the sources of the rest”, and the sentence on the craftsman's lists added (it names the program `slopeForgeArms`).

After it: `check_instructions.py` 0 errors, 0 warnings; `foundation_check.py` 0 errors; the two copies compare equal.

## Working copies

`.runs/executor-20/` (edit scripts, logs, check output), removed; what the report needs is in `executor-20-probes/`. No command of mine is queued or running. The checks wrote into the shared `.runs/pomiary/saved/`, as the balance skill gives.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/` and `.the-way/task-cycle/skill/foundation_step.md` for the rewrite of D-956.
- D-477, D-982, D-997: the neighbours of D-956 and what a map with a furnace asks for.
- `src/browser/sim/data/map-rows-furnace.ts`: which maps lay ore.
- `executor-19-probes/`: why the fed attempts brought no ore.

## Unread material

- `.claude/skills/loop2-balance/SKILL.md`: read whole. `guidelines/testing.md`: read whole. `foundations/decisions.md`: D-956 and D-477 whole, D-438 only its binding sentence and *Verification* (its other lines too long for the search tool's output).

## Searches not found or unclear

none
