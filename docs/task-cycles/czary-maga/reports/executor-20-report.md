# Report — executor of slice 20 (every map measured with the spells)

**Status:** done

No tracked file was changed: no number of the spells, no number of any map and no test needed a change, because every map of the game passes D-448 and D-438 as it stands (the tables below). No commit was made (nothing to commit; `git status` of the worktree is clean at `59f1e1dac80c0cb2d1f29fef3d29f28b3e3f80c0`, the base of this slice). The two files this slice was to write stand under the ignored `.runs/`, as the handoff asks.

## Files

- Changed: none (0 lines added, 0 removed). Commits: none.
- Written outside the tracked files (all under `.runs/task-cycles/czary-maga/reports/`):
  - `progression.md` — the two tables of the measurement after the change (first table: every map by every program label `P1`..`P28`; one sentence; second table: each map beside its opener). Holds no content of any program (labels only). This is the file *To do* 14 asks for.
  - `progression-after.md` — the same measurement, as the *Checks* command wrote it (identical to `progression.md`).
  - `executor-20-progression-base.md` — the same measurement on the base of the whole change `6ee55e7ece37a1d31af87c46a0ed7ac9dc65234b`.
  - `executor-20-progression-after-old-programs.md` — the attribution check (below).

## Search of the tutorial hints (*To do* 16)

- `rg -n -i "podpowied|samoucz" src/browser` — exit 0, one hit: `src/browser/kitchen-sink/control-samples.tsx:446`, `hint="podpowiedź"`, the label of a sample text field of the kitchen-sink page. It is no tutorial hint.
- `rg -n "Grzeje ją na przykład" src tests` — exit 1, no hit. `rg -n -i "marznie|grzeje|samouczek|tutorial" src` found only the words „marznie” of the body row (`src/browser/view/body-row.ts:73`, `:275`), a colour comment and CSS comments. The explanation of the temperature cell (`body-row.ts:275`) says what a campfire does on the map (`ognisko podnosi ją o … °C na minutę`), which stays true with Otul; it is no hint of task 22 and I changed nothing.
- So the tutorial hints of task 22 stand nowhere in the game at this base: *To do* 16 drops, no sentence changed, none returned.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| search of hints | `rg -n -i "podpowied\|samoucz" src/browser` | 0 | the one kitchen-sink hit above |
| progression after | `npm run --silent balance -- progression --out .runs/task-cycles/czary-maga/reports/progression-after.md` (in the task worktree) | 0 | tables below |
| progression base | same command in the worktree of `6ee55e7e` in `.runs/executor-20/base/`, `--out ../progression-base.md` | 0 | tables below |
| attribution | `progression --maps forest,forestDeep --programs <the first 26 reference programs> --out .runs/executor-20/progression-after-old-programs.md` (task worktree) | 0 | rows of Las and Las — głębiej identical to the base's (below) |
| build | `npm run build` | 0 | |
| `node scripts/test-node-file.mjs tests/sim/first-map-balance.test.mjs` | | 0 | 5 pass, 0 fail |
| `node scripts/test-node-file.mjs tests/sim/new-account-first-pass.test.mjs` | | 0 | 3 pass, 0 fail |
| `node scripts/test-node-file.mjs tests/sim/spells-data.test.mjs` | | 0 | 14 pass, 0 fail |

No failing run came first: the slice changes no test, so there is no test written first. Nothing failed, so no result on the base is needed for any test. Not run: the product's full gate (forbidden by the handoff), the foundation check (no foundation line of a test changed), `tests/quality/test_mutation_test_selection.py` (no test file added).

Time: the two measurements ran concurrently with a duplicate pair of runs that my first launch of each had started by mistake (a `&` inside the tool call, which I believed had been killed); the duplicates wrote the same deterministic result to the same `--out` paths. Each finished in about 17 minutes of wall-clock time, well under the 30-minute limit; the two stray node processes ended before I read the results (`ps` showed none).

## The tables (second table of each measurement; the first tables, 28 programs by 10 maps, stand in the files above)

After the change (`progression.md`). Sentence under the first table: Skraj lasu no manual run; Las, Las — głębiej, Las — wataha, Las — głębiej II, III, IV, Zbocze and Las — jar 4 manual runs each; Las — matecznik no manual run.

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 99.4 % | yes | Skraj lasu | 100 % | 99.4 % | yes |
| Las — głębiej | 92.8 % | yes | Las | 99.4 % | 92.8 % | yes |
| Las — wataha | 47.4 % | yes | Las — głębiej | 92.8 % | 47.4 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 92.8 % | 90 % | yes |
| Las — głębiej III | 81.8 % | yes | Las — głębiej II | 90 % | 81.8 % | yes |
| Las — głębiej IV | 68.2 % | yes | Las — głębiej III | 81.8 % | 68.2 % | yes |
| Zbocze | 4.2 % | yes | Las — głębiej | 92.8 % | 4.2 % | yes |
| Las — matecznik | 0 % | no | Las — wataha | 47.4 % | 0 % | yes |
| Las — jar | 6.4 % | yes | Las — wataha | 47.4 % | 6.4 % | yes |

Base of the whole change (`executor-20-progression-base.md`; 26 programs, 3 manual runs per map that has a stock):

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 97.4 % | yes | — | — | — | — |
| Las | 99.4 % | yes | Skraj lasu | 97.4 % | 71.8 % | yes |
| Las — głębiej | 91.6 % | yes | Las | 99.4 % | 91.6 % | yes |
| Las — wataha | 45.4 % | yes | Las — głębiej | 91.6 % | 45.4 % | yes |
| Las — głębiej II | 87.8 % | yes | Las — głębiej | 91.6 % | 87.8 % | yes |
| Las — głębiej III | 78.2 % | yes | Las — głębiej II | 87.8 % | 78.2 % | yes |
| Las — głębiej IV | 65.4 % | yes | Las — głębiej III | 78.2 % | 65.4 % | yes |
| Zbocze | 4.2 % | yes | Las — głębiej | 91.6 % | 4.2 % | yes |
| Las — matecznik | 0 % | no | Las — wataha | 45.4 % | 0 % | yes |
| Las — jar | 6.4 % | yes | Las — wataha | 45.4 % | 6.4 % | yes |

Reading against D-448, D-438, D-449:

- Every map except Las — matecznik is solvable (best program solves at least one of 500 seeds), and every map with an opener is harder than it (its best share with the opener's character is strictly smaller than the opener's best share). No stop rule is triggered; Skraj lasu, Las and Las — głębiej keep their order and solvability, so D-398, D-388 and `first-map-balance` were not touched (and the two tests that hold them pass).
- **Las — matecznik: the best program solves none of the 500 seeds (0 %), after the change as before.** The exception of Las — matecznik in D-438 stays; no seed of it is solved by any program, so there is no seed to name and nothing is removed.
- The narrowest margin is now Las against Skraj lasu: 99.4 % against 100 % (three seeds of 500). At the base the margin was 71.8 % against 97.4 %. The cause is below. The order stands (strictly harder), but a later change to a spell number that lifts the best program of Las by 3 seeds, or lowers the opener's by none, would flip it; the orchestrator should know this when the numbers of the spells are touched again. The other margins: Las — głębiej 6.6 points, Las — wataha 45.4, Las — głębiej II 2.8, III 8.2, IV 13.6, Zbocze 88.6, Las — jar 41.0.
- Las — jar: with the new programs, no program of the new two beats the best (6.4 %); D-449 holds no comparison of the wall with and without its thing, and I changed nothing for it.

## Why the shares moved (own-work check)

The requirement of my slice I judged weakest: the handoff says "a shift on a map where no program casts a spell shows as a fault of the change". The tables moved on Skraj lasu (best 97.4 % to 100 %), Las (the rows of the old programs), and the maps after them, so I had to show that the move is the new programs and not a change in how the game plays for a program that casts no spell.

Check: in the task worktree I ran `progression --maps forest,forestDeep` with only the first 26 reference programs (the base's list), and compared its rows of Las and Las — głębiej with the base's by `diff` of the table rows. Result: identical (`rows of Las and Las — głębiej: identical to base`, and the second table of that run reads Las 99.4 %, with the opener's character 71.8 % against 97.4 %; Las — głębiej 91.6 %, all as at the base). Also, the 26 old programs' rows on Skraj lasu are identical to the base's in the full run. So the game, for a program that casts no spell, plays as at the base. The shifts come from the two new reference programs (labels `P27`, the Otul program, and `P28`, the Iskra program): `P27` solves Skraj lasu on 100 % of the seeds (median 480 minutes), becoming the best program of the first map; the character the instrument builds for Las and later maps comes from the best program of the map before (practice, and the stock brought out by manual runs, which is why Las now shows 4 manual runs and not 3). With a different best program on Skraj lasu the old programs on Las meet a different character (Las `P9` 69.6 % to 92.2 %, `P24` 96.4 % to 99.4 %), which moves the table without a rule of the game changing for them. This is a property of the instrument (the character is built from the opener's best program), not a fault of the change, but it is why the margin of Las against Skraj lasu closed: the first map's best share rose from 97.4 to 100, and Las's best with that character is 99.4.

Mutation in my head: a wrong spell number (price, warmth, damage) that flipped an order is exactly what the tables test; I saw none flip, so no number was changed.

## Walkthrough (`walkthrough.md`) and ui check

The slice alters no behaviour a user sees in the running product and no screen: it changes no file of the product (no data, no code, no test). I did not read `walkthrough.md` or `ui_check.md` for that reason.

## Foundation entries whose numbers changed

None (D-58 warmth, D-144 damage and D-379 thresholds and branches stand as the data have them; I changed no number).

## Reaches beyond the handoff

- `rg -n -i "marznie|grzeje|samouczek|tutorial" src` and a read of `src/browser/view/body-row.ts:255-290`, to be sure that no sentence of the game that is a hint stands under another name than „podpowiedź” (the *To do* 16 search). The handoff names only the first rg.
- `node -e "import('./tests/sim/reference-programs.mjs')..."` to list the identifiers of the reference programs for the attribution check (the `programs` command prints them in words and I did not need the words).
- `git worktree list`, `git ls-files --stage -- .the-way` in the base worktree to populate its `.the-way` (the handoff names the populating).

## Working copies

- `.runs/executor-20/base/` — worktree of `6ee55e7ece37a1d31af87c46a0ed7ac9dc65234b`, `.the-way` initialised at `45802dc2`, `node_modules` a junction to the main checkout's. Removed: the junction with `rmdir` on the link alone (the main checkout's `node_modules` is intact, checked by listing it), then `git worktree remove --force` and `git worktree prune`; `git worktree list` shows no worktree under `.runs/executor-20`.
- Left in `.runs/executor-20/` (ignored by git, my directory): `after-run.log`, `base-run.log`, `build.log`, `old-run.log`, `t1.log`, `t2.log`, `t3.log`, `progression-base.md`, `progression-after-old-programs.md` — logs and tables of the runs above; the tables are also copied into `reports/`. They stay as the evidence of the probes; nothing there is a working copy of a checkout.

## Unread material

- `.runs/task-cycles/czary-maga/task.md`: read only the passages the handoff carries word for word (lines 41, 43, 107-121, 153-156); not the rest.
- `foundations/decisions.md`: read whole D-388, D-398, D-404 (it stands between), D-438, D-448, D-449 (lines 6152-6283). Not read: D-427, D-428, D-429, D-468, D-58, D-144, D-379 (the slice changed no number they hold, so no entry was needed), D-464 and the lines after it.
- `foundations/invariants.md`: `first-map-balance` only (1358-1367), as named.
- `foundations/part_map.md:128-139`: not read (the slice changes no file of the part `balance-tools`).
- `guidelines/coding.md`, `coding-content-data.md`, `testing.md`, `src/browser/AGENTS.md`: read whole.
- `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`: not read (no change, as above).
- `tests/sim/first-map-balance.test.mjs`, `new-account-first-pass.test.mjs`: not read, only run.
- The four files I may change (`actions.ts`, `skills.ts`, `maps.ts`, `tests/sim/spells-data.test.mjs`): read whole, none changed.

## Searches not found or unclear

- The tutorial hints of task 22: not found in `src/browser` (the base has none; the plan said so).
- `date` in the harness shows a clock that seems to lag the real wall-clock time during my waits (it read 20:22 for several minutes); the durations above are my estimate, not a timestamp.

## Choices

- **Changed no number although the margin of Las is three seeds.** Way rejected: lowering the damage or price of a spell, or changing a rung, to widen the margin of Las against Skraj lasu. Reason: the rule of the task is "change numbers only where a map loses its order or solvability", and none does; Las's order is the number of D-388, which the stop rule bars me from touching, and a tuning of the spells' numbers is task 12's Q2 point ("the numbers of the spells are provisional and the cycle does not tune them"). Cost if wrong: if the human reads 99.4 against 100 as "Las is not harder in practice", the margin is a decision for the human; I name it here and in the report's reading above instead of acting.
- **Wrote `progression.md` as a copy of the whole after-measurement**, first table in full, and not a condensed table. Way rejected: only the best row of each map (it would hide that the first table holds the programs' labels). Cost if wrong: the description of the request shows 280 rows; the orchestrator may cut the first table to the rows it wants.
- **Ran the attribution check on the two maps Las and Las — głębiej only** (both rows of the old programs were enough to show the game is unchanged for them, and the whole run takes about 17 minutes under load). Way rejected: all maps again with the old programs only. Cost if wrong: a map after Las — głębiej whose old-program rows moved for another reason than the character would not be caught by this check; the full run's first table shows the old programs on Skraj lasu identical, and the moves on the later maps follow the same pattern as Las.

## Problems as observed

- My first background launches of the two measurements used `( … ) &` inside the tool call; the tool reported them "completed" at once and I started both again, so for about 17 minutes four measurements ran at once (two writing each `--out` file). Both pairs wrote the same deterministic result; I read the final files after all processes had ended. Cost: elapsed time only. No effect on the results (each is a pure function of the seeds).
- Nothing else failed.
