# Executor report — slice 18

**Status:** done with concerns. The code and the tests of the slice are done and checked. The focused stock check shows that the stock of `forestLairFlameClub` is not complete: it holds the fang, but neither the bandages nor the sticks of its list. The slice stops here as its *Goal* asks where a stock falls short, and changes no third program and no number.

**Commits:** `ac9cea10` on branch `task/zaklinanie` (base `c9b663d4`). Not pushed.

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/sim/reference-programs.mjs` | 90 | 51 |
| `tests/balance/progression-character.test.mjs` | 17 | 0 |

What changed in `tests/sim/reference-programs.mjs`:

- New `itemAtLeast(item, value)` helper beside `itemBelow` (the kind `itemAtLeast` already exists in the game).
- `forestLairClub` body moved into `lairClubProgram()`; `forestLairFlameClub = lairClubProgram()` added (same rules and list, needs enchant the club by `flame`).
- `slopeRidgeWarmTunic = ridgeProgram()` added beside `slopeRidgeTunic` (same rules, needs `strongerSpark` alone and enchant the leather tunic by `warmth`).
- `forestClearcutMaker` and `forestClearcut2Bandages` bring `["wolfFang", 1]` beside their existing items; the shared "Łup" rule in `clearcutMakerGroups` reads `itemAtLeast("wolfFang", 2)` → `drop("wolfFang")` instead of `always` → `drop("wolfFang")`. Comments of both programs, and of `clearcutMakerGroups`, say so.
- Both new programs are added to `REFERENCE_PROGRAMS`, `REFERENCE_PROGRAM_MAPS` (`forestLair`, `slopeRidge`) and `REFERENCE_PROGRAM_NEEDS` (`enchanted: { club: "flame" }` and `enchanted: { leatherTunic: "warmth" }`).
- Prettier rewrote the indentation of the moved `lairClubProgram` body (formatting only).

What changed in `tests/balance/progression-character.test.mjs`: one new test, "the two programs that wear an enchanted thing name their map, their branches, their gear and their enchantment", which holds the maps and the needs of both new programs as literals.

No other standing program changed. The file `tests/sim/reference-programs.mjs` is not subject to the 800-line file limit of D-425 (that limit covers files outside `tests/`); the function limit of 200 lines holds for the new functions.

## Checks

| Check | Command | Result |
|---|---|---|
| Failing test first | `npm test -- tests/balance/progression-character.test.mjs` (before the programs were written) | exit 1; the new test failed at its first assertion, `REFERENCE_PROGRAM_MAPS.forestLairFlameClub` is `undefined`, not expected `"forestLair"`. Log in the executor's working copy, removed; the failing output is quoted here. |
| Balance character tests | `npm test -- tests/balance/progression-character.test.mjs` (after) | exit 0; 21 of 21 pass |
| Balance feed tests | `npm test -- tests/balance/progression-feed.test.mjs` | exit 0; 17 of 17 pass |
| Sim acceptance test | `npm test -- tests/sim/acceptance.test.mjs` | exit 0; 5 of 5 pass |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | exit 0; "0 errors" |
| Lint of the two edited files | `npx eslint tests/sim/reference-programs.mjs tests/balance/progression-character.test.mjs` | exit 0 |
| Format of the two edited files | `npx prettier --check ...` on the same two files | exit 0 |
| Focused stock run, Las — matecznik | `node .runs/executor-18/stockcheck.mjs forestLair 1 10 forestLairFlameClub forestLairClub` | exit 0; 1026 s (about 17 min); output `executor-18-stock-forestLair.json` |
| Focused stock run, Zbocze — grań | `node .runs/executor-18/stockcheck.mjs slopeRidge 1 10 slopeRidgeWarmTunic slopeRidgeTunic` | exit 0; 346 s; output `executor-18-stock-slopeRidge.json` |

Not run: the full `progression` (not allowed to this slice); `npm test` whole (CI only); the quality tests under `tests/quality` (through the shared queue; not in this slice's *Checks*); Stryker (not required, *Risk* none). The one-command check of the repository is not part of the slice.

The stock script `stockcheck.mjs` is kept in `reports/executor-18-stockcheck.mjs` as the input of the probe. It calls `measureProgression` from `balance/progression.mjs` with `mapIds: [mapId]` and `seeds: seedRange(from, to)`, default programs, single thread, and prints for each named program its row's `stock` (chest counts, `complete`, `mapId`, `feederMapId`) and `enchanted`. It was run from `.runs/executor-18/`, so its relative imports work only there. Its working copy was removed.

## Focused stock results (the probe)

Seeds 1-10 for every map measured; both runs with default reference programs, one at a time and one in parallel with the other.

**Las — matecznik (`forestLair`), seeds 1-10**

- `forestLairFlameClub`: solved 4 of 10. Stock: `complete: false`, 108 runs, `mapId: slope2` (Zbocze II), `feederMapId: forestClearcut2` (Las — wyręb II). Chest at the end: `wolfHide` 29, `wolfFang` 7, `fiber` 14, `stone` 10, `stick` 0, `berry` 0, `bandage` absent (0), `rope` 0. The row shows no `enchanted` entry, so no club was worn enchanted.
- `forestLairClub` (unenchanted, same stock): the same stock and the same chest, 4 of 10 solved.
- Map summary: best program `wastelandDenFight` at 40 %, solvable; this map's own stock came from `forestEdge` (3 manual runs, complete).

**Zbocze — grań (`slopeRidge`), seeds 1-10**

- `slopeRidgeWarmTunic`: solved 5 of 10. Stock: `complete: true`, 7 runs, `mapId: forestClearcut2` (Las — wyręb II), `feederMapId: forestEdge`. Chest: `wolfHide` 4, `wolfFang` 1, `stick` 32, `berry` 7, `fiber` 3. Row shows `enchanted: { leatherTunic: "warmth" }`, so the tunic was worn enchanted.
- `slopeRidgeTunic` (unenchanted, same stock): solved 6 of 10 (60 %), same chest. Map summary: best program `slopeRidgeTunic` at 60 %, stock from `forestClearcut2`, complete.

## What this says about the slice's goal

- The fang does come out of the clearcut: the stock of Las — wyręb II's line holds `wolfFang` 1 for Zbocze — grań, and `wolfFang` 7 for Las — matecznik's list. So the program change of the two clearcut programs works.
- For `forestLairFlameClub` the stock does not bring the rest with the fang. The list's bandages and sticks are missing and the stock is not complete (`complete: false` after 108 runs). So the club is not made and not enchanted. Per the slice's rule, I did not change any program or number to fix this, and I did not change the fed attempt.
- For `slopeRidgeWarmTunic` the stock is complete with the fang, the tunic is made and worn enchanted with warmth. This part of the goal holds on these seeds.

## Reach beyond the dispatch

- Read `a private note of the author` and `.ai/rules/git.md` (the user's rules for scripts and commits), read after the script was written and before the commit, as the global instructions ask. The first commit attempt was blocked by a rules hook, which showed `git.md`; I then retried with the same command. Nothing else in the vault was read.
- Read the `balance` and `loop2-balance` text passages needed to understand `--maps`, the stock, and `progression` output (`.claude/skills/loop2-balance/SKILL.md`), and `balance/character.mjs`, `balance/craftwork.mjs` and the code of `balance/progression.mjs` around `candidatesOf`, `measureMap`, `programStocksInput` and `measureProgression`, to write the probe. These are the files the dispatch names, read in part.
- Read the rest of `tests/balance/progression-character.test.mjs` around the enchantment tests and the refusal test, to write the new test in the same style.
- Read `task.md` lines 88-98 and 238-266 as the dispatch names them; the decisions D-427 (14545-14561), D-438 (6769-6789), D-477 (14618-14657) and D-794 (14688-14704) by their ranges; the invariant `instrument-game-agreement` (1487-1495) — all as the dispatch names them.
- Did not read the walkthrough (`walkthrough.md`): the change alters no behaviour a user sees, so the method asks for no walk.

## Working copies

- `.runs/executor-18/` — held the test logs, the probe script and the two probe outputs. Probe outputs and the script were copied to `reports/` (see the next lines); the directory was removed with `rm -rf` by its full path. Removed: yes.
- Copies kept in `.runs/task-cycles/zaklinanie/reports/`: `executor-18-stock-forestLair.json`, `executor-18-stock-slopeRidge.json`, `executor-18-stockcheck.mjs`. These are the inputs and outputs of the probe, kept for the report.
- No git worktree was made by this slice.

## Other places that state what changed

Search: the count of reference programs. `git ls-files` search with `rg -U` for `4[0-9]\s+(reference\s+)?programs` and `4[0-9]\s+programs`.

- Found, not in this slice's *Change*, named and not changed: `.claude/skills/loop2-balance/SKILL.md` line 132 and `.agents/skills/loop2-balance/SKILL.md` line 132 say `(45 programs, about 1 minute 20 seconds for one map on 19 threads)` for `check-map`. The number of `REFERENCE_PROGRAMS` is now 47 (it was 45). The count is stated as present fact, so it is now stale. The timing figures at lines 545-549 of both files (42 programs) are measurements, marked "measured before the change", and stay.
- `REFERENCE_PROGRAM_NEEDS` and `REFERENCE_PROGRAM_MAPS` in the skill text: no other place names the two new programs; the skill text names none.
- Comments in `balance/character.mjs` and `balance/progression.mjs` mention `enchanted` generically and need no change.
- Decision D-477 and D-794 are unchanged (see "Foundation entries" below).

## Foundation entries

- D-794 (row 5): the entry says the instrument enchants the thing a reference program names; the instrument code of it is already in `80b601c1`. My test holds no sentence of D-794 as a `decision:` line, so nothing in D-794 needs a change.
- D-477 says "No test holds yet the fang of an enchanted thing in the stock." My change adds no test of the stock's fang (the probe is not a test), so that sentence stays true and the entry is left as it is.
- I wrote no foundation entry.

## Unread material

- `.the-way/task-cycle/change/walkthrough.md`: not read (no user-visible behaviour changed).
- `guidelines/coding-balance-instrument.md`, `guidelines/coding.md`, `guidelines/testing.md`: read whole (the testing file in two ranges, 1-155 and 284-592, as the dispatch gives; the rest of the testing guideline, lines 156-283 and 593 to the end, was not read).
- `.runs/task-cycles/zaklinanie/plan.md`: not read (the dispatch carries the slice).
- `foundations/decisions.md` D-794 entry: read by range 14688-14704 (the dispatch does not name it; read to know the enchantment rule).

## Searches not found or unclear

- The dispatch names `balance/stock.mjs` for a script; the candidate best programs of the maps before `forestLair` and `slopeRidge` are not printed by the probe, so I cannot say from the probe which maps' best programs were chosen on seeds 1-10 (only the stock of the named programs and the summaries of the map measured). This matters because a stock depends on the best programs of its candidates, and those were chosen on the seeds 1-10.
- The reason the stock of `forestLairFlameClub` has no bandages and no sticks is not verified. A guess: the fed attempt (Zbocze II, fed by Las — wyręb II) did not fill the chest up to its target, so its runs ended and the closing fill brought too few items. Not checked.

## Problems observed

- Seeds: the probe runs on seeds 1-10 only, as the dispatch allows. A stock depends on the best programs of the maps before it, which are chosen on the seeds of the measurement. The result for `forestLairFlameClub` can change with seeds 1-500. A full measurement is the orchestrator's to run.
- The stock of `forestLairFlameClub` is incomplete on these seeds; the club cannot be enchanted from it; this is the finding of the slice and needs a decision of the orchestrator (for example, whether the fed attempt of Zbocze II is the right supplier, or whether the list needs a different candidate). I did not change it, as the slice requires.
- The `chest` of a stock is the chest after the runs, before the things are made and put on; in the output the enchanted tunic's hides (4) still stand in the chest, which is consistent with that.

## Choices made

- `forestLairClub`'s body moved into `lairClubProgram()`, following the pattern of `stoneCarrier()` and `ridgeProgram()` (one function, two exports). The way rejected: copying the body, which would make the two programs drift apart.
- `slopeRidgeWarmTunic` uses `ridgeProgram()` with its needs in `REFERENCE_PROGRAM_NEEDS`, as `slopeRidgeTunic` does. The way rejected: a separate rule list; none needed.
- "Mam co najmniej 2" is written as `itemAtLeast("wolfFang", 2)`, the kind the game already has. The way rejected: a new `itemBelow` negation; not available.
- The new test checks the maps and needs of the two programs as literals, with no derivation from the code under test.

## Status of the questions

No questions for the orchestrator are required by the method. The stock finding above needs a decision of the orchestrator before the full measurement; it is stated as a finding, with the recommendation to measure the stock on seeds 1-500 (or with a complete candidate for the club) before deciding anything.
