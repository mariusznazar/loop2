# Author report — szybsze-nadrabianie

**Status:** done

## Files and commits

Base `a42951e35`, head `234666172`, not pushed.

| Commit | What |
| --- | --- |
| `82221acb3` | `perf: :zap:` the five places and one test |
| `234666172` | `docs: :memo:` the times in the rationales of D-247 and D-239 |

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/sim/places.ts` | 4 | 4 |
| `src/browser/sim/program.ts` | 11 | 5 |
| `src/browser/sim/skills.ts` | 13 | 9 |
| `src/browser/sim/walk-targets.ts` | 12 | 1 |
| `src/browser/sim/worn.ts` | 6 | 5 |
| `tests/sim/skills.test.mjs` | 9 | 0 |
| `foundations/decisions.md` | 17 | 20 |

## For the request's description

### Proof that the game computes the same

1. **`sweep`** of all 78 reference programs, each on the map of `REFERENCE_PROGRAM_MAPS`, seeds 1-500, base `a42951e35` against `82221acb3`: 78 of 78 result files identical by `cmp`, each with 500 rows. Command lines are the same on both sides (`diff` of the two lists); all are in `author-proof (not in this copy)/sweep-commands.txt`. Form: `node balance/cli.mjs sweep [--overlay <f>] --map <m> --program <p> --seeds 1-500 [--ranks ...] [--gear ...] [--chest ...] --out .runs/sweep/<p>.json`.
   - `--ranks`: the branches of `REFERENCE_PROGRAM_NEEDS` and the branches that open an action the rules use, each at its highest rank.
   - `--gear`: the gear of `REFERENCE_PROGRAM_NEEDS`, each in a slot it fits. `--chest`: the list „Zabierz” of the program as `programs --out` writes it.
   - `--overlay` (`measuredBy`) for the three programs of another archetype on a map the mage measures.
   - Run on this computer through the shared queue, 4 processes a side: base 178 s, change 78 s.
2. **Whole 30-day catch-up** (digest of the whole state and of all events), base against change, identical in all five layouts of the task's table: `node same.mjs <root> <mapId> <program> <mode> 30` (the trial's script, not in the repository).
3. **Direct comparison of the rebuilt functions** of both builds on random inputs (`author-proof (not in this copy)/equiv.mjs`, `node equiv.mjs <base root> <change root>`, exit 0): `skillBonus` 4,669,500 calls over every effect kind, action and item, with random order of skills and ranks, ranks under another skill, of no branch, and undefined skill entries; `placesTaken` 100,000 (zero, undefined and absent entries); `walkTarget`, `campfireTarget`, `furnaceTarget`, `nearestCampfireMinutes` on 20,000 random grounds with holes, ties, unreachable tiles and the character off the map; `wornInsulation`, `throughProtection`, `armourBlow`, `wornMinute`, `breakingClothing` on 20,000 random gears.

### Times

Computer: Intel Core i7-12700H, Node v24.17.0. Method: `performance.now()` around `catchUp` alone, 5 repeats from the same state, the median (the trial's `measure-away.mjs`, layouts unchanged). For each layout of the task's table one process of the base, then one of the change. No other run in the shared queue; processor load read before each layout 0-15 % (one reading came back empty). Characters have no bought branches and no gear.

| Map and program | Layout (12 characters, 30 days) | Before | After |
| --- | --- | --- | --- |
| Las — głębiej, `forestDeepBest` | all in loops that never die | 5.45 s | 2.25 s |
| Las — głębiej, `forestDeepBest` | all in loops that can die | 5.00 s | 2.27 s |
| Las — głębiej, `forestDeepBest` | six in loops, six at camp work | 2.84 s | 1.59 s |
| Las, `forestBest` | all in loops that never die | 3.75 s | 1.78 s |
| Las, `forestBest` | all at camp work | 1.45 s | 0.91 s |

**Acceptance criterion met:** the longest median is 2.27 s, limit 5 s. Single repeats of the change reached 3.5 s (one of the "can die" layout).

New code only, for the other layouts D-247 gives: Las can die 0.71 s; Las half 1.28 s; one character 8 h / 7 d / 30 d: Las 3.7 ms / 42.9 ms / 153 ms, Las — głębiej 5.0 ms / 55.4 ms / 204 ms. Raw lines: `author-proof (not in this copy)/times.log`.

## The change, judged hunk by hunk against the trial diff

- `program.ts`: the trial's new option `unmarked` is merged into `throughWinner`. All three callers of `throughWinner` set both and read `winner` alone, and no test passes it. Rejected: two flags. Cost if wrong: a later pick that stops early and wants marks has to split them again. The marks on screen come from `run-readouts.ts`, which passes neither. `joinedConditionMark` only reads, so skipping it has no other effect (read in the code; the `sweep` and catch-up results agree).
- `walk-targets.ts`: the trial's extra `campfires.length === 0` line in `campfireTarget` is dropped, since `nearestByWalking` already returns before counting paths when no tile matches. On the own tile it returns the tile of the run itself rather than a copy with shortened `stepMinutes`; the type `WalkTarget` exposes `at` only.
- `skills.ts`: keeps `branchRank` (so an undefined rank still counts as 0; the trial's `ranks[id]!` would give `NaN`) and `?.ranks` for an undefined skill entry.
- **Order of the sum in `skillBonus`:** it now follows the order of the skills and ranks of the save. Every effect kind with a fractional amount (`gatherChance`, `healthRegain`, `flintSpare`, `extractionChance`, `extraPortion`, `extraPiece`) has exactly one branch in today's data, and every kind with several branches has whole amounts, so no result can differ. A later data change giving three or more branches of one kind fractional amounts could make the last bit of the sum depend on the order of purchase. Nothing guards this.
- `places.ts`: the trial's `if (count !== 0)` is dropped (no need, and without it an unknown item behaves as before).
- `worn.ts`: as in the trial.
- **Enchanted things:** `enchanting.ts` is untouched, so I hold `sweep` to be the proof the rule asks, not two full measurements. `enchanting.ts` does call `skillBonus` (its `raisedBy`), and `sweep` plays no enchanted thing; that path is covered by the direct comparison above (every effect kind) and by `enchanting.test.mjs` and `enchanting-tree.test.mjs`, which pass. No question raised.

## The test added

`tests/sim/skills.test.mjs`, "a rank gives its bonus only under the branch's own skill, and a rank of no branch gives none". It guards the check the new loop needs. Failing run: with the check replaced by `if (branch === undefined) continue;`, `node --test tests/sim/skills.test.mjs` failed on this test; restored, 29 of 29 pass. The rest of the change keeps behaviour, so no test was written first.

## Foundation entries

Only rationales changed; no binding sentence, field or *Rejected*. No part of *Settlements to record*.

- **D-247** (`the cycle's`): the catch-up of 12 characters over 30 days now takes under half of the limit in every measured layout; the entry no longer says the limit is exceeded, and keeps that the computer was earlier seen up to about twice as slow. / Nadrabianie 30 dni przez 12 postaci trwa teraz w każdym mierzonym układzie mniej niż połowę limitu; wpis nie mówi już, że limit jest przekroczony, i zachowuje obserwację, że komputer bywał do około dwóch razy wolniejszy.
- **D-239** (`the cycle's`): a week of absence of one earning loop catches up in 43 ms and 55 ms. / Tydzień nieobecności jednej pętli zarobkowej liczy się w 43 ms i 55 ms.

In D-247 I also dropped the clause "and end fewer map runs" of the half-and-half layout: in the new measurement it does not hold on Las per character (428 map runs in 6 loops against 850 in 12). The rationale cites commit `82221acb3`; a fix that changes the simulation makes the times and the hash stale.

## Checks

| Command | Exit |
| --- | --- |
| `npm run typecheck` | 0 |
| `npx eslint <changed files>` | 0 |
| `npx prettier --check <changed files>` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (after the entries) | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| `node tests/quality/eslint-size-rules.mjs` | 0 over threshold |
| `node --test --test-concurrency=2` on 30 test files, through the queue | 0, 430 of 430 |
| `node --test` on `rules`, `import-cycles`, `simulation-inputs`, `simulation-randomness`, `map-run-repeatability`, `content-identifiers` | 32 of 32 |

The 30 files (all `tests/sim/*.test.mjs`): places, free-places, skills, walk-target, walk-feasibility, walk-things, furnace-walk, camp-walk, program, condition-marks, program-rule-pick, joined-program, branch-condition, combat, fight-turns, clothing, warm-clothing, gear-combat-wear, gear-wear, enchanting, enchanting-tree, deeper-branches, effect-branches, loop, campfire, hex, flint, strong-back, traits, dressing-tree.

**Not run:** the whole test set, and the other test files that import the changed modules (the handoff forbids the whole directory here; GitHub runs the set at the pull request). Mutation testing is the reviewer's (D-94).

No check command ran longer than 15 minutes. No long measurement is left to the orchestrator.

## Own-work check

Requirement most likely unmet: "the game computes exactly what it computed before, down to every draw", in places the trial's seeds and layouts did not reach (bought ranks in any order, enchanted things, odd grounds). Check: the full `sweep` with ranks and gear, and the direct comparison of functions on random inputs. Result: no difference.

## Walk

The change alters no behaviour a user sees besides how long the catch-up takes: the computed results are identical, and the marks beside conditions come from a path the change leaves as it was. No browser walk.

## Other places that state what changed

Searched the repository (without `.the-way`) for the old times of D-247 and D-239 (`12.9 s`, `6.8 s`, "catches up a week", "0.13 s to"), for the comments on how `skillBonus` walks the branches and on stopping after the winner, and for references to D-247 and D-239. Found and changed: the two rationales, the doc comment of `skillBonus`, the doc comments of `JudgeOptions.throughWinner` and `ProgramJudgement.marks`. The references to D-247 and D-239 in code and tests name their binding sentences, which stand. The rationale of D-300 ("the function that picks the rule gives the state of each condition") is a rationale, stays, and still holds where marks are asked for. No code was taken over, so no repeat to merge.

## Working copies

- `.runs/author/base` (worktree of `a42951e35`, with a junction to the task worktree's `node_modules`): junction removed first, then `git worktree remove --force` and `git worktree prune`.
- `.runs/author/` (scripts, logs) and `.runs/sweep/` (results of the change side): removed.
- Kept beside this report, in `author-proof (not in this copy)/`: `sweep-all.mjs`, `sweeps.sh`, `sweeps.log`, `sweep-commands.txt`, `equiv.mjs`, `times.sh` (the queue path replaced by a placeholder), `times.log`. The task says no measurement script goes into the repository, so these should stay out of any commit of the record.
- `node_modules` and `dist` of the task worktree stay (installed with `npm ci` through the queue).
- The worktrees `szybsze-nadrabianie-proba` and `-refine` and the trial's directory are not mine and were not touched.

## Reaches beyond the dispatch

- `.the-way/elements/common/way_of_working.md`, `rules.md`, and the decisions' `template.md`, `read.md`, `decide_entry.md`, for writing the entries.
- Product code around the five places (`hex.ts`, `types.ts`, `saved-game.ts` `skillEntry`, `enchanting.ts` imports, data of the branches) and the trial's scripts.

## Unread material

`way_of_working.md` was read through "Reading the foundation" and section 4, not sections 2 and 3; the decisions' `template.md` and `rules.md` in part (the prose, change and form rules). Everything the handoff names was read whole.

## Searches not found or unclear

- The handoff calls `same.mjs` "a tail to append to the setup of `measure-away.mjs`"; the file already holds the setup and runs on its own.
