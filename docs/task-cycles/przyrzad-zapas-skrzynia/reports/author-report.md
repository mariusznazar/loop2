# Report of the one author: przyrzad-zapas-skrzynia

**Status:** done with concerns

## Concerns

1. **The CPU-time criterion (at most 10 % longer) is unmeasured.** The orchestrator measures all maps. The risk is real: the new runs depend on the whole take list, so fed attempts are no longer shared between lists with the same own items (each list has its own line of runs up to the closing fill, `balance/stock.mjs`, `fedAttempts`). The prototype v2/v3 kept the sharing.
2. **Deliberate difference from the prototype.** In the runs before the closing fill the prototype counted only the candidate's own items of the measured list. The task (*To do* 1 and 3) says the measured list, summed with the fill target and the supplier's „Zabierz”, so the code counts the whole list. The stocks and shares of the four club programs come out equal to the prototype's on both maps; the other maps are not compared.
3. **D-477 did not change as the task expects.** With the rows written into it, D-477 had 766 words of binding sentences (limit 600). It stood close to the limit before this change. As the foundation step gives for a row its decision cannot hold, rows 1 to 4 are written as the new decision **D-952**. D-477's binding sentences are unchanged; it gained `derives from D-952` in *Relations* and one sentence in *Rationale* pointing there. *To do* 6 ("D-477 says what a stock run brings out and why") is therefore met by D-477 together with D-952. The request should name both.

## Files and commits

Base `56dd272b`. Commits: `bfe88d43` (fix), `6f960394` (comment fix).

| File | Added | Removed |
|---|---|---|
| balance/stock.mjs | 189 | 79 |
| balance/lines.mjs (comment) | 3 | 2 |
| balance/progression.mjs (comment) | 2 | 1 |
| foundations/decisions.md | 21 | 2 |
| tests/balance/progression-feed.test.mjs | 94 | 4 |
| .claude/skills/loop2-balance/SKILL.md | 17 | 5 |
| .agents/skills/loop2-balance/SKILL.md (identical twin) | 17 | 5 |

## Foundation entries

**D-952** (new), mark `the cycle's` (new decision holding rows 1, 2, 3 and 4 of *Settlements to record*; accepted at the merge).

- EN: A run of a second or fed stock attempt brings out only what the chest lacks of the summed needs; a candidate whose chest came to be full gets a second one-map attempt before any fed one; the closing fill also restores the candidate's own items that the supplier's map lays.
- PL: Wyprawa z drugiej albo zasilanej próby po zapas wynosi tylko to, czego skrzyni brakuje do zsumowanych potrzeb; mapa z zapełnioną skrzynią dostaje drugą próbę z jednej mapy przed zasilanymi; końcowe uzupełnienie przywraca też rzeczy własne mapy zasilanej, które kładzie mapa dostawcy.
- Sentences no row gives: "a list „Zabierz” counts as it is written" and the raw-ingredients clause (from *To do* 3); "The runs of a first attempt bring out all that their program names" (from *To do* 2, "stays as today").
- *Rejected*: the ways of Q1 and Q2; `unknown` for how needs are counted and for the closing fill (rows 3 and 4 keep none).
- Added pairs, word for word:
  - complies: no second attempt on a candidate whose first one ended with room in the chest; a first attempt that brings out the hides its program names though no list asks them
  - violates: a second attempt on every candidate where no list is held whole; a list „Zabierz” of a supplier that names a thing counted as the ingredients of that thing; a first attempt cut to what the chest lacks

**D-477** (altered), no row written into its binding sentences.

- EN: D-477 now points to D-952 for what the stock runs bring out and why.
- PL: D-477 odsyła do D-952 w sprawie tego, co wyprawy po zapas wynoszą i dlaczego.

## Tests

New in `tests/balance/progression-feed.test.mjs`: second one-map attempt (D-952), fed attempt whose chest the supplier's sticks would fill (D-952), needs summed, closing fill restores an own item the supplier lays (D-952).

Changed expectations, cause in the requirement (runs bring only what the chest lacks):

- "the closing fill stops at the bound where the supplier never brings what the list asks": chest berries 20 to 10 (list 5 + fill target 5).
- "a fed attempt leaves the chest the game leaves after the same runs...": the hand replay now shortens the supplier's bring list to what the chest lacks of 19 berries; no sticks.

I wrote the code before the tests. Each new test was then run against other code, with `node --test tests/balance/progression-feed.test.mjs`:

- base `balance/stock.mjs`: pass 16, fail 5 (second attempt, fed attempt with sticks, closing fill of an own item, and the two changed expectations);
- needs as the maximum instead of the sum: pass 17, fail 4 (the summed-needs test among them; it passes on base, so this is its failing run);
- second attempt without the full-chest condition: pass 21, **survives**. It is named as unchecked in D-952.

The break "the need is computed before the program takes its things" has no test of its own; I did not mutate it.

## Checks

| Command | Result |
|---|---|
| `node --test` on progression, lines, pieces, progression-archetype, map-watch, fingerprint, quick-progression, saved-progression, threads (and progression-feed in the earlier run) in `tests/balance/` | 127 pass, 0 fail; run before the D-952 split and the comment edits |
| `node --test` progression-feed, progression, lines on the final head | 72 pass, 0 fail |
| `python -B tests/invariants/test_balance_instrument_file_writes.py` | 3 tests OK |
| `python -B tests/invariants/test_balance_instrument_repeatability.py` | 2 tests OK |
| `npx eslint` on the changed `.mjs` files | exit 0 |
| `npx prettier --check` on the changed `.mjs` files | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold |
| `foundation_check.py` | 0 errors |
| `check_instructions.py` | 0 errors, 0 warnings |

Not run: the full gate and `tests/quality` (CI on the request); the measurement of all maps and its time (orchestrator); the invariant tests `instrument-game-agreement` and `balance-instrument-threads` by their own files (threads is covered by `tests/balance/threads.test.mjs`, run above).

Commands over 15 minutes (both through the heavy queue, 8 threads, on an otherwise unknown load):

- the probe below: about 18 minutes (approximate, from the wait timestamps);
- `npm run --silent balance -- progression --maps forestLair,deadZone --full --jobs 8`: about 16 to 17 minutes.

Both already count in parallel on 8 threads; the maps are measured one after another.

## Own-work check

The requirement most likely unmet is the 10 % CPU time; I could not check it (see Concerns). The one checked is *To do* 5 (stock of all four club programs full, seeds 1 to 500, both maps), by `node .runs/author/probe.mjs` (kept as `reports/author-probe-stock.mjs`, output `reports/author-probe-stock.log`; to rerun, place it two directories below the worktree root).

| Map | Program | Share | Stock full | Runs | From, fed by | Pieces in chest |
|---|---|---|---|---|---|---|
| Las — matecznik | ravineClub | 0 % | yes | 24 | slope2, forestClearcut2 | 27 |
| Las — matecznik | deadZoneClubAndBandages | 0 % | yes | 20 | slope, forestClearcut2 | 12 |
| Las — matecznik | forestLairClub | 77.4 % | yes | 20 | slope, forestClearcut2 | 11 |
| Las — matecznik | forestLairFlameClub | 79 % | yes | 20 | slope, forestClearcut2 | 12 |
| Martwa strefa | ravineClub | 43.8 % | yes | 24 | slope2, forestClearcut2 | 27 |
| Martwa strefa | deadZoneClubAndBandages | 45.4 % | yes | 20 | slope, forestClearcut2 | 12 |
| Martwa strefa | forestLairClub | 50.4 % | yes | 20 | slope, forestClearcut2 | 11 |
| Martwa strefa | forestLairFlameClub | 50.4 % | yes | 20 | slope, forestClearcut2 | 12 |

## Walk

The change alters what `progression` prints (shares and stock runs). Checked in a terminal on this computer (Windows).

| Case | By what | Verdict |
|---|---|---|
| Stock of the four club programs full on both maps | the probe above, over the instrument's measurement | pass |
| No stock over the chest's capacity of 60 | the chest counts of the probe (at most 27) | pass for these eight |
| Both narrowed maps meet the conditions | the full narrowed command (`reports/author-two-maps-full.md`): best share 79 % and 80.4 %, `yes` in every condition, no rule failure | pass |
| No stock holds a thing no run brought out | the replay test against the game's own functions | pass on made-up maps only |
| Every map meets every condition in the quick measurement | orchestrator | unchecked |
| Time within 10 % of `main` | orchestrator | unchecked |
| Side observation | ravineClub and deadZoneClubAndBandages solve 0 % on Las — matecznik with a full stock | not compared with `main`; no rule of the task asks for more |

What I did not check: the other 35 maps, time, and a quick measurement through `npm run balance`.

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| Cut the run's `bringPlan` after `send` with the game's `clipTrip` | shorten the program's „Wynieś” before `send`, which cannot count what the program takes first | the instrument departs from the game if something else than the deposit reads the bring plan of a run; a search of `src/browser/sim` found only the deposit and the saved-game reader |
| `lackedOnly` argument of the existing chunk `stockAttempts` | a new chunk name | more places would list chunks |
| Each fed list has its own runs | share runs among identical needs (identical lists are already one entry in a line) | CPU time (Concern 1) |
| "Chest full" read by the game's `chestRoom` | compare with `BALANCE.chestCapacity` by hand | none known |
| Rows 1 to 4 into D-952 | move an unrelated part (the craftsman's things) out of D-477 to make room | the request shows a new decision instead of an edited one |

## Other places that state what changed

Searched with `rg -U` over tracked files, without `.the-way` and `foundations/decisions.md`: `one line of`, `serves every|the list|stocks`, `closing fill`, `own line of runs`, `brought out together`, `fed attempt serves`, `brings out what`, `wyprawa po zapas`, `„Wynieś”`.

- Changed: `balance/stock.mjs` (header, `stockAttempts`, `fedRuns`, `fedAttempts`, `fedGroups`, `stockSteps`, `stockFor`); `balance/lines.mjs` (`fedEntryName`); `balance/progression.mjs` (`programStocks`); both copies of `loop2-balance/SKILL.md`, section "What a reference program names" and section "Threads".
- Read and left: `balance/threads.mjs` header, `balance/fingerprint.mjs` (`ownItemsText`), SKILL.md "Timing" (measurements of the past), `balance/progression.mjs` header ("each the one its list would get alone", still true).
- Repeats of code taken over: none.

## Reaches beyond the dispatch

- `balance/lines.mjs`, `balance/fingerprint.mjs`, parts of `balance/progression.mjs`, `balance/cli.mjs` (`runProgression`), `balance/threads.mjs` by search: how chunks are keyed and run.
- `src/browser/sim/trip.ts`, `game.ts` (start of a run): the bring plan.
- `tests/balance/progression-feed.test.mjs`, `quick-progression.test.mjs` (one range).
- D-425, D-483 and D-488 (read within a range), `tests/quality/eslint-size-rules.mjs`, the decisions' `SKILL.md` and `template.md`, `walkthrough.md`, `rules-on-demand` notes on scripts and git.

## Working copies

`.runs/author/` held edit scripts, temporary copies of `balance/stock.mjs` for the mutation runs, the probe and the measurement output. It is removed; the probe, its log and the two-map table are kept in `reports/`. No worktree or clone was made. `.runs/base/` is not mine.

## Unread material

The D-477, D-438, D-794, D-982, D-980, D-981, D-189 entries, the five invariants, the two parts and the three guideline files were read whole (D-438, D-189, the invariants and the parts after the code was written). The task and both SKILL.md sections named were read; the SKILL.md in the ranges 195-453 and 584-712.

## Searches not found or unclear

- The handoff says "D-477 changes in place", which the word limit of the decisions' template does not allow for the rows the task assigns to it.
